import chromium from '@sparticuz/chromium'
import {chromium as pw} from '@playwright/test'
import assert from 'node:assert/strict'
const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')});
const t=await b.newPage(),errors=[]
t.setDefaultTimeout(2800)
t.on('pageerror',e=>errors.push(e.message))
t.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
try{
await t.goto('file://'+process.cwd()+'/Module-8-V5-preview.html')
const frame=t.frameLocator('iframe')
await frame.locator('#overview8').waitFor()
await frame.locator('aside a[href$="/vi/s81/"]').click()
await frame.locator('#limit81').fill('149')
await frame.locator('#switch').click()
await frame.locator('html[lang="en"] #limit81').waitFor()
await frame.locator('aside a[href$="/en/s85/"]').click()
await frame.locator('#threshold85').fill('19')
assert.equal(await frame.locator('#value85').innerText(),'19')
console.log('offline OK')
}finally{console.log(errors);await b.close()}
