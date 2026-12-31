import chromium from '@sparticuz/chromium'
import {chromium as pw} from '@playwright/test'
import assert from 'node:assert/strict'
const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')});
const t=await b.newPage(),errors=[]
t.setDefaultTimeout(2800)
t.on('pageerror',e=>errors.push(e.message))
t.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
try{
for(const width of [320,390,1280])for(const lang of ['vi','en']){
await t.setViewportSize({width,height:844});await t.goto('file://'+process.cwd()+'/Security-Notebook-V5.0.58-preview.html#/'+lang+'/s81/')
const f=t.frameLocator('iframe')
await f.locator('#s81 > details > summary').nth(1).click()
for(const [index,n] of [150,1,151].entries()){
await f.locator('#filter81').selectOption({index})
const rows=f.locator('#rows81>div')
assert.equal(await rows.count(),n)
assert(await rows.evaluateAll(a=>a.every(e=>getComputedStyle(e).backgroundColor==='rgb(18, 63, 59)'&&getComputedStyle(e).color==='rgb(255, 249, 234)')))
}
await f.locator('#filter81').screenshot({path:'/tmp/'+lang+width+'select.png'})
console.log(width,lang,'pass')
}
}finally{await b.close()}
