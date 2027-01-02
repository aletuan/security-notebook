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
   const bounds=async selector=>get(selector).evaluateAll(nodes=>nodes.map(el=>el.getBoundingClientRect().toJSON()))
   const buttons=await bounds('[data-count]')
   assert.equal(buttons.length,4)
   assert(buttons.every(b=>b.top===buttons[0].top && Math.abs(b.width-buttons[0].width)<1 && b.height>=44))
   const [slider]=await bounds('#volume')
   assert(slider.bottom<=buttons[0].top && slider.width>=buttons[3].right-buttons[0].left-1)
   const [left,right]=await bounds('.program')
   assert(left.top>buttons[0].bottom && Math.abs(left.width-right.width)<1)
   if(slider.width>=408)assert.equal(left.top,right.top)
   else assert(left.bottom<=right.top)
   for(const [n,a,b] of [[2,quiet,quiet],[20,quiet,alert],[50,quiet,alert],[51,alert,alert]]){
     await click('[data-count="'+n+'"]')
     assert.equal(await read('#denials'),String(n))
     assert.equal(await get('[data-count][aria-pressed=true]').textContent(),String(n))
     assert.equal(await get('.sounding').count(),Number(a===alert)+Number(b===alert))
     assert((await read('#fixed')).includes(a))
     assert((await read('#learned')).includes(b))
   }
   await get('#volume').press('Home')
   assert.equal(await read('#denials'),'1')
 }else if(id==='s92'){
   assert(await get('#test').isDisabled())
   for(const correct of [4,4,6]){
     await click('#train')
     assert((await read('#trial')).includes(correct+'/6'))
     assert.equal(await get('.wrong').count(),6-correct)
   }
   await click('#test')
   assert.match(await read('#trial'),/09:00.*20.*(báo nhầm|false alarm)/)
   await click('#restart')
   assert(await get('#test').isDisabled())
 }else if(id==='s93'){
   const results=async expected=>assert.deepEqual(await get('.node strong').allTextContents(),expected)
   const run=async(night)=>{
     for(let i=1;i<=4;i++){
       await click('#step')
       assert((await read('#trace')).startsWith(i+'/4'))
       await results(i===1?['…','…','…']:[no,night?yes:no,i<4?'…':night?alert:quiet])
     }
   }
   await run(false)
   await get('#hour').selectOption('02:00')
   await run(true)
   await click('#adjust')
   await results([no,yes,quiet])
   await get('#item').selectOption('marks')
   await results([yes,yes,alert])
   await click('#reset')
   await results(['…','…','…'])
   await get('#hour').selectOption('02:00')
   await results([no,yes,alert])
   await get('#requests').press('Home')
   await results([no,no,quiet])
   assert(await get('#adjust').isDisabled())
 }else if(id==='s96'){
   for(const i of [1,2,3])await click('[data-piece="'+i+'"]')
   assert.equal(await read('#sentence'),vi?'Gallery yêu cầu đọc điểm thi.':'Gallery requested exam marks.')
   await click('#again')
   for(const i of [0,3])await click('[data-piece="'+i+'"]')
   assert.equal(await read('#sentence'),vi?'Gallery yêu cầu đọc ảnh.':'Gallery requested photos.')
   assert.doesNotMatch(await read('#answer'),/87/)
   await get('#withLog').check()
   assert.match(await read('#answer'),/01:47.*Exam App.*78.*87/)
   await get('#withLog').uncheck()
   assert(await get('#entries').isHidden())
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
