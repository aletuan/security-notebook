import assert from 'node:assert/strict';

export async function checkAlertLab(page,lang){
  const lab=page.locator('#alerts91');
  const results=lab.locator('.comparison:visible');
  const show=lab.locator('button[type=button]');
  const score=lab.locator('output');
  assert.equal(await results.count(),0);
  await show.click();
  assert.match(await score.innerText(),/2\/3/);
  await lab.locator('input[value=A03]').check();
  assert.equal(await results.count(),0);
  await show.click();
  assert.match(await score.innerText(),/3\/3/);
  const [yes,no]=lang==='vi'?['Cảnh báo','Không cảnh báo']:['Alert','No alert'];
  assert.deepEqual(await results.locator('span').allTextContents(),
    [no,yes,no,no,yes,yes].map((s,i)=>(i%2?'B':'A')+' · '+s));
  assert(await lab.evaluate(el=>el.scrollWidth<=el.clientWidth));
  await lab.locator('button[type=reset]').click();
  assert.equal(await results.count(),0);
  assert.equal(await lab.locator('input:checked').count(),0);
  assert.equal(await score.innerText(),'');
}
