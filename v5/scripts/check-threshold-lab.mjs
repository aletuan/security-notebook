import assert from 'node:assert/strict';
export async function checkThresholdLab(page,reduced=false){
 const lab=page.locator('#threshold92'), slider=lab.locator('#cut92');
 const model=lab.locator('#model92'),fit=lab.locator('#fit92'),finish=lab.locator('#finish92');
 const stats=()=>lab.locator('.stats92').innerText();
 const history=await page.locator('.history92 tbody tr').evaluateAll(rows=>rows.map(row=>[row.cells[0].textContent,row.cells[1].textContent]));
 assert.deepEqual(history.map(([n])=>Number(n)),[2,4,5,12,18,24]);
 assert.deepEqual(await lab.locator('#train92 tbody tr').evaluateAll(rows=>rows.map(row=>[row.cells[0].textContent,row.cells[1].textContent])),history);
 const examples=await page.locator('.scores92 tbody tr').evaluateAll(rows=>rows.map(r=>Array.from(r.cells,c=>Number(c.textContent))));
 assert.deepEqual(examples,[[3,4,2],[8,6,0],[15,5,1],[20,4,2]]);
 assert.equal(await slider.inputValue(),'20');
 assert.match(await stats(),/4\/6/);
 assert.equal(await model.isVisible(),false);
 for(const [n,right,wrong] of [...examples,[4,5,1],[5,6,0],[11,6,0],[12,5,1]]){
   await slider.evaluate((el,n)=>{el.value=n;el.dispatchEvent(new Event('input',{bubbles:true}))},n);
   assert((await stats()).startsWith(right+'/6'));
   assert.equal(await lab.locator('#train92 .wrong92').count(),wrong);
   assert.equal(await lab.locator('.miss92[visibility=visible]').count(),wrong);
 }
 await fit.click();
 if(!reduced){
   await finish.waitFor({state:'visible'});
   await fit.click();
   const paused=Number(await slider.inputValue());
   assert(paused<25);
   await fit.click();
   assert(Number(await slider.inputValue())>paused);
   await finish.click();
   assert.equal(await slider.inputValue(),'8');
   await fit.click();
   await lab.locator('#reset92').click();
   assert.equal(await slider.inputValue(),'20');
   assert(await finish.isHidden());
   await fit.click();
   await slider.press('End');
   assert.equal(await slider.inputValue(),'25');
   assert(await finish.isHidden());
   await fit.click();
 }
 await model.waitFor({state:'visible',timeout:25000});
 assert.equal(await slider.inputValue(),'8');
 assert.match(await stats(),/6\/6/);
 assert.match(await lab.locator('output').innerText(),/26.*5–11.*8/);
 await lab.locator('#test92').click();
 assert.match(await lab.locator('#result92').innerText(),/100 > 8 → (Bất thường|Unusual)/);
 assert(await lab.evaluate(el=>el.scrollWidth<=el.clientWidth));
 await slider.press('ArrowRight');
 assert.equal(await model.isVisible(),false);
 await lab.locator('#reset92').click();
 assert.equal(await slider.inputValue(),'20');
 assert.equal(await lab.locator('#result92').textContent(),'');
}
