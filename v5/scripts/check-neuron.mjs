import assert from 'node:assert/strict';
export async function checkNeuron(page,lang){
  const lab=page.locator('#neuron93');
  const sample=id=>lab.locator('[data-sample="'+id+'"]').click();
  const check=async(sum,flag)=>{
    assert.equal(await lab.locator('#sum93').textContent(),String(sum));
    assert.equal(await lab.locator('#bitOut93').textContent(),String(flag));
    const names=lang==='vi'?['Bình thường','Bất thường']:['Usual','Unusual'];
    assert.equal(await lab.locator('#decision93').innerText(),flag+' → '+names[flag]);
  };
  await check(1,0);
  await sample('B');
  await check(5,1);
  const bias=lab.locator('#param93-3');
  for(let i=0;i<3;i++)await bias.press('ArrowLeft');
  await check(5,0);
  await lab.locator('#reset93').click();
  await sample('C');
  await check(3,1);
  await sample('D');
  await check(2,0);
  await lab.locator('#param93-0').press('ArrowRight');
  await check(3,1);
  await sample('A');
  await check(2,0);
  await lab.locator('#reset93').click();
  await lab.locator('#count93').press('ArrowLeft');
  await check(0,0);
  const clock=lab.locator('#time93');
  await clock.press('Home');
  await check(1,0);
  for(const [minute,expected] of [[299,1],[300,0]]){
    await clock.evaluate((el,t)=>{el.value=t;el.dispatchEvent(new Event('input',{bubbles:true}))},minute);
    await check(expected,0);
  }
  await lab.locator('#kind93').selectOption('1');
  await check(3,1);
  await lab.locator('#reset93').click();
  await check(1,0);
  assert(await lab.evaluate(el=>el.scrollWidth<=el.clientWidth));
  const menu=page.locator('#map .map-module[open]');
  assert.equal(await menu.locator('.map-count').textContent(),'8');
  assert.deepEqual(await menu.locator('.map-number').allTextContents(),Array.from({length:8},(_,i)=>'9.'+(i+1)));
}
