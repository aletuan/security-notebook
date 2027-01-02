import {checkClaims} from './scripts/check-claims.mjs'
import {checkContext} from './scripts/check-context.mjs'
import {checkTokens} from './scripts/check-tokens.mjs'
import {checkTraining} from './scripts/check-training.mjs'
import {checkNetwork} from './scripts/check-network.mjs'
import {checkNeuron} from './scripts/check-neuron.mjs'
import {checkThresholdLab} from './scripts/check-threshold-lab.mjs'
import {checkAlertLab} from './scripts/check-alert-lab.mjs'
import chromium from '@sparticuz/chromium'
import {chromium as pw} from '@playwright/test'
import assert from 'node:assert/strict'
const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')});
const t=await b.newPage({viewport:{width:390,height:844}}),errors=[]
t.on('pageerror',e=>errors.push(e.message))
t.setDefaultTimeout(5000)
try{
await t.goto('file://'+process.cwd()+'/Security-Notebook-V6.0.12-preview.html')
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
await t.goto('file://'+process.cwd()+'/Security-Notebook-V6.0.12-preview.html#/en/s28/')
await frame.locator('#s28 .migrated > details > summary').nth(2).click()
await frame.locator('article a[href$="#school-records"]').first().click()
await frame.locator('#s28b details[open] #school-records').waitFor()
for(const lang of ['vi','en']){
  await t.goto('file://'+process.cwd()+'/Security-Notebook-V6.0.12-preview.html#/'+lang+'/s91/')
  await frame.locator('html[lang="'+lang+'"] #s91 > details > summary').nth(1).click()
  await checkAlertLab(frame,lang)
  await frame.locator('#s91 .lesson-forward').click()
  await frame.locator('html[lang="'+lang+'"] #s92 > details > summary').nth(1).click()
  await checkThresholdLab(frame)
  await frame.locator('#s92 .lesson-forward').click()
  await frame.locator('html[lang="'+lang+'"] #s93 > details > summary').nth(1).click()
  await checkNeuron(frame,lang)
  await frame.locator('#s93 .lesson-forward').click()
  await frame.locator('html[lang="'+lang+'"] #s94 > details > summary').nth(1).click()
  await checkNetwork(frame,lang)
  await frame.locator('#s94 .lesson-forward').click()
  const sections=frame.locator('html[lang="'+lang+'"] #s95 > details > summary')
  await sections.nth(1).click()
  await sections.nth(2).click()
  await checkTraining(frame,lang)
  await frame.locator('#s95 .lesson-forward').click()
  await frame.locator('html[lang="'+lang+'"] #s96 > details > summary').nth(1).click()
  await checkTokens(frame,lang)
  await frame.locator("#s96 .lesson-forward").click()
  await frame.locator(`html[lang="${lang}"] #s97 > details > summary`).nth(1).click()
  await checkContext(frame,lang)
  await frame.locator("#s97 .lesson-forward").click()
  const parts=frame.locator(`html[lang="${lang}"] #s98 > details > summary`)
  await parts.nth(1).click()
  await parts.nth(2).click()
  await checkClaims(frame,lang)
}
assert.deepEqual(errors,[])
console.log('offline navigation / languages / terminal / Module 8 lab OK')
}finally{await b.close()}
