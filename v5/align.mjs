import chromium from '@sparticuz/chromium'
import {chromium as pw} from '@playwright/test'
import assert from 'node:assert/strict'
const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')});
const t=await b.newPage(),errors=[]
t.setDefaultTimeout(2800)
t.on('pageerror',e=>errors.push(e.message))
t.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
try{
for(const width of [320,390,1280])for(const lang of ['vi','en'])for(const id of ['s81','s82']){
await t.setViewportSize({width,height:844});await t.goto('file://'+process.cwd()+'/Security-Notebook-V5.0.23-preview.html#/'+lang+'/'+id+'/')
const f=t.frameLocator('iframe')
const section=f.locator('#'+id)
const positions=await section.evaluate(el=>{const ds=[...el.querySelectorAll('details')].slice(0,3);return ds.map(d=>[d.parentElement===el,d.querySelector('summary').getBoundingClientRect().left])})
assert.equal(positions.length,3);assert(positions.every(([ok,x])=>ok&&x===positions[0][1]))
await section.evaluate(el=>{const ds=[...el.querySelectorAll('details')].slice(0,3);for(const d of ds){d.querySelector('summary').click();if(!d.open||ds.some(o=>o!==d&&o.open))throw Error('toggle');d.querySelector('summary').click()}})
console.log(width,lang,id,positions[0][1])
}
assert.deepEqual(errors,[])
}finally{await b.close()}
