import chromium from '@sparticuz/chromium';
import {chromium as pw} from '@playwright/test';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {mkdirSync} from 'node:fs';
const browser=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')});
const url=process.env.NOTEBOOK_URL||'http://127.0.0.1:8086';
const offlineFile=pathToFileURL('Security-Notebook-V5.0.33-preview.html').href;
const screenshotDir=process.env.UI_QA_SCREENSHOTS;
if(screenshotDir)mkdirSync(screenshotDir,{recursive:true});
const questions={
 en:['What are we protecting?','What could cause harm?','How do we protect it?','What if one layer of protection fails?','Where should the system check?','What should the system check?'],
 vi:['Chúng ta bảo vệ điều gì?','Điều gì có thể gây hại?','Chúng ta bảo vệ bằng cách nào?','Nếu một lớp bảo vệ thất bại thì sao?','Hệ thống cần kiểm tra ở đâu?','Hệ thống cần kiểm tra những gì?']
};
const topics={
 en:['Confidentiality, integrity and availability','Threats, vulnerabilities, exposure and risk','Prevention, detection and recovery','Defense in depth','Trust boundaries and server-side checks','Authentication, authorization and data validation'],
 vi:['Tính bí mật, toàn vẹn và sẵn sàng','Mối đe dọa, lỗ hổng, mức độ phơi lộ và rủi ro','Ngăn chặn, phát hiện và khôi phục','Phòng thủ nhiều lớp','Ranh giới tin cậy và kiểm tra phía máy chủ','Xác thực, phân quyền và kiểm tra tính hợp lệ của dữ liệu']
};
const ids=['overview1',...Array.from({length:6},(_,i)=>'s1'+(i+1))];
let count=0;
const screen=async(p,name,full=false)=>{if(screenshotDir)await p.screenshot({path:screenshotDir+'/'+name+'.png',fullPage:full,animations:'disabled'})};
async function test(offline,lang,width){
 const p=await browser.newPage({viewport:{width,height:900}});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 const root=offline?p.frameLocator('iframe'):p;
 const route=id=>offline?offlineFile+'#/'+lang+'/'+id+'/':url+'/'+lang+'/'+id+'/';
 const wait=id=>root.locator('html[lang="'+lang+'"] article > section#'+id).waitFor();
 const menu=root.locator('#map');const mobile=width<=850;
 for(const id of ids){
  await p.goto(route(id),{waitUntil:'domcontentloaded'});await wait(id);
  const lesson=root.locator('article > section#'+id); 
  const maxWidth=await lesson.evaluate(e=>({scroll:e.ownerDocument.documentElement.scrollWidth,view:e.ownerDocument.defaultView.innerWidth}));
  assert(maxWidth.scroll<=maxWidth.view,lang+'/'+id+' page overflow');
  if(id==='overview1'){
   const path=lesson.locator('.module1-learning-path');
   assert.deepEqual(await path.locator('.path-question').allTextContents(),questions[lang]);
   assert.deepEqual(await path.locator('.path-topic').allTextContents(),topics[lang]);
   const valid=await path.locator('a').evaluateAll(els=>els.every(e=>e.getBoundingClientRect().width>0&&e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().height>=40));
   assert(valid,'path items wrap and meet target size');
   if(!offline&&screenshotDir&&width!==320){await path.scrollIntoViewIfNeeded();await screen(p,lang+'-overview-'+width);}
   await path.locator('a').nth(3).click();await wait('s14');
   assert.equal(await root.locator('#s14 .lesson-question').innerText(),questions[lang][3]);
   await p.goto(route(id),{waitUntil:'domcontentloaded'});await wait(id);
  }else{
   const ix=Number(id.slice(-1))-1;
   assert.equal(await lesson.locator('.lesson-question').innerText(),questions[lang][ix]);
   assert.equal(await lesson.locator('.lesson-topic').innerText(),topics[lang][ix]);
   assert((await lesson.locator('.lesson-story').innerText()).length>0);
   assert.equal(await lesson.locator(':scope > .migrated > details').count(),3);
   assert.equal(await lesson.locator('.prompt').first().evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(255, 242, 216)');
   if(!offline&&id==='s14'&&width!==320)await screen(p,lang+'-lesson-'+width);
  }
  if(mobile){
   assert.equal(await menu.isVisible(),false);
   await root.locator('header .burger').click();
   assert.equal(await menu.isVisible(),true);
  }
  const links=menu.locator('.map-module').first().locator('a');
  assert.equal(await links.count(),7);
  assert.deepEqual((await links.allTextContents()).slice(1),questions[lang].map((q,i)=>'1.'+(i+1)+' '+q));
  assert.equal(await menu.locator('a[aria-current="page"]').count(),1);
  assert((await menu.locator('a[aria-current="page"]').getAttribute('href')).includes('/'+id+'/'));
  if(mobile){
   const fits=await links.evaluateAll(els=>els.every(e=>e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().height>=44));
   assert(fits,'mobile menu target size and wrap');
   if(!offline&&id==='s14'&&width===390)await screen(p,lang+'-menu-'+width);
   await menu.locator('.burger').click();assert.equal(await menu.isVisible(),false);
  }
  count++;
 }
 const other=lang==='en'?'vi':'en';
 await p.goto(route('s14'),{waitUntil:'domcontentloaded'});await wait('s14');
 await root.locator('#switch').click();
 await root.locator('html[lang="'+other+'"] #s14').waitFor();
 assert.equal(await root.locator('.lesson-question').innerText(),questions[other][3]);
 assert.deepEqual(errors,[]);
 await p.close();
 console.log('PASS',offline?'offline':'web',lang,width+'px','7 routes, ordered path, heading/subtitle, active menu, mobile controls, language switching');
}
try{for(const offline of [false,true])for(const lang of ['en','vi'])for(const width of [320,390,1280])await test(offline,lang,width);console.log('PASS',count,'page/viewport/mode combinations.')}finally{await browser.close()}
