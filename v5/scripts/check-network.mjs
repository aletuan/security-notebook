import assert from 'node:assert/strict';
export async function checkNetwork(page,lang){
  const lab=page.locator('#network94');
  const sample=id=>lab.locator('[data-sample="'+id+'"]').click();
  const check=async(a,b,c)=>{
    assert.deepEqual(await lab.locator('.unit strong').allTextContents(),[a,b,c].map(String));
    const labels=lang==='vi'?['Bình thường','Bất thường']:['Usual','Unusual'];
    assert.equal(await lab.locator('#old94').textContent(),(lang==='vi'?'Một nơ-ron (9.3, trọng số ban đầu)':'One neuron (9.3, original weights)')+'\n'+a+' → '+labels[a]);
    assert.equal(await lab.locator('#decision94').textContent(),(lang==='vi'?'Mạng nơ-ron (9.4)':'Network (9.4)')+'\n'+c+' → '+labels[c]);
    assert(await lab.evaluate(el=>el.scrollWidth<=el.clientWidth));
  };
  await check(0,1,1);
  const step=lab.locator('#step94');
  const calc=lab.locator('#calc94');
  for(let stage=1;stage<=4;stage++){
    await step.click();
    assert.ok((await lab.locator('#stage94').textContent()).startsWith(stage+'/4'));
    if(stage<4)assert.equal(await lab.locator('#decision94').textContent(),'');
    assert.deepEqual(await lab.locator('.unit strong').allTextContents(),
      stage===1?['?','?','?']:['0','1',stage===4?'1':'?']);
    assert.ok((await calc.textContent()).includes(['','1 · 1 · 0','2 < 3','N2 → N3    1 × 1 = 1','1 ≥ 1'][stage]));
    assert(await lab.evaluate(el=>el.scrollWidth<=el.clientWidth));
  }
  await check(0,1,1);
  await step.click();
  await lab.locator('#live94').click();
  await check(0,1,1);
  await step.click();
  await lab.locator('#kind94').selectOption('1');
  await check(1,1,1);
  assert.match(await calc.textContent(),/2 ≥ 1/);
  await lab.locator('#reset94').click();
  await check(0,1,1);
  for(const [id,a,b] of [['A',0,0],['B',1,1],['C',1,0],['D',0,1]]){
    await sample(id);
    await check(a,b,a||b);
  }
  const clock=lab.locator('#time94');
  for(const [minute,b] of [[540,0],[299,1],[300,0]]){
    await clock.evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))},minute);
    await check(0,b,b);
  }
  await sample('D');
  await lab.locator('.unit').nth(1).press('Enter');
  assert.match(await lab.locator('#calc94').innerText(),/^N2 .*\n.* = 2\n2 ≥ 2 → .*1$/);
  await lab.locator('.param94 input').last().press('ArrowLeft');
  await check(0,1,0);
  for(let i=0;i<3;i++)await step.click();
  assert.ok((await calc.textContent()).includes('1 × 0 = 0'));
  await step.click();
  await check(0,1,0);
  await sample('C');
  await lab.locator('.param94 input').first().press('ArrowLeft');
  await check(1,0,0);
  await lab.locator('#reset94').click();
  await check(0,1,1);
  await lab.locator('#count94').press('Home');
  assert.equal(await lab.locator('#count94').inputValue(),'1');
  await check(0,0,0);
  await lab.locator('#kind94').selectOption('1');
  await check(1,0,1);
  await lab.locator('#reset94').click();
}
