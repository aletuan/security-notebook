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
 await page.locator('aside .map-module').filter({hasText:'Mạng máy tính'}).locator('summary').click();
 await page.locator('aside a[href$="/vi/overview2/"]').click();
 await page.waitForURL(host+base+'/vi/overview2/');
 await page.locator('article img').evaluate(i=>i.decode());
 await page.locator('#switch').click();await page.waitForURL(host+base+'/en/overview2/');
 // Check migrated, Original and Astro lesson markup across all modules.
 for(const lang of ['vi','en']){
  for(const id of ['s12','s22','s28','s33','s44','s53','s63','s75','s82']){
   await page.goto(host+base+'/'+lang+'/'+id+'/');
   await page.locator('article details').evaluateAll(nodes=>nodes.forEach(el=>el.open=true));
   for(const width of [320,390,1280]){
    await page.setViewportSize({width,height:844});
    const sizes=await page.locator('article img').evaluateAll(nodes=>nodes.map(img=>{
     const r=img.getBoundingClientRect();
     return [r.width,r.left,r.right,!!img.closest('details'),img.getAttribute('src')];
    }));
    assert(sizes.length>=2,lang+' '+id+' missing artwork');
    for(const [w,left,right,inside,src] of sizes){
     const max=!inside?560:/diary-drawer|s21-c56ca3d678/.test(src)?480:540;
     assert(w>0 && w<=max+1 && left>=-1 && right<=width+1,[lang,id,width,src,w,left,right].join(' '));
    }
   }
  }
 }
 await page.setViewportSize({width:390,height:844});
 // Lesson 3.3: check both languages and the narrow-phone layout.
 for (const lang of ['en','vi']) {
  await page.goto(host+base+'/'+lang+'/s33/');
  await page.locator('article .migrated > details').nth(0).evaluate(el=>el.open=true);
  await page.locator('article .migrated > details').nth(1).evaluate(el=>el.open=true);
  await page.locator('article .migrated > details').nth(2).evaluate(el=>el.open=true);
  assert.deepEqual(await page.locator('.permission-weight strong').allTextContents(),['4','2','1']);
  assert.deepEqual(await page.locator('.numeric-mode .mode-digit').allTextContents(),['6','4','0']);
  assert.equal(await page.locator('.numeric-result code').textContent(),'640');
  const terminal=await page.locator('article pre').innerText();
  assert.match(terminal,/chmod u=rw,g=r,o= notice\.txt[\s\S]*-rw-r-----[\s\S]*chmod 640 notice\.txt[\s\S]*-rw-r-----[\s\S]*chmod g-r notice\.txt[\s\S]*-rw-------/);
  assert.deepEqual(await page.locator('.numeric-compare tbody th').allTextContents(),['600','640','644','777']);
  for (const width of [320,390,1280]) {
   await page.setViewportSize({width,height:844});
   assert(await page.locator('.permission-numeric').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'numeric permissions overflow '+lang+' '+width);
   assert(await page.locator('.numeric-compare').evaluate(el=>el.getBoundingClientRect().right<=el.closest('article').getBoundingClientRect().right+1),'permission comparison overflow '+lang+' '+width);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page overflow '+lang+' '+width);
  }
 }
 // The title stays attached to the command area even when long lines scroll.
 for (const lang of ['vi','en']) {
  for (const [id,count] of [['s21',3],['s21b',2],['s22',3],['s24',3],['s25',2],['s64',2],['s52',9],['s53',14],['s61',11],['s62',8],['s73',9]]) {
   await page.goto(host+base+'/'+lang+'/'+id+'/');
   await page.locator('article details').evaluateAll(nodes=>nodes.forEach(el=>el.open=true));
   const bars=page.locator('article .terminal-bar');
   assert.equal(await bars.count(),count,lang+' '+id);
   if (id==='s25') {
    const samples=page.locator('article #mac-transport pre');
    assert.equal(await samples.count(),2);
    const [tcp,udp]=await samples.allInnerTexts();
    assert.deepEqual(tcp.trim().split('\n').map(line=>line.trim().split(/\s+/).at(-1)),['ESTABLISHED','ESTABLISHED','ESTABLISHED']);
    assert.ok(tcp.startsWith('netstat -an -p tcp | grep ESTABLISHED\n'));
    assert.ok(udp.startsWith('netstat -an -p udp\n'));
    assert.equal(udp.match(/^udp4.*[.]443$/gm)?.length,2);
    assert.doesNotMatch(udp,/ESTABLISHED/);
   }
   if (id==='s24') {
    const views=page.locator('article #mac-ports + figure.port-views');
    assert.equal(await page.locator('article #mac-ports + figure.port-views + #router-ports').count(),1);
    await page.locator('article #mac-ports, article #router-ports').evaluateAll(nodes=>nodes.forEach(el=>el.open=false));
    await views.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())));
    for (const width of [320,390,1280]) {
     await page.setViewportSize({width,height:844});
     assert.equal(await views.locator('img').count(),1);
     const panel=await views.locator('img').evaluate(i=>{
      const r=i.getBoundingClientRect();
      return [i.naturalWidth,r.width,r.height,r.left,r.right,i.closest('details').clientWidth];
     });
     const [natural,w,h,left,right,available]=panel;
     assert.equal(natural,860);
     assert(Math.abs(w-Math.min(480,available))<2 && left>=-1 && right<=width+1,lang+' diagram '+width);
     assert(Math.abs(h-w*310/860)<1,lang+' both scenes visible '+width);
    }
    await page.locator('article #mac-ports, article #router-ports').evaluateAll(nodes=>nodes.forEach(el=>el.open=true));
    const local=page.locator('article #mac-ports pre');
    assert.match(await local.innerText(),/^lsof -nP -iTCP -sTCP:LISTEN/);
    const router=page.locator('article #router-ports pre');
    assert.equal(await router.count(),2);
    assert.match(await router.nth(0).innerText(),/^netstat -rn -f inet .*default.*\ndefault\s+192[.]168[.]68[.]1/);
    const report=await router.nth(1).innerText();
    assert.deepEqual(report.split('\n').slice(0,2),[
     'nmap -sT -n -Pn -p 80,443 --reason --host-timeout 10s 192.168.68.1',
     'Nmap scan report for 192.168.68.1'
    ],lang+' gateway command and output');
    assert.match(report,/80[/]tcp\s+open\s+http\s+syn-ack/);
    assert.match(report,/443[/]tcp\s+open\s+https\s+syn-ack/);
   }
   if (id==='s22') {
    const lookup=page.locator('article #lookup');
    assert.equal(await lookup.locator('details').count(),0);
    assert.equal(await page.locator('article #lookup + figure.support-art + #lookup-google').count(),1);
    const samples=await page.locator('article pre').allInnerTexts();
    assert.deepEqual(samples.map(s=>s.split('\n')[0]),['nslookup harvard.edu','nslookup harvard.edu 8.8.8.8','dig harvard.edu A +noall +answer']);
    assert.match(samples[0],/192\.168\.68\.1#53/);
    assert.match(samples[1],/8\.8\.8\.8#53/);
    assert.match(samples[2],/harvard\.edu\.\s+300\s+IN\s+A\s+192\.0\.66\.20/);
    assert.equal(await page.locator('article #dns-ttl pre').count(),1);
   }
   if (id==='s21b') {
    const steps=page.locator('article pre');
    assert.match(await steps.nth(0).innerText(),/^route -n get default/);
    assert.match(await steps.nth(1).innerText(),/^curl -4/);
    assert.match(await page.locator('article small').first().innerText(),/^2[.]2 /);
    assert.equal(await page.locator('aside .map-module[open] .map-number').count(),11);
   }
   if (id==='s21') {
    await page.locator('article img[src$="/s21-ipv4-network.svg"]').evaluate(img=>{img.loading='eager';return img.decode()});
    const sections=page.locator('article > section > .migrated > details');
    const tasks=sections.nth(1).locator(':scope > details');
    assert.equal(await tasks.count(),3); // Reasoning check followed by two macOS tasks
    assert.doesNotMatch(await sections.nth(1).innerText(),/iPhone/);
    const commands=['networksetup -getinfo Wi-Fi','ping -c 4'];
    for (const [index,command] of commands.entries()) {
     const terminal=tasks.nth(index+1).locator('pre');
     assert.ok((await terminal.innerText()).startsWith(command),lang+' '+command);
    }
    assert.match(await sections.nth(2).locator('pre').innerText(),/networksetup -listallhardwareports[\s\S]*ipconfig getifaddr en0/);
    const ping=page.locator('article pre').filter({hasText:'ping -c 4'});
    assert.match(await ping.innerText(),/^ping -c 4 192[.]168[.]1[.]1\n.*time=2[.]100 ms\n4 packets transmitted, 4 packets received, 0[.]0% packet loss/);
    const diagram=page.locator('article img[src$="/s21-ping.svg"]');
    await diagram.evaluate(img=>{img.loading='eager';return img.decode()});
    assert.ok((await diagram.getAttribute('alt')).length>0);
    assert.match(await page.locator('article').textContent(),/ICMP.*Echo Request.*Echo Reply/s);
   }
   assert.doesNotMatch(await page.locator('article').textContent(),/Terminal\s*(?:·\s*)?\d+/);
   if (['s52','s53','s61','s62'].includes(id)) {
    const roles=await page.locator('figcaption.lab-step > span').allTextContents();
    assert.deepEqual([...new Set(roles)],lang==='vi'?['Máy chủ','Máy khách']:['Server','Client']);
   }
   for (const width of [320,390,1280]) {
    await page.setViewportSize({width,height:844});
    assert(await bars.evaluateAll(nodes=>nodes.every(el=>{
     const pre=el.nextElementSibling, dots=getComputedStyle(el,'::before');
     if (el.textContent.trim()!=='Terminal' || pre?.tagName!=='PRE' || dots.boxShadow==='none') return false;
     const bar=el.getBoundingClientRect(), body=pre.getBoundingClientRect();
     return bar.width>0 && bar.right<=innerWidth+1 && Math.abs(bar.bottom-body.top)<1 &&
       Math.abs(bar.width-body.width)<1 && (pre.scrollWidth<=pre.clientWidth+1 || ['auto','scroll'].includes(getComputedStyle(pre).overflowX));
    })),lang+' '+id+' terminal at '+width);
   }
  }
 }
 // Modules 7–8: layouts, key lesson data and interactive filters.
 for (const lang of ['en','vi']) {
  for (const id of ['s72','s73','s74','s81','s82','s83','s84']) {
   await page.goto(host+base+'/'+lang+'/'+id+'/');
   await page.locator('article details').evaluateAll(nodes=>nodes.forEach(el=>el.open=true));
   if(id==='s73') assert.equal(await page.locator('article .lab-step').count(),9);
   else {
    const aids=page.locator('article .study-map, article .study-table');
    assert(await aids.count()>=1,'missing study aid '+lang+' '+id);
    for(const width of [320,390,1280]) {
     await page.setViewportSize({width,height:844});
     assert(await aids.evaluateAll(nodes=>nodes.every(el=>el.scrollWidth<=el.clientWidth+2 && el.getBoundingClientRect().right<=el.closest('article').getBoundingClientRect().right+2)),'study aid overflow '+lang+' '+id+' '+width);
    }
   }
   if(id==='s82') {
    for(const [value,count] of [['T42',4],['R9',2],['',7]]) {
     await page.locator('#pick82').selectOption(value);
     assert.equal(await page.locator('#records82 li:visible').count(),count);
    }
   }
  }
 }
 await page.setViewportSize({width:390,height:844});
 await page.goto(host+base+'/Security-Notebook-v4.html#s81');assert.equal(await page.locator('#s81').count(),1);
 assert.deepEqual(errors,[]);console.log('Project entry redirects, language persistence, course map, image decode and V4 deep link OK');
}finally{await b.close()}
