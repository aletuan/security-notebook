import assert from 'node:assert/strict'
export async function checkContext(page,lang){
 const root=page.locator('#context97'), get=s=>root.locator(s)
 const inputs=get('input')
 for(const i of [1,2,3,0]) await inputs.nth(i).check()
 assert.match(await get('#reply97').textContent(),/9/)
 assert.match(await get('#proof97').textContent(),/01:47.*02:00/)
 await get('#log97').click()
 await get('#msg97').click()
 assert.equal(await get('.out97').count(),1)
 assert.doesNotMatch(await get('#result97').textContent(),/9/)
 for(const n of ['64','128','32']){
   await get('select').selectOption(n)
   assert.equal((await get('#result97').textContent()).includes('9'),n!=='32')
 }
 await get('#short97').click()
 assert.match(await get('#result97').textContent(),/9/)
 await get('#undo97').click()
 assert.equal(await get('#history97 div').count(),0)
 await get('#reset97').click()
 assert.match(await get('#history97').textContent(),/01:47/)
 assert.equal(await get('#msg97').textContent(),lang==='vi'?'Thêm tin nhắn':'Add message')
 assert(await root.evaluate(el=>el.scrollWidth<=el.clientWidth))
}
