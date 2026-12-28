import re,base64,json,pathlib
P=pathlib.Path
pages={}
def asset(p):return (P('dist')/p[1:]).read_bytes()
for path in P('dist').glob('*/*/index.html'):
 s=path.read_text()
 s=re.sub(r'<link rel="stylesheet" href="(.*?)">',lambda m:'<style>'+asset(m[1]).decode()+'</style>',s)
 s=re.sub(r'src="(/art/.*?)"',lambda m:'src="data:image/svg+xml;base64,'+base64.b64encode(asset(m[1])).decode()+'"',s)
 s=re.sub(r'<script type="module" src="(.*?)"></script>',lambda m:'<script>'+asset(m[1]).decode()+'</script>',s)
 s=re.sub('href="(/(?:vi|en)/[^"]+)"',r'target="_parent" href="parent-placeholder#\1"',s)
 s=s.replace('</body>',"""<style>@media(max-width:850px){aside#map.open{display:block;position:fixed;z-index:6;top:0;right:0;width:min(92vw,400px);height:100dvh;overflow:auto;box-shadow:0 0 0 100vw #10373988}}</style><script>
 document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(!a)return;
 e.preventDefault();const map=document.getElementById('map'),open=a.hash==='#map'&&matchMedia('(max-width:850px)').matches;
 map.classList.toggle('open',open);
 if(open)map.querySelector('a').focus();else if(a.closest('aside'))document.querySelector('header .burger').focus();else document.querySelector(a.hash)?.scrollIntoView();
 });
 </script></body>""")
 pages['/'+str(path.parent.relative_to('dist'))+'/']=s
assert len(pages)==12
P('Module-8-V5-preview.html').write_text('''<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Module 8 · Security Notebook V5</title><style>body{margin:0}iframe{border:0;width:100%;height:100dvh;display:block}</style><iframe title="Module 8"></iframe><script>
const pages='''+json.dumps(pages,ensure_ascii=False).replace('</script>',r'<\/script>')+''';
function openPage(){let lang='vi';try{lang=localStorage.getItem('notebook.language')||lang}catch{}const route=location.hash.slice(1);document.querySelector('iframe').srcdoc=(pages[route]||pages['/'+lang+'/overview8/']||pages['/vi/overview8/']).replaceAll('parent-placeholder',location.href.split('#')[0])}
window.onhashchange=openPage;openPage()
</script></html>''')
