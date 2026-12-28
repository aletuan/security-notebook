import chromium from '@sparticuz/chromium'
import {chromium as pw} from '@playwright/test'
import assert from 'node:assert/strict'
const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')});
async function test(width){
const t=await b.newPage(),errors=[],issues=[]
t.setDefaultTimeout(20000)
t.on('pageerror',e=>errors.push(e.message))
t.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
const ids=['intro','guide','overview1',...Array.from({length:6},(_,i)=>'s1'+(i+1)),'overview2',...Array.from({length:8},(_,i)=>'s2'+(i+1)),'overview3',...Array.from({length:5},(_,i)=>'s3'+(i+1)),'overview4',...Array.from({length:5},(_,i)=>'s4'+(i+1)),'overview5',...Array.from({length:4},(_,i)=>'s5'+(i+1)),'overview6',...Array.from({length:4},(_,i)=>'s6'+(i+1)),'overview7',...Array.from({length:5},(_,i)=>'s7'+(i+1)),'overview8','s81','s82','s83','s84','s85']
for(const lang of ['vi','en'])for(const id of ids){
 await t.setViewportSize({width,height:844});await t.goto('http://127.0.0.1:8085'+(process.env.NOTEBOOK_BASE||'')+'/'+lang+'/'+id+'/')
 assert.equal(await t.getAttribute('html','lang'),lang)
 assert.equal(await t.getAttribute('#switch','href'),(process.env.NOTEBOOK_BASE||'')+'/'+(lang==='vi'?'en':'vi')+'/'+id+'/')
 await t.evaluate(()=>document.querySelectorAll('article details').forEach(x=>x.open=true))
 let status=await t.evaluate(async()=>{for(const im of document.images){im.loading='eager';try{await im.decode()}catch{return 'image '+im.src}}return document.documentElement.scrollWidth<=innerWidth?'ok':'overflow '+document.documentElement.scrollWidth})
 if(status!=='ok')issues.push([width,lang,id,status])
 if(width===390){await t.click('header .burger');assert(await t.locator('#map').isVisible());await t.click('aside .burger');assert(!await t.locator('#map').isVisible())}
 if(id==='s81'){await t.locator('#lab81').scrollIntoViewIfNeeded();await t.locator('#rows81>div').first().waitFor({state:'attached'});await t.fill('#limit81','149');for(let [i,n] of [150,1,151].entries()){await t.selectOption('#filter81',{index:i});assert.equal(await t.locator('#rows81>div').count(),n)}}
 if(id==='s82'){for(const [v,n] of [['T42',4],['R9',2]]){await t.selectOption('#pick82',v);assert.equal(await t.locator('#records82 li:visible').count(),n)}}
 if(id==='s83'||id==='s84'){let sel=id==='s83'?'#rank83':'#plan84';for(const btn of await t.locator(sel+' button').all())await btn.click();assert.equal(await t.locator(sel+' button:disabled').count(),0)}
 if(id==='s85'){await t.fill('#threshold85','19');assert.equal(await t.innerText('#value85'),'19')}
}
console.log(width+' px: 104 routes checked',issues,errors)
assert.deepEqual(issues,[]);assert.deepEqual(errors,[])
 await t.close()
}
try{await Promise.all((process.env.NOTEBOOK_WIDTHS||'320,390,1280').split(',').map(Number).map(test));console.log('All requested page/viewport combinations tested')}finally{await b.close()}
