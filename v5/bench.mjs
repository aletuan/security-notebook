import chromium from '@sparticuz/chromium'
import {chromium as pw} from '@playwright/test'
import lighthouse from 'lighthouse'
const browser=await pw.launch({executablePath:await chromium.executablePath(),args:[...chromium.args.filter(x=>x!=='--single-process'),'--remote-debugging-port=9224']})
try{
for(const name of ['en/s81/','vi/s81/','baseline.html']){
const {lhr}=await lighthouse('http://localhost:8086/'+name,{port:9224,onlyCategories:['performance'],logLevel:'error',chromeFlags:['--no-sandbox']})
console.log(name,lhr.categories.performance.score,lhr.audits['largest-contentful-paint'].displayValue,lhr.audits['total-byte-weight'].numericValue)
}
}finally{await browser.close()}
