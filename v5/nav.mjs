import chromium from '@sparticuz/chromium'
import {chromium as pw} from '@playwright/test'
import assert from 'node:assert/strict'
const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')});
const t=await b.newPage(),errors=[]
t.setDefaultTimeout(2800)
t.on('pageerror',e=>errors.push(e.message))
t.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
try{
for(const width of [320,390,850])for(const lang of ['vi','en']){
await t.setViewportSize({width,height:844});await t.goto('file://'+process.cwd()+'/Security-Notebook-V5.0.34-preview.html#/'+lang+'/s81/')
const f=t.frameLocator('iframe')
const nav=f.locator('header nav')
const diff=await nav.evaluate(el=>{const center=x=>{const r=el.querySelector(x).getBoundingClientRect();return r.y+r.height/2};return center('#switch')-center('svg')})
console.log(width,lang,diff);assert.equal(diff,0)
if(width===390)await nav.screenshot({path:'/tmp/'+lang+'nav.png'})
await f.locator('header .burger').click();await f.locator('aside .burger').click()
await f.locator("header .burger").click();await f.locator('aside a[href$="/s82/"]').click();await f.locator("#s82").waitFor();assert(await f.locator("aside").isHidden())
}
}finally{await b.close()}
