import chromium from '@sparticuz/chromium';
import {chromium as pw} from '@playwright/test';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import fs from 'node:fs';
const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')});
const root=process.env.NOTEBOOK_URL||'http://127.0.0.1:8085';
const preview=pathToFileURL('Security-Notebook-V5.0.13-preview.html').href;
const expected={
 vi:{headings:['Khám phá ý chính','Điều tra · Tự thử nhé','Kỹ sư · Phòng thủ nhiều lớp trong hệ thống trường học'],concept:'phòng thủ nhiều lớp (Defense in Depth)',transition:'Nhưng hệ thống nên thực hiện những kiểm tra này ở đâu?'},
 en:{headings:['Reveal the idea','Investigator · Try it yourself','Engineer · Defense in depth in the school system'],concept:'defense in depth',transition:'But where should the system perform these checks?'}
};
const webText=new Map();
async function check(lang,w,offline){
 const p=await b.newPage({viewport:{width:w,height:900}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 try{
 await p.goto(offline?preview+'#/'+lang+'/s14/':root+'/'+lang+'/s14/');
 const f=offline?p.frameLocator('iframe'):p;
 await f.locator('html[lang="'+lang+'"] #s14').waitFor();
 const main=f.locator('#s14 .migrated'),prompt=main.locator(':scope > .prompt');
 assert.equal(await prompt.count(),1);
 assert.equal(await prompt.evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(255, 242, 216)');
 const sections=main.locator(':scope > details');
 assert.equal(await sections.count(),3);
 assert.deepEqual(await main.locator(':scope > details > summary').allTextContents(),expected[lang].headings);
 assert.equal(await sections.first().evaluate(e=>e.open),false);
 for(const summary of await main.locator('details > summary').all())await summary.click();
 assert((await sections.first().innerText()).includes(expected[lang].concept));
 assert((await main.innerText()).includes(expected[lang].transition));
 assert(await main.evaluate(e=>e.ownerDocument.documentElement.scrollWidth<=e.ownerDocument.defaultView.innerWidth),'horizontal overflow');
 assert.equal(await main.locator(':scope > details[open]').count(),3);
 const content=await main.textContent(),key=lang+'-'+w;
 if(offline)assert.equal(content,webText.get(key));
 else{webText.set(key,content);if(w!==320&&process.env.UI_QA_SCREENSHOTS){await p.screenshot({path:process.env.UI_QA_SCREENSHOTS+'/s14-'+lang+'-'+w+'.png',fullPage:true});}}
 if(w===390&&offline){const target=lang==='vi'?'en':'vi';await f.locator('#switch').click();await f.locator('html[lang="'+target+'"] #s14').waitFor();}
 assert.deepEqual(errors,[]);
 console.log(lang,w,offline?'offline':'web','OK — 3 expandable sections, prompt style, content, transition, no overflow');
 }finally{await p.close()}
}
try{for(const offline of [false,true])for(const lang of ['vi','en'])for(const w of [320,390,1280])await check(lang,w,offline)}finally{await b.close()}
