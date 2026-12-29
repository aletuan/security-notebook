import chromium from '@sparticuz/chromium';
import {chromium as pw} from '@playwright/test';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import fs from 'node:fs';
const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')});
const root=process.env.NOTEBOOK_URL||'http://127.0.0.1:8085';
const preview=pathToFileURL('Security-Notebook-V5.0.15-preview.html').href;
const expected={
 vi:{headings:['Khám phá ý chính','Điều tra · Tự thử nhé','Kỹ sư · Kiểm tra tại trình duyệt, máy chủ và cơ sở dữ liệu'],concept:'Ranh giới tin cậy (Trust Boundary)',transition:'máy chủ cần kiểm tra những thông tin gì?'},
 en:{headings:['Reveal the idea','Investigator · Try it yourself','Engineer · Browser, server and database checks'],concept:'trust boundary',transition:'what information must the server check to make the right decision?'}
};
const webText=new Map();
async function check(lang,w,offline){
 const p=await b.newPage({viewport:{width:w,height:900}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 try{
 await p.goto(offline?preview+'#/'+lang+'/s15/':root+'/'+lang+'/s15/');
 const f=offline?p.frameLocator('iframe'):p;
 await f.locator('html[lang="'+lang+'"] #s15').waitFor();
 const main=f.locator('#s15 .migrated'),prompt=main.locator(':scope > .prompt');
 assert.equal(await prompt.count(),1);
 assert.equal(await prompt.evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(255, 242, 216)');
 const sections=main.locator(':scope > details');
 assert.equal(await sections.count(),3);
 assert.deepEqual(await main.locator(':scope > details > summary').allTextContents(),expected[lang].headings);
 assert.equal(await sections.first().evaluate(e=>e.open),false);
 for(const summary of await main.locator('details > summary').all())await summary.click();
 assert((await sections.first().innerText()).includes(expected[lang].concept));
 assert((await main.innerText()).includes(expected[lang].transition));
 const engineer=sections.nth(2);
 assert.equal(await engineer.locator(':scope > div').count(),3);
 assert.equal(await engineer.locator(':scope > p').filter({hasText:lang==='vi'?'RANH GIỚI TIN CẬY':'TRUST BOUNDARY'}).evaluate(e=>getComputedStyle(e).borderTopStyle),'dashed');
 assert.equal(await engineer.locator(':scope > div').nth(1).evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(255, 240, 215)');
 assert.equal(await engineer.locator(':scope > div').nth(2).evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(230, 239, 255)');
 assert.equal(await engineer.locator('a').count(),1);
 assert(!/bank|ngân hàng|\bSam\b|5,000 USD|5\.000 USD/i.test(await main.innerText()));
 assert(await main.evaluate(e=>e.ownerDocument.documentElement.scrollWidth<=e.ownerDocument.defaultView.innerWidth),'horizontal overflow');
 assert.equal(await main.locator(':scope > details[open]').count(),3);
 const content=await main.textContent(),key=lang+'-'+w;
 if(offline)assert.equal(content,webText.get(key));
 else{webText.set(key,content);if(w!==320&&process.env.UI_QA_SCREENSHOTS){await p.screenshot({path:process.env.UI_QA_SCREENSHOTS+'/s15-'+lang+'-'+w+'.png',fullPage:true});}}
 if(w===390&&offline){const target=lang==='vi'?'en':'vi';await f.locator('#switch').click();await f.locator('html[lang="'+target+'"] #s15').waitFor();}
 assert.deepEqual(errors,[]);
 console.log(lang,w,offline?'offline':'web','OK — 3 expandable sections, prompt style, content, transition, no overflow');
 }finally{await p.close()}
}
try{for(const offline of [false,true])for(const lang of ['vi','en'])for(const w of [320,390,1280])await check(lang,w,offline)}finally{await b.close()}
