import assert from 'node:assert/strict'
export async function checkClaims(page,lang){
 const menu=page.locator('#map .map-module[open]')
 assert.equal(await menu.locator('a .map-number').count(),8)
 assert.equal(await menu.locator('.map-status').count(),0)
 const get=s=>page.locator('#s98 '+s)
 const buttons=get('#class98 button')
 assert.equal(await get('#why98').textContent(),'')
 for(const [i,a] of [0,0,1,0,2,2,2].entries()){
   await get('#pick98').selectOption(String(i))
   assert.equal(await get('.source98').count(),i>=5?2:1)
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
 assert.match(await get('#score98').textContent(),/7\/7.*7$/)
 await get('#next98').click()
 assert.equal(await get('#pick98').inputValue(),'0')
 for(const [key,id] of [['End','wrong98'],['Home','right98']]){
   await get('#chance98').press(key)
   for(const n of [1,10,100]){
     await get('[data-n="'+n+'"]').click()
     assert((await get('#'+id).textContent()).endsWith(n+'/'+n))
   }
 }
 await get('#reset98').click()
 await get('#top98').click()
 assert.match(await get('#last98').textContent(),/Gallery/)
 for(const [t,p] of [['0.5',70.2],['1',55],['2',41.9]]){
   await get('[data-temp="'+t+'"]').click()
   const vals=(await get('#chart98 b').allTextContents()).map(s=>parseFloat(s.replace(',','.')))
   assert.equal(vals[0],p)
   assert(Math.abs(vals.reduce((a,b)=>a+b)-100)<0.21)
 }
 await get('#heat98').press('Home')
 assert.match(await get('#t98').textContent(),lang==='vi'?/0,1/:/0\.1/)
 for(const el of await get('.lab98').all())assert(await el.evaluate(x=>x.scrollWidth<=x.clientWidth+1))
}
