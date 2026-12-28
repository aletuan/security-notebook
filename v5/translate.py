from bs4 import BeautifulSoup as B, NavigableString, Tag
from pathlib import Path as P
import json,re,sys
ids=['overview3','overview4']+[f's{m}{n}' for m in [3,4] for n in range(1,6)]+['overview5','overview6','overview7']+[f's{m}{n}' for m,N in [(5,4),(6,4),(7,5)] for n in range(1,N+1)]
def parse(k):
 s=P(f'src/lessons/en/{k}.mdx').read_text()
 h=json.JSONDecoder().raw_decode(s.split('<Original html={',1)[1])[0]
 return B(h,'html.parser')
def get_segments(b):
 tags=['small','h2','h3','h4','p','summary','figcaption','li','th','td','blockquote']
 out=[]
 for el in b.find_all(tags+['div','img']):
  if el.find_parent('pre'):continue
  if el.name=='img':
   if el.get('alt'):out.append((el,'alt',el['alt'],[]))
   continue
  if el.name=='div' and (el.find(tags+['div','pre','img']) or el.get_text(strip=True)=='●●●Terminal'):continue
  # exclude terminal title with icon spans
  if el.name=='div' and 'Terminal' in el.get_text() and '●' in el.get_text():continue
  if el.find(tags):raise Exception(str(el)[:300])
  if el.find_parent(tags):continue
  parts=[]
  def tokenize(node):
   if isinstance(node,NavigableString):return str(node)
   if node.name in ['code','br','img','kbd']: 
    parts.append(str(node));return f'§{len(parts)-1}§'
   if node.name=='strong' and not node.attrs:return '<b>'+''.join(tokenize(c) for c in node.children)+'</b>'
   opening=str(node).split('>',1)[0]+'>'
   parts.append(opening);op=f'§{len(parts)-1}§'
   content=''.join(tokenize(c) for c in node.children)
   parts.append('</'+node.name+'>');return op+content+f'§{len(parts)-1}§'
  src=''.join(tokenize(c) for c in el.children).strip()
  src=re.sub(r'\s+',' ',src)
  if src:out.append((el,'inner',src,parts))
 return out
if __name__=='__main__':
 mode=sys.argv[1]
 for k in (sys.argv[2:] or ids):
  b=parse(k); segs=get_segments(b)
  if mode=='extract':
   P('translation').mkdir(exist_ok=True)
   P(f'translation/{k}.en.txt').write_text('\n'.join(f'{i}|{s}' for i,(_,_,s,_) in enumerate(segs))+'\n')
   print(k,len(segs))
  elif mode=='apply':
   lines=P(f'translation/{k}.vi.txt').read_text().strip().splitlines()
   translated={int(l.split('|',1)[0]):l.split('|',1)[1] for l in lines if l.strip()}
   assert set(translated)==set(range(len(segs))),(k,set(range(len(segs)))-set(translated))
   for i,(el,typ,s,parts) in enumerate(segs):
    t=translated[i]
    assert sorted(re.findall(r'§\d+§',s))==sorted(re.findall(r'§\d+§',t)),(k,i,s,t)
    assert s.count('<b>')==t.count('<b>')==t.count('</b>'),(k,i,s,t)
    if typ=='alt':el['alt']=t;continue
    t=t.replace('<b>','<strong>').replace('</b>','</strong>')
    t=re.sub(r'§(\d+)§',lambda m:parts[int(m[1])],t)
    el.clear()
    frag=B(t,'html.parser')
    for c in list(frag.contents):el.append(c)
   for a in b.select('a[href^="/en/"]'):a['href']=a['href'].replace('/en/','/vi/',1)
   h=str(b)
   P(f'src/lessons/vi/{k}.mdx').write_text("import Original from '../../components/Original.astro'\n\n<Original html={"+json.dumps(h,ensure_ascii=False)+"} />\n")
