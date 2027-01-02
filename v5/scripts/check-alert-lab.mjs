import assert from 'node:assert/strict';

export async function checkAlertLab(page,lang){
  const lab=page.locator('#alerts91');
  const slider=lab.locator('#shared91');
  const [yes,no]=lang==='vi'?['Cảnh báo','Không cảnh báo']:['Alert','No alert'];
  assert(await slider.isVisible());
  assert.deepEqual(await lab.locator('tbody small').allTextContents(),
    ['1–5','100–140'].map(range=>(lang==='vi'?'Thường ':'Usual ')+range));
  async function check(n){
    assert.equal(await slider.inputValue(),String(n));
    assert.equal(await lab.locator('#value91').textContent(),String(n));
    const cells=lab.locator('tbody td');
    const expected=[150,8,150,145].map(limit=>n>limit?yes:no);
    assert.deepEqual(await cells.allTextContents(),expected);
    assert.equal(await lab.locator('td.flag').count(),expected.filter(v=>v===yes).length);
    assert(await lab.evaluate(el=>el.scrollWidth<=el.clientWidth));
  }
  await check(100);
  await slider.press('Home');
  await check(0);
  for(const n of [5,8,145,150]){
    await slider.evaluate((el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}))},n);
    await check(n);
    await slider.press('ArrowRight');
    await check(n+1);
  }
  await slider.press('End');
  await check(200);
  await lab.locator('button[type=reset]').click();
  await check(100);
}
