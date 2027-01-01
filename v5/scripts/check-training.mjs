import assert from 'node:assert/strict';
export async function checkTraining(page,lang){
  const lab=page.locator('#train95');
  const click=id=>lab.locator('#'+id+'95').click();
  const check=async(epoch,correct,weight,first=1)=>{
    const stats=await lab.locator('#stats95').textContent();
    assert(stats.startsWith('Epoch '+epoch+' ·'));
    assert(stats.includes(correct+'/3'));
    assert(stats.endsWith(correct===3?' 0':lang==='vi'?'0,33':'0.33'));
    assert.deepEqual(await lab.locator('.weight').allTextContents(),['×'+first,'×'+weight]);
    assert(await lab.evaluate(el=>el.scrollWidth<=el.clientWidth));
  };
  const event=()=>lab.locator('#event95').textContent();
  await check(0,2,'1');
  await click('test');
  assert.match(await event(),/^F .*1 → 1 .*Loss 0 → 0$/);
  for(const name of ['A','B']){
    await click('one');
    assert((await event()).startsWith(name+' ·'));
    await check(0,2,'1');
  }
  await click('one');
  await check(1,3,'0');
  assert.match(await event(),/^E .*1 → 0 .*Loss 1 → 0$/);
  assert.equal(await lab.locator('.change').count(),1);
  await click('epoch');
  await click('test');
  assert.match(await event(),/^F .*1 → 0 .*Loss 0 → 1$/);
  await check(2,3,'0');
  for(const [rate,weight] of [['0.1',lang==='vi'?'0,9':'0.9'],['0.5',lang==='vi'?'0,5':'0.5'],['2','-1']]){
    await click('reset');
    await lab.locator('select').selectOption(rate);
    await click('epoch');
    await check(1,rate==='2'?2:3,weight);
    if(rate==='2'){
      const cells=await lab.locator('.records span').allTextContents();
      assert.deepEqual([cells[3],cells[7],cells[11]],['0','0','0']);
      await click('epoch');
      await check(2,3,'-1',3);
      assert.deepEqual(await lab.locator('.weight').allTextContents(),['×3','×-1']);
    }
  }
  await click('reset');
  const curve=page.locator('#slope95');
  const step=()=>curve.locator('#step95').click();
  const pos=async x=>assert.equal(Number(await curve.locator('circle').getAttribute('cx')),x);
  await step();await pos(296);
  const rate=curve.locator('input');
  for(let i=0;i<4;i++)await rate.press('ArrowRight');
  await step();await pos(180);
  await rate.press('End');
  await step();await pos(35);
  await step();await pos(325);
  await rate.press('Home');
  assert(await curve.evaluate(el=>el.scrollWidth<=el.clientWidth));
}
