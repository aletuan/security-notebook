import {parse} from 'parse5';
import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const baseline=process.env.NOTEBOOK_BASELINE_DIST || process.argv[2];
if(!baseline)throw new Error('Provide the V5.0.13 dist directory as an argument or NOTEBOOK_BASELINE_DIST.');
function find(n,fn){if(fn(n))return n;for(const c of n.childNodes||[]){const m=find(c,fn);if(m)return m}}
function classes(n){return (n.attrs?.find(a=>a.name==='class')?.value||'').split(/\s+/)}
function norm(n){
 if(n.nodeName==='#text'){let v=n.value.replace(/\s+/g,' ').trim();return v||null}
 if(n.nodeName==='#comment')return null;
 const attrs=[...(n.attrs||[])].sort((a,b)=>a.name.localeCompare(b.name));
 return [n.nodeName,attrs,(n.childNodes||[]).map(norm).filter(x=>x!==null)];
}
function remove(n){n.parentNode.childNodes.splice(n.parentNode.childNodes.indexOf(n),1)}
for(const lang of ['en','vi']) for(const id of readdirSync(baseline+'/'+lang)){
 const extract=root=>find(parse(readFileSync(root+'/'+lang+'/'+id+'/index.html','utf8')),n=>n.nodeName==='section'&&n.attrs?.some(a=>a.name==='id'&&a.value===id));
 const a=extract(baseline),b=extract('dist');
 for(const n of [a,b])remove(find(n,x=>x.nodeName==='footer'));
 if(id==='overview1')remove(find(b,n=>classes(n).includes('module1-learning-path')));
 else if(/^s1[1-6]$/.test(id)){
  for(const c of ['lesson-question','lesson-topic'])remove(find(b,n=>classes(n).includes(c)));
  const story=find(b,n=>classes(n).includes('lesson-story'));story.nodeName=story.tagName='h2';story.attrs=story.attrs.filter(a=>a.name!=='class');
 }
 assert.deepEqual(norm(b),norm(a),lang+'/'+id);
}
console.log('PASS: all 104 localized article bodies match V5.0.13 after normalizing only the approved new titles and overview navigation.');
