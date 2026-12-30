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
   await page.goto(offline ? pathToFileURL('Security-Notebook-V5.0.31-preview.html').href+'#/'+lang+'/s81/' : 'http://127.0.0.1:8085'+(process.env.NOTEBOOK_BASE||'')+'/'+lang+'/s81/')
   const f=offline?page.frameLocator('iframe'):page
   await f.locator('#lab81').waitFor({state:'attached'})
   await f.locator('body').evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
   assert.equal(await f.locator('#rows81>div').count(),0)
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
   assert.deepEqual(errors,[])
   console.log(lang,width,offline?'offline':'web','OK')
  }
  await page.close()
 }
}finally{await browser.close()}
