import assert from 'node:assert/strict';
export async function checkThresholdLab(page){
 const lab=page.locator('#threshold92'), slider=lab.locator('#cut92');
 const stats=()=>lab.locator('.stats92').innerText();
 assert.equal(await slider.inputValue(),'20');
 assert.match(await stats(),/4\/6/);
 assert.equal(await lab.locator('#train92 .wrong92').count(),2);
 await slider.press('Home');
 for(let i=0;i<8;i++)await slider.press('ArrowRight');
 assert.match(await stats(),/6\/6/);
 await slider.press('ArrowLeft');
 assert.match(await stats(),/5\/6/);
 await lab.locator('#fit92').click();
 assert.equal(await slider.inputValue(),'10');
 assert.match(await lab.locator('output').innerText(),/8, 9, 10, 11/);
 await lab.locator('#test92').click();
 assert.match(await lab.locator('#held92 p').innerText(),/3\/4/);
 assert.equal(await lab.locator('#held92 .wrong92 th').innerText(),'9');
 assert(await lab.evaluate(el=>el.scrollWidth<=el.clientWidth));
 await lab.locator('#reset92').click();
 assert.equal(await slider.inputValue(),'20');
 assert.equal(await lab.locator('#held92').isVisible(),false);
}
