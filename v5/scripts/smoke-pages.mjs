import assert from 'node:assert/strict';
import chromium from '@sparticuz/chromium';
import {chromium as pw} from '@playwright/test';
// Use a prefixed HTTP mount that has NO fallback files at the server root.
const host='http://127.0.0.1:8085', base=process.env.NOTEBOOK_BASE||'/security-notebook';
const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')});
try {
 const page=await b.newPage({viewport:{width:390,height:844}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 assert.equal((await page.goto(host+base+'/')).status(),200);
 await page.waitForURL(host+base+'/en/intro/');
 await page.locator('#switch').click();
 await page.waitForURL(host+base+'/vi/intro/');
 await page.goto(host+base+'/');await page.waitForURL(host+base+'/vi/intro/');
 await page.locator('header .burger').click();
 await page.locator('aside details').filter({hasText:'Mạng máy tính'}).locator('summary').click();
 await page.locator('aside a[href$="/vi/overview2/"]').click();
 await page.waitForURL(host+base+'/vi/overview2/');
 await page.locator('article img').evaluate(i=>i.decode());
 await page.locator('#switch').click();await page.waitForURL(host+base+'/en/overview2/');
 await page.goto(host+base+'/Security-Notebook-v4.html#s81');assert.equal(await page.locator('#s81').count(),1);
 assert.deepEqual(errors,[]);console.log('Project entry redirects, language persistence, course map, image decode and V4 deep link OK');
}finally{await b.close()}
