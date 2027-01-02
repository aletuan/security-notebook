import {checkGallery} from './scripts/check-gallery.mjs'
import chromium from '@sparticuz/chromium'
import {chromium as pw} from '@playwright/test'
import assert from 'node:assert/strict'
const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')});
const t=await b.newPage({viewport:{width:390,height:844}}),errors=[]
t.on('pageerror',e=>errors.push(e.message))
t.setDefaultTimeout(5000)
try{
await t.goto('file://'+process.cwd()+'/Security-Notebook-V6.2.5-preview.html')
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
assert(await frame.locator('#s27 .terminal-bar').evaluate(el=>
 el.textContent.trim()==='Terminal' && el.nextElementSibling?.tagName==='PRE' &&
 getComputedStyle(el,'::before').boxShadow!=='none'),'offline Terminal bar')
assert.deepEqual(JSON.parse(await frame.locator('#s27 code.language-json').textContent()),{subject:'Maths',room:12,time:'09:00'})
assert((await frame.locator('#api-lab .terminal-bar + pre').innerText()).includes("curl -i 'https://dataverse.harvard.edu/api/search?q=data&per_page=1'"))
await frame.locator('header .burger').click()
await frame.locator('aside .map-module').filter({hasText:'Security operations'}).locator('summary').click()
await frame.locator('aside a[href$="/en/s81/"]').click()
await frame.locator('header .burger').click()
await frame.locator('#map .burger:focus').waitFor()
assert(await frame.locator('#map a[aria-current="page"]').evaluate(a=>{
 const rect=a.getBoundingClientRect()
 return rect.top>=document.querySelector('.map-top').getBoundingClientRect().bottom && rect.bottom<=innerHeight
}))
await frame.locator('aside .burger').click()
await frame.locator('#s81 > details > summary').nth(1).click()
await frame.locator('#limit81').fill('149')
assert((await frame.locator('#out81').innerText()).includes('Alert'))
await t.goto('file://'+process.cwd()+'/Security-Notebook-V6.2.5-preview.html#/en/s28/')
await frame.locator('#s28 .migrated > details > summary').nth(2).click()
await frame.locator('article a[href$="#school-records"]').first().click()
await frame.locator('#s28b details[open] #school-records').waitFor()
for(const lang of ['vi','en']){
  await t.goto('file://'+process.cwd()+'/Security-Notebook-V6.2.5-preview.html#/'+lang+'/s91/')
  for(const id of ['s91','s92','s93','s96','s98']){
    await frame.locator('html[lang="'+lang+'"] #'+id+' > details > summary').nth(1).click()
    await checkGallery(frame,lang,id)
    await frame.locator('#'+id+' .lesson-forward').click()
  }
  await frame.locator('#overview10 .lesson-forward').click()
  await frame.locator('#s101 > details > summary').nth(1).click()
  const diagram=frame.locator('#s101 details').nth(1).locator('img')
  await diagram.evaluate(img=>img.decode())
  assert.equal(await diagram.getAttribute('width'),'540')
  await frame.locator('#s101 .lesson-forward').click()
  await frame.locator('#s102 > details > summary').nth(1).click()
  const messages=await frame.locator('#s102 code.language-json').allTextContents()
  assert.equal(messages.length,2)
  const [request,response]=messages.map(value=>JSON.parse(value))
  assert.match(request.context,/01:47.*Exam App.*78.*87/)
  assert.match(response.answer,/Exam App/)
  const engineer=frame.locator('#s102 > details').nth(2)
  await engineer.locator(':scope > summary').click()
  const deepseek=engineer.locator('details')
  assert.equal(await deepseek.getAttribute('open'),null)
  await deepseek.locator('summary').click()
  await deepseek.locator('.terminal-bar + pre').waitFor()
  await frame.locator('#s102 .lesson-forward').click()
  await frame.locator('#s103 > details > summary').first().click()
  const vectorMap=frame.locator('#s103 details').first().locator('img').last()
  await vectorMap.evaluate(img=>img.decode())
  assert.equal(await vectorMap.getAttribute('height'),'488')
  assert.equal(await frame.locator('#s103 .lesson-forward').getAttribute('href'),'#map')
}
assert.deepEqual(errors,[])
console.log('offline navigation / languages / terminal / Module 8 lab OK')
}finally{await b.close()}
