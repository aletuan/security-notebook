import chromium from '@sparticuz/chromium'
import {chromium as pw} from '@playwright/test'
import assert from 'node:assert/strict'
const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')});
const t=await b.newPage({viewport:{width:390,height:844}}),errors=[];
t.on('pageerror',e=>errors.push(e.message));t.setDefaultTimeout(8000);
const ids=['overview5',...Array.from({length:4},(_,i)=>'s5'+(i+1)),'overview6',...Array.from({length:4},(_,i)=>'s6'+(i+1)),'overview7',...Array.from({length:5},(_,i)=>'s7'+(i+1))];
const u='file://'+process.cwd()+'/Security-Notebook-V6.0.14-preview.html';
try{
 for(const id of ids){
  await t.goto(u+'#/vi/'+id+'/');
  const f=t.frameLocator('iframe');
  await f.locator('html[lang="vi"] #'+id).waitFor();
  assert(!(await f.locator('.migrated').innerText()).includes('Nguyên bản tiếng Anh'));
  await f.locator('header .burger').click();assert(await f.locator('#map').isVisible());await f.locator('aside .burger').click();assert(!await f.locator('#map').isVisible());
  const preVI=await f.locator('.migrated pre').allTextContents();
  await f.locator('#switch').click();await f.locator('html[lang="en"] #'+id).waitFor();
  const preEN=await f.locator('.migrated pre').allTextContents();
  assert.deepEqual(preVI,preEN);
  await f.locator('#switch').click();await f.locator('html[lang="vi"] #'+id).waitFor();
  assert.equal(await f.locator('a[aria-current="page"]').count(),1);
  await f.locator('article').evaluate(el=>el.querySelectorAll('details').forEach(x=>x.open=true));
  const images=await f.locator('article').evaluate(async el=>{for(const im of el.querySelectorAll('img')){im.loading='eager';await im.decode()}return [...el.querySelectorAll('img')].every(im=>im.naturalWidth>0)});
  assert(images,id);
  assert(await f.locator('html').evaluate(el=>el.scrollWidth<=el.clientWidth),id+' overflow');
 }
 await t.goto(u+'#/vi/s75/');await t.frameLocator('iframe').locator('#s75').waitFor();
 await t.screenshot({path:'mobile-vi-75.png'});
 await t.setViewportSize({width:1280,height:900});
 await t.goto(u+'#/vi/overview5/');await t.frameLocator('iframe').locator('#overview5').waitFor();await t.screenshot({path:'desktop-vi-overview5.png'});
 assert.deepEqual(errors,[]);
 console.log('13 lessons + 3 overviews / 32 language routes: offline switch, burger, images, code parity OK');
}finally{await b.close()}
