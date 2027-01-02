import chromium from '@sparticuz/chromium';
import {chromium as pw} from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')});
const root=process.env.NOTEBOOK_URL||'http://127.0.0.1:8085',qa=process.env.UI_QA_SCREENSHOTS;
if(qa)fs.mkdirSync(qa,{recursive:true});
try{
 for(const lang of ['vi','en'])for(const w of [320,390,1280]){
 const p=await b.newPage({viewport:{width:w,height:900}});
 const err=[];p.on('pageerror',e=>err.push(e.message)); p.on('response',r=>{if(r.status()>=400)err.push(r.url())});
 await p.goto(root+'/'+lang+'/guide/');
 assert.equal(await p.locator('.guide-step').count(),4);
 assert.equal(await p.locator('.guide-art').count(),4);
 assert.equal(await p.locator('.guide-cta').count(),1);
 assert.equal(await p.locator('.notebook-header').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(16, 55, 57)');
 assert.equal(await p.locator('.guide-steps').evaluate(e=>getComputedStyle(e).display),'grid');
 assert.equal(await p.locator('.map-part').count(),2);
 assert.equal(await p.locator('.map-part:not(.map-planned) .map-module').count(),8);
 const planned=p.locator('.map-planned');
 assert.deepEqual(await planned.locator('.map-outline').evaluateAll(lists=>lists.map(list=>list.children.length)),[5,5,5,8]);
 assert.equal(await planned.locator('a').count(),4);
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert(await p.locator('nav .notebook-brand').evaluate(e=>e.getBoundingClientRect().right<=document.querySelector('#switch').getBoundingClientRect().left));
 if(qa&&w!==320)await p.screenshot({path:qa+'/guide-'+lang+'-'+w+'.png',fullPage:true});
 if(w<850){await p.locator('header .burger').click();assert(await p.locator('#map').isVisible());if(qa&&w===390)await p.screenshot({path:qa+'/menu-'+lang+'.png'});await p.locator('aside .burger').click();assert(!await p.locator('#map').isVisible());}
 await p.locator('.guide-cta').click();await p.waitForURL('**/'+lang+'/overview1/');
 await p.locator('#switch').click();await p.waitForURL('**/'+(lang==='vi'?'en':'vi')+'/overview1/');
 await p.goto(root+'/'+lang+'/s21/');assert(await p.locator('article .prompt').first().isVisible());
 if(qa&&w!==320)await p.screenshot({path:qa+'/s21-'+lang+'-'+w+'.png'});
 assert.deepEqual(err,[]);
 console.log(lang,w,'guide/header/menu/language/CTA OK');await p.close();
 }
 const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 const file='file://'+process.cwd()+'/Security-Notebook-V6.0.13-preview.html';
 await p.goto(file+'#/vi/guide/');const f=p.frameLocator('iframe');await f.locator('.guide-steps').waitFor();
 assert.equal(await f.locator('.notebook-header').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(16, 55, 57)');
 assert.equal(await f.locator('.guide-steps').evaluate(e=>getComputedStyle(e).display),'grid');
 await f.locator('header .burger').click();assert(await f.locator('#map').isVisible());
 await f.locator('aside .burger').click();assert(!await f.locator('#map').isVisible());
 await f.locator('#switch').click();await f.locator('html[lang="en"] .guide-steps').waitFor();
 await f.locator('.guide-cta').click();await f.locator('html[lang="en"] #overview1').waitFor();
 assert.deepEqual(errs,[]);console.log('Offline file CSS and navigation VERIFIED');await p.close();
}finally{await b.close()}
