import chromium from '@sparticuz/chromium'
import {chromium as pw} from '@playwright/test'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import fs from 'node:fs'
const browser=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(a=>a!=='--single-process')})
const lessonIds=[6,9,5,5,4,4,5,5].flatMap((n,i)=>Array.from({length:n},(_,j)=>`s${i+1}${j+1}`))
lessonIds.splice(lessonIds.indexOf('s22'),0,'s21b')
lessonIds.splice(lessonIds.indexOf('s29'),0,'s28b')
const routes=process.env.NOTEBOOK_BASE||''
const base='http://127.0.0.1:8085'+routes
const verify=async (root,lang,id,width)=>{
 const section=root.locator('article > section')
 const result=await section.evaluate(el=>{
  const first=el.querySelector('details')
  const prompts=[...el.querySelectorAll('.prompt')].filter(p=>!p.closest('details') && (p.compareDocumentPosition(first)&Node.DOCUMENT_POSITION_FOLLOWING))
  if(prompts.length!==1)return {count:prompts.length}
  const p=prompts[0],s=getComputedStyle(p),r=p.getBoundingClientRect(),parent=p.parentElement.getBoundingClientRect(),q=p.querySelector('strong'),qs=q&&getComputedStyle(q)
  return {count:prompts.length,text:p.textContent.trim(),background:s.backgroundColor,padding:s.padding,borderRadius:s.borderRadius,weight:qs?.fontWeight,visible:r.width>0&&r.height>0,inside:r.x>=parent.x-1&&r.right<=parent.right+1&&p.scrollWidth<=p.clientWidth+1,scroll:document.documentElement.scrollWidth,viewport:innerWidth}
 })
 const label=[lang,id,width].join('/')
 assert.equal(result.count,1,label)
 assert(result.text.endsWith('?'),label+' missing question')
 assert.equal(result.background,'rgb(255, 242, 216)',label)
 assert.equal(result.padding,'12px',label)
 assert.equal(result.borderRadius,'10px',label)
 assert(Number(result.weight)>=600,label)
 assert(result.visible&&result.inside,label)
 assert(result.scroll<=result.viewport,label+' overflow')
 return result.text
}
try{
 const all=[]
 // Every lesson on the deployable site, desktop and both small mobile sizes.
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:844}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  for(const lang of ['en','vi'])for(const id of lessonIds){
   await page.goto(base+'/'+lang+'/'+id+'/',{waitUntil:'domcontentloaded'})
   const text=await verify(page,lang,id,width);all.push({lang,id,width,text})
   if(process.env.PROMPT_SCREENSHOT_DIR && ['s21','s31','s41','s81'].includes(id)&&[390,1280].includes(width)){
    await page.locator('article > section').screenshot({path:`${process.env.PROMPT_SCREENSHOT_DIR}/${lang}-${id}-${width}.png`,animations:'disabled'})
   }
  }
  assert.deepEqual(errors,[])
  console.log(width+'px: 90 opening question boxes, styles and no overflow OK')
  await page.close()
 }
 // Open the actual portable HTML. Validate all 60 selected lesson pages at mobile width.
 const offline=await browser.newPage({viewport:{width:390,height:844}})
 const file=pathToFileURL('Security-Notebook-V6.0.13-preview.html').href
 const errs=[]
 offline.on('pageerror',e=>errs.push(e.message))
 const changed=['s21','s21b','s23','s24','s27','s28','s28b','s29','s32','s52','s53','s61','s31','s33','s34','s35','s41','s42','s43','s44','s45','s72','s73','s74','s75','s81','s82','s83','s84','s85']
 for(const lang of ['en','vi'])for(const id of changed){
  await offline.goto(file+'#/'+lang+'/'+id+'/')
  const frame=offline.frameLocator('iframe')
  await frame.locator('html[lang="'+lang+'"] #'+id).waitFor()
  const txt=await verify(frame,lang,id,390)
  assert.equal(txt,all.find(x=>x.lang===lang&&x.id===id).text)
 }
 assert.deepEqual(errs,[])
 await offline.close()
 console.log('Standalone HTML: all 60 selected lesson pages match the web build')
 if(process.env.PROMPT_AUDIT_OUTPUT)fs.writeFileSync(process.env.PROMPT_AUDIT_OUTPUT,JSON.stringify(all,null,2))
}finally{await browser.close()}
