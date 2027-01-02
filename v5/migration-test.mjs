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
async function test(width){
const t=await b.newPage(),errors=[],issues=[]
t.setDefaultTimeout(20000)
t.on('pageerror',e=>errors.push(e.message))
t.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
const ids=['intro','guide','overview1',...Array.from({length:6},(_,i)=>'s1'+(i+1)),'overview2','s21','s21b',...Array.from({length:8},(_,i)=>'s2'+(i+2)),'overview3',...Array.from({length:5},(_,i)=>'s3'+(i+1)),'overview4',...Array.from({length:5},(_,i)=>'s4'+(i+1)),'overview5',...Array.from({length:4},(_,i)=>'s5'+(i+1)),'overview6',...Array.from({length:4},(_,i)=>'s6'+(i+1)),'overview7',...Array.from({length:5},(_,i)=>'s7'+(i+1)),'overview8','s81','s82','s83','s84','s85','overview9','s91','s92','s93','s94','s95','s96','s97','s98']
ids.splice(ids.indexOf("s29"),0,"s28b")
for(const lang of ['vi','en'])for(const id of ids){
 await t.setViewportSize({width,height:844});await t.goto('http://127.0.0.1:8085'+(process.env.NOTEBOOK_BASE||'')+'/'+lang+'/'+id+'/')
 assert.equal(await t.getAttribute('html','lang'),lang)
 assert.equal(await t.getAttribute('#switch','href'),(process.env.NOTEBOOK_BASE||'')+'/'+(lang==='vi'?'en':'vi')+'/'+id+'/')
 const stages=lang==='vi'?['Tình huống','Khám phá ý chính','Điều tra','Kỹ sư']:['Scenario','Discover the main idea','Investigate','Engineer']
 if(id==='guide')assert.deepEqual(await t.locator('article .guide-step strong').allTextContents(),stages)
 if (/^s\d\d(b)?$/.test(id)) {
  assert.equal((await t.locator('article small').first().innerText()).split('/').pop().trim(),stages[0].toUpperCase(),lang+'/'+id)
  const labels=await t.locator('article > section').evaluate(section=>{
   const root=section.querySelector(':scope > .migrated') ?? section
   const sections=[...root.querySelectorAll(':scope > details')]
   if(sections.some(d=>d.open))throw Error("A lesson section opened before the learner chose it")
   for(const d of sections) d.open=false
   const opening=root.querySelector(':scope > .prompt')
   if(!opening || !sections.length || !(opening.compareDocumentPosition(sections[0]) & Node.DOCUMENT_POSITION_FOLLOWING))
    throw Error('Missing opening prompt before the lesson sections')
   const visual=opening.previousElementSibling
   const image=visual?.matches('img')?visual:visual?.querySelector('img')
   if(!image?.alt.trim() || opening.nextElementSibling!==sections[0] ||
      (opening.textContent.match(/\?/g)||[]).length!==1)
    throw Error('Expected a visual clue with alt text followed by one scenario question')
   for(let node=sections[0];node;node=node.nextSibling){
    if(node.nodeType===Node.TEXT_NODE && !node.textContent.trim())continue
    if(node.nodeType===Node.COMMENT_NODE || sections.includes(node))continue
    if(node.matches?.('footer,.lesson-bridge') && (sections.at(-1).compareDocumentPosition(node)&Node.DOCUMENT_POSITION_FOLLOWING))continue
    throw Error('Content outside lesson sections: '+node.textContent.slice(0,80))
   }
   for(const bar of root.querySelectorAll('.terminal-bar')){
    const pre=bar.nextElementSibling
    if(pre?.tagName!=='PRE'||/^%\s/m.test(pre.textContent))throw Error('Unexpected Terminal prompt or missing transcript')
   }
   return sections.map(d=>d.querySelector(':scope > summary').textContent.trim())
  })
  assert.deepEqual(labels,stages.slice(1),lang+'/'+id)
 }
 await t.evaluate(()=>document.querySelectorAll('article details').forEach(x=>x.open=true))
 let status=await t.evaluate(async()=>{for(const im of document.images){im.loading='eager';try{await im.decode()}catch{return 'image '+im.src}}return document.documentElement.scrollWidth<=innerWidth?'ok':'overflow '+document.documentElement.scrollWidth})
 if(status!=='ok')issues.push([width,lang,id,status])
 if(width===390 || (width===320 && id==='s25')){
   await t.click('header .burger')
   const map=t.locator('#map')
   await map.locator('.map-top .burger:focus').waitFor()
   const active=map.locator('a[aria-current="page"]')
   assert.equal(await active.count(),1)
   const result=await active.evaluate(a=>{
     const menu=a.closest('#map'), head=menu.querySelector('.map-top')
     const row=a.getBoundingClientRect(), top=head.getBoundingClientRect().bottom
     const bottom=menu.getBoundingClientRect().bottom, style=getComputedStyle(a)
     const offset=(row.top+row.bottom-top-bottom)/2
     const target=Math.max(0,Math.min(menu.scrollHeight-menu.clientHeight,menu.scrollTop+offset))
     return [style.fontWeight,style.boxShadow,style.backgroundColor,row.height>=44,
       row.top>=top-1 && row.bottom<=bottom+1,Math.abs(menu.scrollTop-target)<2,
       menu.scrollWidth<=menu.clientWidth,getComputedStyle(head).position]
   })
   assert.deepEqual(result,['600','none','rgb(225, 244, 236)',true,true,true,true,'sticky'],lang+id)
   if(id==='s25'){
     assert.equal(await active.locator('.map-number').innerText(),'2.6')
     assert.equal(await active.evaluate(a=>getComputedStyle(a).display),'grid')
     await t.keyboard.press('Tab')
     assert(await map.locator('.map-intro a:first-child').evaluate(a=>a===document.activeElement && getComputedStyle(a).outlineStyle==='solid'))
     await map.evaluate(el=>{el.querySelector('details[open]').open=false;el.scrollTop=el.scrollHeight})
     assert(await map.locator('.map-top').evaluate(el=>Math.abs(el.getBoundingClientRect().top)<1))
     await t.click('aside .burger')
     await t.click('header .burger')
     await active.waitFor()
   }
   await t.click('aside .burger')
   assert(!await map.isVisible())
 }
 if(id==='s81'){await t.locator('#lab81').scrollIntoViewIfNeeded();await t.locator('#rows81>div').first().waitFor({state:'attached'});await t.fill('#limit81','149');for(let [i,n] of [150,1,151].entries()){await t.selectOption('#filter81',{index:i});assert.equal(await t.locator('#rows81>div').count(),n)}}
 if(id==='s82'){for(const [v,n] of [['T42',4],['R9',2]]){await t.selectOption('#pick82',v);assert.equal(await t.locator('#records82 li:visible').count(),n)}}
 if(id==='s83'||id==='s84'){let sel=id==='s83'?'#rank83':'#plan84';for(const btn of await t.locator(sel+' button').all())await btn.click();assert.equal(await t.locator(sel+' button:disabled').count(),0)}
 if(id==='s98'){if(width===390)await t.setViewportSize({width:320,height:844});await checkClaims(t,lang);assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))}
 if(id==='s97') await checkContext(t,lang)
 if(id==='s96'){
   await checkTokens(t,lang)
   if(width===390){
     await t.setViewportSize({width:320,height:844})
     await checkTokens(t,lang)
     assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   }
 }
 if(id==='s95'){
   await checkTraining(t,lang)
   if(width===390){
     await t.setViewportSize({width:320,height:844})
     await checkTraining(t,lang)
     assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   }
 }
 if(id==='s94'){
   await checkNetwork(t,lang)
   if(width===390){
     await t.setViewportSize({width:320,height:844})
     await checkNetwork(t,lang)
     assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   }
 }
 if(id==='s93'){
   await checkNeuron(t,lang)
   if(width===390){
     await t.setViewportSize({width:320,height:844})
     await checkNeuron(t,lang)
     assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   }
 }
 if(id==='s92'){
   await checkThresholdLab(t)
   if(width===390){
     await t.setViewportSize({width:320,height:844})
     await t.emulateMedia({reducedMotion:'reduce'})
     await checkThresholdLab(t,true)
     await t.emulateMedia({reducedMotion:'no-preference'})
     assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   }
 }
 if(id==='s91'){
   await checkAlertLab(t,lang)
   if(width===390){
     await t.setViewportSize({width:320,height:844})
     await checkAlertLab(t,lang)
     assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   }
 }
 if(id==='s85'){await t.fill('#threshold85','19');assert.equal(await t.innerText('#value85'),'19')}
}
console.log(width+' px: 128 routes checked',issues,errors)
assert.deepEqual(issues,[]);assert.deepEqual(errors,[])
 await t.close()
}
try{await Promise.all((process.env.NOTEBOOK_WIDTHS||'320,390,1280').split(',').map(Number).map(test));console.log('All requested page/viewport combinations tested')}finally{await b.close()}
