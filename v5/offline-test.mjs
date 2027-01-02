import chromium from '@sparticuz/chromium'
import {chromium as pw} from '@playwright/test'
import assert from 'node:assert/strict'
const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')});
const t=await b.newPage({viewport:{width:390,height:844}}),errors=[]
t.on('pageerror',e=>errors.push(e.message))
t.setDefaultTimeout(5000)
try{
await t.goto('file://'+process.cwd()+'/Security-Notebook-V6.0.10-preview.html')
const frame=t.frameLocator('iframe')
await frame.locator('#intro').waitFor()
await frame.locator('header .burger').click()
await frame.locator('aside a[href$="/vi/s11/"]').click()
await frame.locator('#s11').waitFor()
await frame.locator('#switch').click()
await frame.locator('html[lang="en"] #s11').waitFor()
await frame.locator('header .burger').click()
await frame.locator('aside .map-module').filter({hasText:'Networking'}).locator('summary').click()
await frame.locator('aside a[href$="/en/s27/"]').click()
await frame.locator('#s27').waitFor()
await frame.locator('#api-lab > summary').click()
assert.deepEqual(JSON.parse(await frame.locator('#s27 code.language-json').textContent()),{subject:'Maths',room:12,time:'09:00'})
assert((await frame.locator('#api-lab .terminal-bar + pre').innerText()).includes("curl -i 'https://dataverse.harvard.edu/api/search?q=data&per_page=1'"))
await frame.locator('header .burger').click()
await frame.locator('aside .map-module').filter({hasText:'Security operations'}).locator('summary').click()
await frame.locator('aside a[href$="/en/s81/"]').click()
await frame.locator('#s81 > details > summary').nth(1).click()
await frame.locator('#limit81').fill('149')
assert((await frame.locator('#out81').innerText()).includes('Alert'))
assert.deepEqual(errors,[])
console.log('offline navigation / languages / terminal / Module 8 lab OK')
}finally{await b.close()}
