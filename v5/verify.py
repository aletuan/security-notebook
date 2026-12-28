from bs4 import BeautifulSoup as B
from pathlib import Path as P
import re,sys
s=B(P(sys.argv[1]).read_text(),'html.parser')
for k in ['overview3','overview4']+[f's{m}{i}' for m in [3,4] for i in range(1,6)]:
 a=s.find('section',id=k);a.footer.decompose()
 for l in ['vi','en']:
  b=B(P(f'dist/{l}/{k}/index.html').read_text(),'html.parser').select_one('section .migrated')
  norm=lambda x:''.join(x.text.split())
  assert norm(b).endswith(norm(a)),k
  assert len(a.select('details'))==len(b.select('details'))
  for img in b.select('img'):assert P('dist'+img['src']).exists()
  for link in b.select('a[href^="#"]'):assert b.find(id=link['href'][1:]),link
print('24 pages OK')
