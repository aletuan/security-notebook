from pathlib import Path as P
from bs4 import BeautifulSoup as B, NavigableString
from translate import parse, get_segments
import re,json,base64
ids=['overview5','overview6','overview7']+[f's{m}{n}' for m,N in [(5,4),(6,4),(7,5)] for n in range(1,N+1)]
doc=B(P('../Security-Notebook-v4.71.html').read_text(),'html.parser')
normalize=lambda t:re.sub(r'\s+','',t)
for k in ids:
 a=doc.find('section',id=k)
 for f in a.find_all('footer',recursive=False): f.decompose()
 svg=list(a.select('svg')); ras=list(a.select('img[src^="data:"]'))
 b=parse(k)
 for x in svg:x.decompose()
 assert normalize(a.get_text())==normalize(b.get_text()),k
 assert [str(x) for x in a.select('pre, code')]==[str(x) for x in b.select('pre, code')],k
 for i,x in enumerate(ras):
  files=list(P('public/art').glob(f'{k}-img{i}.*'))
  assert len(files)==1 and files[0].read_bytes()==base64.b64decode(x['src'].split(',',1)[1]),k
 segs=get_segments(b);covered={id(el) for el,typ,*_ in segs if typ=='inner'}
 missing=[]
 for t in b.find_all(string=True):
  if not t.strip() or t.find_parent('pre') or any(id(p) in covered for p in t.parents):continue
  if t.strip() in ('●','Terminal','·'):continue
  missing.append(t.strip())
 print(k,'segments',len(segs),'pre',len(a.select('pre')),'svg',len(svg),'raster',len(ras),'untranslated',missing[:12])
print('Original English prose, terminal/code and raster bytes match V4.71.')
