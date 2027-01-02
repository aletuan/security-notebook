"""Audit the deployable output without external requests."""
import sys, pathlib, json
from html.parser import HTMLParser
from urllib.parse import urlsplit, urljoin, unquote
from collections import Counter
dist = pathlib.Path(sys.argv[1] if len(sys.argv)>1 else 'dist-pages')
base = (sys.argv[2] if len(sys.argv)>2 else '/security-notebook').rstrip('/')
origin = 'https://aletuan.github.io'
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.refs=[]; self.ids=set(); self.desc=[]; self.lang=None
    def handle_starttag(self, tag, a):
        attrs=dict(a)
        if tag=='html': self.lang=attrs.get('lang')
        if attrs.get('id'):self.ids.add(attrs['id'])
        if tag=='meta' and attrs.get('name')=='description':self.desc.append(attrs.get('content'))
        for k,v in a:
            if k in ('src','href','poster','action') and v and not v.startswith(('javascript:','mailto:','data:','tel:')):
                self.refs.append((tag,k,v))
            if k=='srcset' and v:raise ValueError('Add srcset auditing before using responsive image candidates')
pages={}
for p in sorted(dist.rglob('index.html')):
    route=base+'/'+p.relative_to(dist).as_posix().removesuffix('index.html')
    h=Page();h.feed(p.read_text());pages[route]=h
errors=[];fragment_warnings=[];counts=Counter()
for route,h in pages.items():
    if len(h.desc)!=1 or not h.desc[0]:errors.append((route,'missing meta description'))
    for tag,k,v in h.refs:
        u=urlsplit(urljoin(origin+route,v))
        if u.netloc!=urlsplit(origin).netloc or u.scheme not in ('http','https'):continue
        counts[k]+=1
        if not u.path.startswith(base+'/'):
            errors.append((route,v,'escapes base'));continue
        path=dist/unquote(u.path[len(base):]).lstrip('/')
        if path.is_dir():path=path/'index.html'
        if not path.is_file():errors.append((route,v,'missing file'));continue
        target=pages.get(u.path)
        if target and u.fragment and unquote(u.fragment) not in target.ids:
            fragment_warnings.append((route,v))
result={'base':base or '/', 'pages':len(pages),'local_reference_occurrences':dict(counts),'errors':errors,'unmatched_fragments':fragment_warnings}
print(json.dumps(result,ensure_ascii=False,indent=2))
assert len(pages)==135
assert not errors
# Existing deep links and anchors must resolve, too.
assert not fragment_warnings
