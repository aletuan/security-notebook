// Run from v5 with Node 24 after the static build. Optional argument is the previous dist directory.
import {parse} from 'parse5';
import {readFileSync,globSync} from 'node:fs';
import assert from 'node:assert/strict';
import {technicalEdits} from './technical-text.mjs';

const sample='<article><p>HTTPS https://harvard.edu:443. school.example, port 53 và cổng 443. 192.0.2.10 2001:db8::2 999.0.2.1</p><p>Command Prompt, nhấn Command + Space, press Return. Enter this command.</p><code>nslookup harvard.edu</code><pre><code>harvard.edu DNS</code></pre><footer>DNS</footer></article>';
let rendered=sample;
for(const {start,end,output} of technicalEdits(parse(sample,{sourceCodeLocationInfo:true}),sample).reverse())
  rendered=rendered.slice(0,start)+output+rendered.slice(end);
assert.match(rendered,/tech-url">https:\/\/harvard.edu:443<\/span>\./);
assert.match(rendered,/tech-domain">school.example<\/span>,/);
assert.match(rendered,/tech-ipv6">2001:db8::2<\/span> 999.0.2.1/);
assert.equal(rendered.match(/tech-port/g).length,2);
assert.equal(rendered.match(/<kbd>/g).length,3);
assert.ok(rendered.includes('Command Prompt') && rendered.includes('Enter this command.'));
assert.ok(rendered.includes('<pre><code>harvard.edu DNS</code></pre><footer>DNS</footer>'));
assert.ok(rendered.includes('tech-command-line'));
const pages=globSync('dist/*/*/index.html').filter(path=>!isRedirect(path));
assert.equal(pages.length,130);
for(const path of pages){
 const html=readFileSync(path,'utf8');
 const article=html.match(/<article>.*?<\/article>/s)[0];
 assert.doesNotMatch(article,/<pre\b(?:(?!<\/pre>)[\s\S])*?(?:class="tech-|<kbd>)/);
 if(path.includes('/s22/')){
   for(const kind of ['domain','ip','protocol'])assert.ok(article.includes('tech-'+kind));
   assert.equal(article.split('nslookup harvard.edu').length,3,path);
 }
 if(path.includes('/guide/')){
   assert.ok(article.includes('<kbd>Command</kbd> + <kbd>Space</kbd>'));
 }
 if(process.argv[2]){
   const old=readFileSync(path.replace(/^dist/,process.argv[2]),'utf8').match(/<article>.*?<\/article>/s)[0];
   const clean=article.replace(/<span class="tech-[a-z-]+">([^<]+)<\/span>|<kbd>([^<]+)<\/kbd>/g,'$1$2');
   assert.equal(clean===old.replace(/<\/?kbd>/g,''),true,'Article changed: '+path);
 }
}
console.log('Technical formatting checked on',pages.length,'pages',process.argv[2]?'including original article parity':'');

function isRedirect(path){
  return /\/s9[457]\/index.html$/.test(path)&&readFileSync(path,'utf8').includes('http-equiv="refresh"');
}
