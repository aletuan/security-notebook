from bs4 import BeautifulSoup as B
from pathlib import Path as P
import re,base64,json
from collections import Counter
ids=['overview5','overview6','overview7']+[f's{m}{n}' for m,N in [(5,4),(6,4),(7,5)] for n in range(1,N+1)]
src=P('../Security-Notebook-v4.71.html').read_text()
doc=B(src,'html.parser')
# Use the original SVG source (preserves SVG case-sensitive syntax, geometry, and all English labels).
svgraws=re.findall(r'<svg\b[^>]*>.*?</svg\s*>',src,re.S|re.I)
svgmap={}
for raw in svgraws:
 el=B(raw,'html.parser').svg
 label=el.get('aria-label')
 if label:svgmap[label]=raw
routes={'intro','guide',*[f'overview{m}' for m in range(1,9)],*[f's{m}{n}' for m,N in [(1,6),(2,8),(3,5),(4,5),(5,4),(6,4),(7,5),(8,5)] for n in range(1,N+1)]}
for k in ids:
 s=doc.find('section',id=k);assert s
 for x in s.find_all('footer',recursive=False):x.decompose()
 for i,x in enumerate(list(s.select('svg'))):
  label=x.get('aria-label','Diagram')
  raw=svgmap[label]
  # Standalone images already get margins from the notebook wrapper. Remove the old inline root margins.
  raw=re.sub(r'\sstyle="display:block;width:100%;max-width:490px;margin:24px auto;?"','',raw,count=1)
  if 'xmlns=' not in raw.split('>',1)[0]:raw=raw.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"',1)
  if k.startswith('overview'):
   raw=raw.replace('viewBox="0 0 460 185"','viewBox="0 0 460 195"',1).replace('height="185"','height="195"',1)
  name=f'{k}-svg{i}.svg';P('public/art',name).write_text(raw)
  img=doc.new_tag('img',src='/art/'+name,alt=label,loading='lazy')
  x.replace_with(img)
 for i,x in enumerate(list(s.select('img[src^="data:"]'))):
  prefix,data=x['src'].split(',',1);ext={'image/webp':'webp','image/png':'png','image/jpeg':'jpg','image/svg+xml':'svg'}[prefix.split(';')[0][5:]]
  name=f'{k}-img{i}.{ext}';P('public/art',name).write_bytes(base64.b64decode(data));x['src']='/art/'+name;x['loading']='lazy'
 for a in s.select('a[href^="#"]'):
  target=a['href'][1:]
  if target in routes:a['href']='/en/'+target+'/'
  else:assert s.find(id=target),(k,target)
 html=s.decode_contents()
 P(f'src/lessons/en/{k}.mdx').write_text("import Original from '../../components/Original.astro'\n\n<Original html={"+json.dumps(html,ensure_ascii=False)+"} />\n")
 print(k,len(html),len(s.select('pre')),len(s.select('img')))
