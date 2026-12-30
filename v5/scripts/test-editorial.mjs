// Run after npm run build. Optional first argument points to the previous static build.
import assert from 'node:assert/strict';
import {readFileSync, globSync} from 'node:fs';
import {parse} from 'parse5';

const find = (root,tag) => {
  const result=[];
  function visit(n) {
    if(n.tagName===tag) result.push(n);
    for (const child of n.childNodes??[]) visit(child);
  }
  visit(root);
  return result;
};
const text = n => n.value ?? (n.childNodes??[]).map(text).join('');
const href = n => n.attrs.find(a=>a.name==='href')?.value;
const article = html => find(parse(html),'article')[0];
const assets = html => html.match(/<pre\b[^>]*>[\s\S]*?<\/pre>|<img\b[^>]*>/g)??[];
let total=0;
for(const lang of ['vi','en']){
  const routes=globSync('dist/'+lang+'/*/index.html');
  const visited=new Set();
  let id='intro',previous,modules=0;
  while(id){
    assert(!visited.has(id),'Navigation cycle at '+id);
    visited.add(id);
    const path=lang+'/'+id+'/index.html';
    const html=readFileSync('dist/'+path,'utf8');
    const content=article(html);
    for(const tag of ['summary','h2','h3','h4','h5','h6'])
      for(const el of find(content,tag)) assert(!text(el).includes('·'),path+' '+text(el));
    const summaries=find(content,'summary').map(text);
    assert.equal(new Set(summaries).size,summaries.length,'Repeated label in '+path);
    for(const disclosure of find(content,'details')){
      const [summary,lead]=disclosure.childNodes.filter(n=>n.tagName);
      if(summary?.tagName!=='summary'||!lead) continue;
      const label=path+' '+text(summary);
      if(lead.tagName==='p'){
        for(const tag of ['strong','b'])
          for(const emphasis of find(lead,tag))
            assert.notEqual(text(emphasis).trim(),text(lead).trim(),'Fully bold introduction in '+label);
      }
      if(/^h[2-6]$/.test(lead.tagName))
        assert(/^\d+\./.test(text(lead).trim()),'Heading directly after summary in '+label);
    }
    for(const caption of find(content,'figcaption')){
      const figure=caption.parentNode;
      assert.equal(figure.tagName,'figure',path);
      const elements=figure.childNodes.filter(n=>n.tagName);
      const step=caption.attrs.some(a=>a.name==='class'&&a.value.split(/\s+/).includes('lab-step'));
      assert.equal(caption===elements[step?0:elements.length-1],true,'Caption position in '+path);
      if(step) assert(find(figure,'pre').length,'Lab step without commands in '+path);
      assert(!text(caption).includes(' · '),'Repeated caption label in '+path);
    }
    total+=summaries.length;
    assert(!/^(?:Tiếp|Next) · /m.test(find(content,'p').map(text).join('\n')),path);
    const footer=find(content,'footer');
    assert.equal(footer.length,1);
    const links=find(footer[0],'a').map(href);
    assert.equal(links.filter(l=>l==='#map').length,1);
    assert.equal(links.filter(l=>l==='#start').length,1);
    if(previous)assert.equal(links[1],previous,path);
    if(process.argv[2]){
      const old=readFileSync(process.argv[2]+'/'+path,'utf8');
      assert.deepEqual(assets(html),assets(old),path);
      assert.equal(summaries.length,find(article(old),'summary').length,path);
    }
    previous='/'+lang+'/'+id+'/';
    if(links[0]==='#map'){assert.equal(id,'s85');break}
    assert(links[0].startsWith('/'+lang+'/'),path);
    id=links[0].split('/')[2];
    if(id.startsWith('overview'))assert.equal(id,'overview'+(++modules));
  }
  assert.equal(modules,8);
  assert.equal(visited.size,routes.length);
  console.log(lang,visited.size,'pages in reading order');
}
console.log(total,'expandable headings checked');
