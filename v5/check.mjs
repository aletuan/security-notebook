import chromium from '@sparticuz/chromium'
import {chromium as pw} from '@playwright/test'
import assert from 'node:assert/strict'
const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')});
const t=await b.newPage(),errors=[]
t.setDefaultTimeout(2800)
t.on('pageerror',e=>errors.push(e.message))
t.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
try{
for(const width of [390,1280])for(const lang of ['vi','en'])for(const id of ['overview8','s81','s82','s83','s84','s85']){
await t.setViewportSize({width,height:844});await t.goto('http://127.0.0.1:8085/'+lang+'/'+id+'/')
assert.equal(await t.getAttribute('#switch','href'),'/'+(lang==='vi'?'en':'vi')+'/'+id+'/')
await t.evaluate(()=>document.querySelectorAll('details').forEach(x=>x.open=true))
assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id+' overflow')
assert(await t.evaluate(async()=>{for(const im of document.images) {im.loading='eager';await im.decode()}return true}))
if(width===390){await t.click('header .burger');await t.click('aside .burger')}
if(id==='s81'){await t.fill('#limit81','149');assert.equal(await t.getAttribute('#rule81','d'),'M40 43H328');for(let [i,n] of [150,1,151].entries()){await t.selectOption('#filter81',{index:i});assert.equal(await t.locator('#rows81>div').count(),n)}}
if(id==='s82'){for(const [v,n] of [['T42',4],['R9',2]]){await t.selectOption('#pick82',v);assert.equal(await t.locator('#records82 li:visible').count(),n)}}
if(id==='s83'||id==='s84'){let sel=id==='s83'?'#rank83':'#plan84';for(const btn of await t.locator(sel+' button').all())await btn.click();assert.equal(await t.locator(sel+' button:disabled').count(),0)}
if(id==='s85'){await t.fill('#threshold85','19');assert.equal(await t.innerText('#value85'),'19')}
console.log(width,lang,id)
}
assert.deepEqual(errors,[])
}finally{console.log(errors);await b.close()}
