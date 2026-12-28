from pathlib import Path as P
from bs4 import BeautifulSoup as B
from translate import parse,ids,get_segments
import json
def parse_vi(k):
 s=P(f'src/lessons/vi/{k}.mdx').read_text()
 return B(json.JSONDecoder().raw_decode(s.split('<Original html={',1)[1])[0],'html.parser')
def structure(b):
 return [(t.name,{k:v for k,v in t.attrs.items() if k not in ('alt','href')}) for t in b.find_all(True)]
def hrefs(b):
 return [x.get('href','').replace('/vi/','/en/',1) for x in b.select('a[href]')]
for k in ids:
 a=parse(k); b=parse_vi(k)
 assert structure(a)==structure(b),k
 assert hrefs(a)==hrefs(b),k
 assert [str(x) for x in a.select('pre')]==[str(x) for x in b.select('pre')],k
 assert [str(x) for x in a.select('code')]==[str(x) for x in b.select('code')],k
 for l in ['en','vi']:
  dom=B(P(f'dist/{l}/{k}/index.html').read_text(),'html.parser')
  a2=dom.select_one('section .migrated')
  assert a2 is not None,k
  assert structure(a2)==structure(a if l=='en' else b) or structure(a2)[1:]==structure(a if l=='en' else b),k
  for img in a2.select('img'):assert P('dist'+img['src']).exists(),img
  for link in a2.select('a[href^="#"]'):assert dom.find(id=link['href'][1:]),link
 assert 'Nguyên bản tiếng Anh' not in b.get_text(),k
print(f'{len(ids)*2} Module 3–7 routes: matching structure, illustrations, code and terminal blocks; complete translated lesson shape')
