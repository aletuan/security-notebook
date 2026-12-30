import chromium from '@sparticuz/chromium';
import {chromium as pw} from '@playwright/test';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')});
const root=process.env.NOTEBOOK_URL||'http://127.0.0.1:8085';
const preview=pathToFileURL('Security-Notebook-V5.0.16-preview.html').href;
const expected={
 vi:{title:'Hệ thống cần kiểm tra những gì?',headings:['Khám phá ý chính','Điều tra · Tự thử nhé','Kỹ sư · Kiểm tra yêu cầu, lỗi an toàn và nhật ký'],concepts:['Xác thực (Authentication)','Phân quyền (Authorization)','Kiểm tra tính hợp lệ của dữ liệu (Data Validation)'],reject:'Từ chối.',accept:'Chấp nhận.',transition:'làm thế nào yêu cầu đó tìm được đúng máy chủ của trường và được bảo vệ trên đường đi?',fail:'Nếu bất kỳ kiểm tra nào không đạt'},
 en:{title:'What should the system check?',headings:['Reveal the idea','Investigator · Try it yourself','Engineer · Request checks, safe errors and logs'],concepts:['Authentication','Authorization','Data validation'],reject:'Reject.',accept:'Accept.',transition:'how does it find the right school server and stay protected along the way?',fail:'If any check fails'}
};
const webText=new Map();
async function check(lang,w,offline){
 const p=await b.newPage({viewport:{width:w,height:900}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 try{
 await p.goto(offline?preview+'#/'+lang+'/s16/':root+'/'+lang+'/s16/');
 const f=offline?p.frameLocator('iframe'):p;
 await f.locator('html[lang="'+lang+'"] #s16').waitFor();
 const main=f.locator('#s16 .migrated'),prompt=main.locator(':scope > .prompt'),exp=expected[lang];
 assert.equal(await main.locator('.lesson-question').innerText(),exp.title);
 assert.equal(await prompt.count(),1);
 assert.equal(await prompt.evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(255, 242, 216)');
 const sections=main.locator(':scope > details');
 assert.equal(await sections.count(),3);
 assert.deepEqual(await main.locator(':scope > details > summary').allTextContents(),exp.headings);
 assert.equal(await sections.first().evaluate(e=>e.open),false);
 for(const summary of await main.locator('details > summary').all())await summary.click();
 for(const concept of exp.concepts)assert((await sections.first().innerText()).includes(concept));
 const investigator=sections.nth(1);
 assert.deepEqual(await investigator.locator('tbody td:last-child').allTextContents(),['8','8','80','8']);
 const responses=await investigator.locator('details > p > strong').allTextContents();
 assert.equal(responses.length,4);
 assert(responses.slice(0,3).every(s=>s.includes(exp.reject)));
 assert(responses[3].includes(exp.accept));
 const engineer=sections.nth(2);
 assert.equal(await engineer.locator(':scope > div').count(),7);
 assert.equal(await engineer.locator(':scope > p').filter({hasText:lang==='vi'?'MÁY CHỦ TRƯỜNG HỌC':'SCHOOL SERVER'}).evaluate(e=>getComputedStyle(e).borderTopStyle),'dashed');
 assert((await engineer.innerText()).includes(exp.fail));
 assert((await engineer.innerText()).includes('R42'));
 assert.equal(await engineer.locator('pre code').textContent(),'10:15 · Update grade\nResult: DENIED\nReason: Permission missing\nRequest ID: R42');
 assert((await main.innerText()).includes(exp.transition));
 assert(!/bank|ngân hàng|huấn luyện viên|coach|USD|transfer|chuyển tiền/i.test(await main.innerText()));
 assert(await main.evaluate(e=>e.ownerDocument.documentElement.scrollWidth<=e.ownerDocument.defaultView.innerWidth),'horizontal overflow');
 assert.equal(await main.locator(':scope > details[open]').count(),3);
 const content=await main.textContent(),key=lang+'-'+w;
 if(offline)assert.equal(content,webText.get(key));
 else{webText.set(key,content);if(w!==320&&process.env.UI_QA_SCREENSHOTS){await p.screenshot({path:process.env.UI_QA_SCREENSHOTS+'/s16-'+lang+'-'+w+'.png',fullPage:true});}}
 if(w===390&&offline){const target=lang==='vi'?'en':'vi';await f.locator('#switch').click();await f.locator('html[lang="'+target+'"] #s16').waitFor();}
 assert.deepEqual(errors,[]);
 console.log(lang,w,offline?'offline':'web','OK — 3 sections, 4 cases, request checks, log, transition, no overflow');
 }finally{await p.close()}
}
try{for(const offline of [false,true])for(const lang of ['vi','en'])for(const w of [320,390,1280])await check(lang,w,offline)}finally{await b.close()}
