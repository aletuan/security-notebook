"""Build a self-contained review HTML; images are stored once for both languages."""
import re,base64,json,pathlib,mimetypes
from html.parser import HTMLParser
P=pathlib.Path
pages={}; arts={}
def asset(p):return (P('dist')/p[1:]).read_bytes()
def art(m):
 p=m[1]
 if p not in arts:arts[p]='data:'+mimetypes.guess_type(p)[0]+';base64,'+base64.b64encode(asset(p)).decode()
 return 'src="asset-placeholder:'+p+'"'
for path in sorted(P('dist').glob('*/*/index.html')):
 if path.parent.name in ('s94','s95','s97'):continue
 s=path.read_text()
 def inline_css(m):
  class Link(HTMLParser):
   attrs={}
   def handle_starttag(self,tag,attrs): self.attrs=dict(attrs)
  link=Link();link.feed(m[0]);attrs=link.attrs
  if 'stylesheet' not in attrs.get('rel','').split():return m[0]
  return '<style>'+asset(attrs['href']).decode()+'</style>'
 s=re.sub(r'<link\b[^>]*>',inline_css,s,flags=re.I)
 assert '<style>' in s and '.notebook-header' in s, f'Missing notebook CSS: {path}'
 assert not re.search(r'<link\b[^>]*rel=["\']stylesheet["\']',s,re.I), f'External stylesheet: {path}' 
 s=re.sub(r'src="(/art/[^"]+)"',art,s)
 s=re.sub(r'<script type="module" src="(.*?)"></script>',lambda m:'<script>'+asset(m[1]).decode()+'</script>',s)
 s=re.sub('href="(/(?:vi|en)/[^"]+)"',r'target="_parent" href="parent-placeholder#\1"',s)
 s=s.replace('</body>',"""<style>@media(max-width:850px){aside#map.open{display:block;position:fixed;z-index:6;top:0;right:0;width:min(92vw,400px);height:100dvh;overflow:auto;box-shadow:0 0 0 100vw #10373988}}</style><script>
 document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(!a)return;
 e.preventDefault();const map=document.getElementById('map'),open=a.hash==='#map'&&matchMedia('(max-width:850px)').matches;
 map.classList.toggle('open',open);
 if(open)return;
 if(a.closest('aside'))document.querySelector('header .burger').focus();else document.querySelector(a.hash)?.scrollIntoView();
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.getElementById('map').classList.remove('open');document.querySelector('header .burger').focus()}});
 </script></body>""")
 pages['/'+str(path.parent.relative_to('dist'))+'/']=s
assert len(pages)==122
safe=lambda obj:json.dumps(obj,ensure_ascii=False).replace('</script>',r'<\/script>')
P('Security-Notebook-V6.1.3-preview.html').write_text('''<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Security Notebook V6.1.3</title><style>body{margin:0}iframe{border:0;width:100%;height:100dvh;display:block}</style><iframe title="Security Notebook"></iframe><script>
const pages='''+safe(pages)+''';const arts='''+safe(arts)+''';
function openPage(){let lang='vi';try{lang=localStorage.getItem('notebook.language')||lang}catch{}const [route,anchor]=location.hash.slice(1).split('#'),frame=document.querySelector('iframe');const alias=route.replace(/\\/s9[45]\\/$/,'/s93/').replace(/\\/s97\\/$/,'/s96/');let page=pages[alias]||pages['/'+lang+'/intro/']||pages['/vi/intro/'];page=page.replace(/asset-placeholder:(\\/art\\/[^"]+)/g,(_,p)=>arts[p]).replaceAll('parent-placeholder',location.href.split('#')[0]);frame.onload=()=>{if(anchor){let el=frame.contentDocument.getElementById(anchor);if(el){
  for(let parent=el.parentElement;parent;parent=parent.parentElement){
   if(parent.tagName==='DETAILS') parent.open=true;
  }
  el.scrollIntoView();
 }}};frame.srcdoc=page}
window.onhashchange=openPage;openPage()
</script></html>''')
