import assert from 'node:assert/strict';

export async function checkAlertLab(page,lang){
  const lab=page.locator('#alerts91');
  const results=lab.locator('.comparison:visible');
  const show=lab.locator('button[type=button]');
  const score=lab.locator('output');
  const slider=lab.locator('#shared91');
  assert(await slider.isHidden());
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
  const checkShared=async n=>{
    assert.equal(await lab.locator('#value91').textContent(),String(n));
    const cells=await lab.locator('.outcomes span').allTextContents();
    assert.deepEqual(cells,[8,145,15].flatMap(limit=>[
      'A · '+(n>150?yes:no),'B · '+(n>limit?yes:no)
    ]));
  };
  await checkShared(120);
  for(const n of [0,8,15,145,150]){
    await slider.evaluate((el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}))},n);
    await checkShared(n);
    await slider.press('ArrowRight');
    await checkShared(n+1);
  }
  await slider.press('End');
  await checkShared(200);
  assert.equal(await results.count(),3);
  assert(await lab.evaluate(el=>el.scrollWidth<=el.clientWidth));
  await lab.locator('button[type=reset]').click();
  assert.equal(await results.count(),0);
  assert.equal(await lab.locator('input:checked').count(),0);
  assert.equal(await score.innerText(),'');
  assert(await slider.isHidden());
  assert.equal(await slider.inputValue(),'120');
}
