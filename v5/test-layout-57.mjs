import chromium from '@sparticuz/chromium'
import {chromium as pw} from '@playwright/test'
import assert from 'node:assert/strict'
const browser=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')})
const ids=['overview5',...Array.from({length:4},(_,i)=>'s5'+(i+1)),'overview6',...Array.from({length:4},(_,i)=>'s6'+(i+1)),'overview7',...Array.from({length:5},(_,i)=>'s7'+(i+1))];
async function test(width){
 const t=await browser.newPage({viewport:{width,height:844}}), errors=[]
 t.on('pageerror',e=>errors.push(e.message))
 t.setDefaultTimeout(8000)
 for(const lang of ['en','vi'])for(const id of ids){
  const resp=await t.goto('http://127.0.0.1:8085/'+lang+'/'+id+'/',{waitUntil:'domcontentloaded'});assert.equal(resp.status(),200)
  assert.equal(await t.getAttribute('html','lang'),lang)
  assert.equal(await t.getAttribute('#switch','href'),'/'+(lang==='vi'?'en':'vi')+'/'+id+'/')
  await t.evaluate(()=>document.querySelectorAll('article details').forEach(x=>x.open=true))
  const check=await t.evaluate(async()=>{for(const im of document.images){im.loading='eager';await im.decode()}return document.documentElement.scrollWidth<=innerWidth})
  assert(check,width+' '+lang+' '+id)
  if(width===390){await t.click('header .burger');assert(await t.locator('#map').isVisible());await t.click('aside .burger');assert(!await t.locator('#map').isVisible())}
 }
 assert.deepEqual(errors,[])
 console.log(width+' px: 32 routes checked')
 await t.close()
}
try{await Promise.all([320,390,1280].map(test));console.log('96 Module 5–7 web page/viewport combinations passed')}finally{await browser.close()}
