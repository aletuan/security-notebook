import chromium from '@sparticuz/chromium'
import {chromium as pw} from '@playwright/test'
import fs from 'node:fs'
const b=await pw.launch({executablePath:await chromium.executablePath(),args:chromium.args.filter(x=>x!=='--single-process')})
const p=await b.newPage()
try{
 let results=[]
 const files=fs.readdirSync('public/art').filter(f=>f.endsWith('.svg'))
 for(const f of files){
  const html=fs.readFileSync('public/art/'+f,'utf8')
  await p.setContent('<html><body>'+html+'</body></html>')
  const r=await p.locator('svg').first().evaluate(s=>{
   const [x,y,w,h]=s.getAttribute('viewBox').split(/\s+/).map(Number)
   s.removeAttribute('style');s.setAttribute('width',w);s.setAttribute('height',h)
   const rect=s.querySelector(':scope > rect')
   const background=rect&& +rect.getAttribute('width')===w && +rect.getAttribute('height')===h
   // Union direct visible groups/elements, ignoring canvas background.
   let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity
   for(const el of s.children){
    if(!el.getBBox|| (background&&el===rect)||['defs','title','desc','style','metadata'].includes(el.localName))continue
    let z=el.getBBox(),m=s.getScreenCTM().inverse().multiply(el.getScreenCTM())
    for(let q of [[z.x,z.y],[z.x+z.width,z.y],[z.x,z.y+z.height],[z.x+z.width,z.y+z.height]]){
      let v=new DOMPoint(...q).matrixTransform(m)
      minX=Math.min(minX,v.x);maxX=Math.max(maxX,v.x);minY=Math.min(minY,v.y);maxY=Math.max(maxY,v.y)
    }
   }
   return {vb:[x,y,w,h],background,minX,minY,maxX,maxY,top:minY-y,bottom:y+h-maxY,left:minX-x,right:x+w-maxX}
  })
  results.push({file:f,...r})
 }
 fs.writeFileSync('svg-audit.json',JSON.stringify(results,null,2))
 for(const r of results)console.log(r.file, 'canvas',r.vb.join(' '),'background',r.background, 'padding T/R/B/L', [r.top,r.right,r.bottom,r.left].map(n=>n.toFixed(1)).join(' / '))
}finally{await b.close()}
