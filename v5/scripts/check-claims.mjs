import assert from 'node:assert/strict'
export async function checkClaims(page,lang){
 const menu=page.locator('#map .map-module[open]')
 assert.equal(await menu.locator('a .map-number').count(),5)
 assert.equal(await menu.locator('.map-status').count(),0)
 const get=s=>page.locator('#s98 '+s)
 const buttons=get('#class98 button')
 assert.equal(await get('#why98').textContent(),'')
 for(const [i,a] of [0,1,2].entries()){
   await get('#pick98').selectOption(String(i))
   assert.equal(await get('#claim98').innerText(),await get('#pick98 option:checked').getAttribute('data-claim'))
   assert.equal(await get('.source98').count(),1)
   assert.match(await get('.source98').innerText(),i===2?/02:00/:/01:47/)
   if(!i){
     await buttons.nth(1).click()
     await get('#verify98').click()
     assert.match(await get('#why98').textContent(),/Review|Cần xem/)
   }
   await buttons.nth(a).click()
   assert.equal(await get('#why98').textContent(),'')
   await get('#verify98').click()
   assert.match(await get('#why98').textContent(),/Correct|Đúng/)
 }
 assert.match(await get('#score98').textContent(),/3\/3.*3$/)
 await get('#next98').click()
 assert.equal(await get('#pick98').inputValue(),'0')
 assert.equal(await get('#pick98 option').count(),3)
 assert.equal(await get('details details, #temp98, input[type=range]').count(),0)
 const engineer=page.locator('#s98 > details').nth(2)
 assert.match(await engineer.textContent(),/Temperature/)
 assert.match(await engineer.textContent(),lang==='vi'?/không đảm bảo/:/does not guarantee/)
 for(const el of await get('.lab98').all())assert(await el.evaluate(x=>x.scrollWidth<=x.clientWidth+1))
}
