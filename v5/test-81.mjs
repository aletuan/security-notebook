import chromium from '@sparticuz/chromium'
import {chromium as pw} from '@playwright/test'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const browser=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')})
try {
 for(const lang of ['en','vi']) for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:800}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(5000)
  for(const offline of [false,true]){
   const f=await visit(page,lang,'s81',offline)
   const summary=f.locator('#s81 > details > summary').nth(1)
   await f.locator('#lab81').waitFor({state:'attached'})
   await f.locator('body').evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
   assert.equal(await f.locator('#rows81>div').count(),0)
   await summary.click()
   assert(await f.locator('svg:has(#rule81)').isVisible())
   if(offline) await f.locator('#limit81').focus()
   else await f.locator('#lab81').scrollIntoViewIfNeeded()
   await f.locator('#rows81>div').first().waitFor({state:'attached'})
   for(const [index,count] of [150,1,151].entries()){
    await f.locator('#filter81').selectOption({index})
    const rows=f.locator('#rows81>div')
    assert.equal(await rows.count(),count)
    const texts=await rows.allTextContents()
    assert.equal(texts.filter(x=>x.includes('Exam App')).length,index===0?0:1)
    assert.equal(texts.filter(x=>x.includes('Gallery')).length,index===1?0:150)
    if(index!==0) assert(texts.some(t=>t.includes('01:56:01 · Exam App')))
    const stable=await f.locator('#rows81').evaluate(el=>{
     const first=el.firstElementChild
     el.scrollTop=80
     const scroll=el.scrollTop
     const input=document.getElementById('limit81')
     for(let i=0;i<=160;i++){
      input.value=String(i)
      input.dispatchEvent(new Event('input'))
      if(el.firstElementChild!==first || el.scrollTop!==scroll || document.getElementById('val81').textContent!==String(i) || document.getElementById('rule81').getAttribute('d')!=='M40 '+(192-i)+'H328')return false
      const out=document.getElementById('out81').textContent
      if((out.includes('Alert fired')||out.includes('Có cảnh báo'))!==(i<150)) return false
     }
     return true
    })
    assert(stable)
   }
   await reopen(summary,f.locator('#limit81'))
   assert.equal(await f.locator('#rows81>div').count(),151)
   assert.equal(await f.locator('#limit81').inputValue(),'160')
   await checkLabs(page,lang,offline)
   assert.deepEqual(errors,[])
   console.log(lang,width,offline?'offline':'web','OK')
  }
  await page.close()
 }
}finally{await browser.close()}

async function reopen(summary, control) {
 await summary.click()
 assert(!await control.isVisible())
 await summary.press('Enter')
 await control.waitFor({state:'visible'})
}

async function checkLabs(page,lang,offline) {
 for (const id of ['s82','s83','s84','s85']) {
  const f=await visit(page,lang,id,offline)
  const summary=f.locator('#'+id+' > details > summary').nth(1)
  await summary.click()
  if(id==='s82'){
   const pick=f.locator('#pick82')
   for(const [key,count] of [['T42',4],['R9',2],['',7]]){
    await pick.selectOption(key)
    await reopen(summary,pick)
    assert.equal(await pick.inputValue(),key)
    assert.equal(await f.locator('#records82 li:visible').count(),count)
   }
  }else if(id==='s85'){
   const slider=f.locator('#threshold85')
   for(const [n,count] of [[5,3],[10,2],[19,0]]){
    await slider.fill(String(n))
    await reopen(summary,slider)
    assert.equal(await f.locator('#value85').innerText(),String(n))
    assert.equal(((await f.locator('#answer85').innerText()).match(/→ (Alert|Cảnh báo)/g)??[]).length,count)
   }
  }else{
   const rank=id==='s83'
   const steps=rank?['edits','gallery','login']:[0,1,2,3,4]
   const button=key=>f.locator(rank?'#rank83 [data-case="'+key+'"]':'#plan84 [data-step="'+key+'"]')
   const first=button(steps[0])
   await first.click()
   await reopen(summary,first)
   assert(await first.isDisabled())
   for(const key of steps.slice(1))await button(key).click()
   const result=await f.locator(rank?'#result83':'#plan84 output').innerText()
   assert.match(result,rank?/Bạn ưu tiên|You prioritized/:/Đúng thứ tự|Good sequence/)
   await f.locator(rank?'#reset83':'#again84').click()
   for(const key of steps)assert(await button(key).isEnabled())
  }
 }
}

async function visit(page,lang,id,offline){
 const path='/'+lang+'/'+id+'/'
 const url=offline?pathToFileURL('Security-Notebook-V5.0.52-preview.html').href+'#'+path
    :'http://127.0.0.1:8085'+(process.env.NOTEBOOK_BASE||'')+path
 await page.goto(url)
 const f=offline?page.frameLocator('iframe'):page
 await f.locator('html[lang="'+lang+'"] #'+id).waitFor()
 return f
}
