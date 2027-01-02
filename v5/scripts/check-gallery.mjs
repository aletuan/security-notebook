import assert from 'node:assert/strict'
import {checkClaims} from './check-claims.mjs'

export async function checkGallery(page,lang,id){
 const vi=lang==='vi'
 const get=s=>page.locator('#'+id+' '+s)
 const click=s=>get(s).click()
 const read=s=>get(s).textContent()
 const yes=vi?'Có':'Yes', no=vi?'Không':'No'
 const alert=vi?'Cảnh báo':'Alert', quiet=vi?'Im lặng':'Quiet'
 const menu=page.locator('#map .map-module[open] a .map-number')
 assert.deepEqual(await menu.allTextContents(),['9.1','9.2','9.3','9.4','9.5'])
 if(id==='s91'){
   const section=page.locator('#s91 > details').nth(1)
   assert.equal(await section.locator('button,input,.gallery-lab').count(),0)
   const diagram=section.locator('figure img')
   assert.match(await diagram.getAttribute('alt'),/2.*20.*51/)
   await diagram.evaluate(img=>img.decode())
   assert(await diagram.evaluate(img=>img.clientWidth>0 && img.clientWidth<=img.closest('details').clientWidth))
   assert.match(await section.textContent(),vi?/đúng 50.*Chỉ B reo.*hơn 50/s:/exactly 50.*Only B rings.*more than 50/s)
 }else if(id==='s92'){
   const exercise=async guess=>{
     assert(await get('#test').isHidden())
     assert.deepEqual(await get('.prediction').allTextContents(),Array(6).fill('—'))
     for(const [limit,errors] of [[20,['15','20']],[1,['2','3']],[8,[]]]){
       await click('#train')
       assert((await read('#rule92')).endsWith(' '+limit))
       assert((await read('#score92')).endsWith((6-errors.length)+'/6'))
       assert.deepEqual(await get('.wrong th').allTextContents(),errors)
       assert.deepEqual(await get('.prediction').allTextContents(),[1,2,3,15,20,25].map(n=>n>limit?(vi?'Bất thường':'Unusual'):(vi?'Bình thường':'Usual')))
     }
     assert.deepEqual(await get('.bar strong').allTextContents(),['4/6','4/6','6/6'])
     assert.equal(await get('.bar .hit').count(),14)
     await click('#test')
     assert.match(await read('#new92'),/09:00.*09:01.*20/)
     assert(await get('#reveal92').isHidden())
     assert.equal(await read('#model92'),'')
     await click('[data-guess="'+guess+'"]')
     assert.match(await read('#model92'),/Bất thường|Unusual/)
     assert.match(await read('#model92'),guess?/đoán đúng|predicted the model/:/khác bạn|differently/)
     assert(await get('#mei92').isHidden())
     await click('#reveal92')
     assert.match(await get('#mei92').innerText(),/báo nhầm|false alarm/)
     assert(await get('table').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
     await click('#restart')
     assert(await get('#new92').isHidden())
     assert(await get('#history92').isHidden())
   }
   await exercise(false)
   await exercise(true)
 }else if(id==='s93'){
   const numbered=v=>v==='…'?v:v+' ('+Number(v===yes||v===alert)+')'
   const results=async expected=>assert.deepEqual(await get('.node strong').allTextContents(),expected.map(numbered))
   const checkLayout=async()=>{
     assert(await get('#trace').evaluate(el=>[el,...el.querySelectorAll('.formula,table,th,td')].every(n=>n.scrollWidth<=n.clientWidth+1)),lang+' trace overflow')
   }
   assert.deepEqual(await get('.incoming text').allTextContents(),['×2','×1','×1','×1'])
   const run=async(night,over,marks,learned=false)=>{
     const n1=night&&over, n2=marks&&over
     const signals=[n1&&!learned,n2]
     await results(['…','…','…'])
     for(let i=1;i<=4;i++){
       await click('#step')
       const trace=await read('#trace')
       assert(trace.startsWith(i+'/4'))
       const vector='['+[night,over,marks].map(Number).join(', ')+']'
       if(i===1)assert(trace.endsWith(vector))
       if(i===2){
         const a=Number(night),b=Number(over),c=Number(marks)
         assert.deepEqual(await get('#trace .formula').allTextContents(),[
           a+' × 2 + '+b+' × 1 = '+(2*a+b),c+' × 1 + '+b+' × 1 = '+(c+b)])
       }
       if(i===3){
         assert.deepEqual(await get('.outgoing text').allTextContents(),['×'+Number(!learned),'×1'])
         assert.deepEqual(await get('#trace tbody td').allTextContents(),
           [n1,!learned,signals[0],n2,true,signals[1]].map(v=>String(Number(v))))
       }
       if(i===4){
         assert.equal(await read('#trace .formula'),Number(n1)+' × '+Number(!learned)+' + '+Number(n2)+' × 1 = '+signals.filter(Boolean).length)
         assert.deepEqual(await get('#trace tbody td').allTextContents(),[vector,'['+[n1,n2].map(Number).join(', ')+']','['+Number(signals.some(Boolean))+']'])
       }
       await checkLayout()
       assert.deepEqual(await get('.clues b').allTextContents(),[night,over,marks].map(v=>numbered(v?yes:no)))
       await results(i===1?['…','…','…']:[n1?yes:no,n2?yes:no,i<4?'…':signals.some(Boolean)?alert:quiet])
       assert.deepEqual(await get('.outgoing path').evaluateAll(paths=>paths.map(p=>p.classList.contains('active'))),signals.map(v=>i>=3&&v))
     }
   }
   await run(false,true,false)
   await get('#hour').selectOption('02:00')
   await get('#item').selectOption('marks')
   await run(true,true,true)
   assert(await get('#adjust').isDisabled())
   await get('#item').selectOption('photo')
   await run(true,true,false)
   await click('#adjust')
   await results([yes,no,quiet])
   await checkLayout()
   assert.deepEqual(await get('.outgoing text').allTextContents(),['×0','×1'])
   assert.deepEqual(await get('#trace .formula').allTextContents(),['1 × 1 + 0 × 1 = 1','1 × 0 + 0 × 1 = 0'])
   assert.deepEqual(await get('#trace tbody td').allTextContents(),['[1, 1, 0]','[1, 0]','[0]'])
   await get('#step').press('Enter')
   await results(['…','…','…'])
   assert.equal(await get('#hour').inputValue(),'02:00')
   assert.equal(await read('.outgoing text:first-of-type'),'×0')
   assert(await get('#adjust').isDisabled())
   await get('#item').selectOption('marks')
   await run(true,true,true,true)
   await click('#reset')
   await get('#hour').selectOption('02:00')
   await get('#requests').fill('8')
   await run(true,false,false)
   await get('#requests').fill('9')
   await run(true,true,false)
   assert(await get('#adjust').isDisabled())
   await get('#hour').selectOption('09:00')
   await get('#item').selectOption('marks')
   await run(false,true,true)
   await get('#requests').fill('8')
   await run(false,false,true)
 }else if(id==='s96'){
   assert(await get('#withLog').isChecked())
   assert.match(await read('#entries'),/01:47.*78.*87.*02:00/s)
   const run=async count=>{
     for(let i=0;i<count;i++){
       const piece=await read('#options96 div:first-child span')
       await click('#next96')
       assert.equal(await read('#answer mark'),piece)
       assert.equal(await read('#progress96'),(i+1)+' / '+count)
     }
     assert(await get('#next96').isDisabled())
     assert(await get('#options96').isHidden())
   }
   await run(vi?9:8)
   assert.equal(await read('#answer'),vi?'Điểm Toán của Andy tăng từ 78 lên 87.':'Andy’s maths mark rose from 78 to 87.')
   await click('#again')
   await click('#auto96')
   assert.equal(await read('#auto96'),vi?'Tạm dừng':'Pause')
   await click('#auto96')
   await get('#withLog').uncheck()
   assert(await get('#entries').isHidden())
   await run(9)
   assert.doesNotMatch(await read('#answer'),/78|87/)
   assert.match(await read('#answer'),vi?/chưa đủ thông tin/:/need more information/)
   await click('#again')
   assert(!(await get('#withLog').isChecked()))
   await click('#auto96')
   await get('#withLog').check()
   assert.equal(await read('#progress96'),vi?'0 / 9':'0 / 8')
   assert.equal(await read('#auto96'),vi?'Tự động chạy':'Auto play')
 }else{
   assert.equal(id,'s98')
   await checkClaims(page,lang)
 }
 for(const el of await get('.gallery-lab,.lab98').all()){
   assert(await el.evaluate(x=>{
     const title=x.querySelector('h4')
     const contentWidth=x.clientWidth-parseFloat(getComputedStyle(x).paddingInline)*2
     return x.scrollWidth<=x.clientWidth+1 && title.offsetWidth>=contentWidth-1
   }),'Exercise title should span the panel in '+lang+'/'+id)
 }
}
