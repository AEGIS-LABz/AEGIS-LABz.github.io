from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
import json
ROOT=Path(__file__).resolve().parents[1]
pages=[ROOT/'index.html',ROOT/'404.html',ROOT/'project-sheet.html',ROOT/'colophon/index.html',*sorted((ROOT/'projects').glob('*/index.html'))]
class Page(HTMLParser):
    def __init__(self):
        super().__init__();self.ids=[];self.links=[];self.h1=0;self.main=0;self.lang=False;self.title=False;self.alt_missing=[]
    def handle_starttag(self,tag,attrs):
        data=dict(attrs)
        if tag=='html':self.lang=data.get('lang')=='en'
        if tag=='h1':self.h1+=1
        if tag=='main':self.main+=1
        if tag=='title':self.title=True
        if 'id' in data:self.ids.append(data['id'])
        if tag=='a' and data.get('href'):self.links.append(data['href'])
        if tag in ('script','img') and data.get('src'):self.links.append(data['src'])
        if tag=='link' and data.get('href') and data.get('rel') in ('stylesheet','icon','preload'):self.links.append(data['href'])
        if tag=='img' and 'alt' not in data:self.alt_missing.append(data)
parsed={}
for file in pages:
    p=Page();p.feed(file.read_text(encoding='utf-8'));parsed[file.resolve()]=p
    assert p.lang and p.title and p.h1==1 and p.main==1,f'Page structure: {file}'
    assert len(set(p.ids))==len(p.ids),f'Duplicate IDs: {file}'
    assert not p.alt_missing,f'Missing alt attributes: {file}'
for file,p in parsed.items():
    for href in p.links:
        url=urlsplit(href)
        if url.scheme or url.netloc:continue
        path=unquote(url.path)
        dest=(ROOT/path.lstrip('/')) if path.startswith('/') else file.parent/path
        if not path:dest=file
        if dest.is_dir():dest=dest/'index.html'
        assert dest.is_file(),f'Broken local link in {file.name}: {href}'
        if url.fragment and dest.resolve() in parsed:
            assert url.fragment in parsed[dest.resolve()].ids,f'Broken fragment: {href}'
for image in ('social-card.png','favicon.svg','manrope.woff2','dmsans.woff2'):
    assert (ROOT/'assets'/image).is_file(),f'Missing presentation asset: {image}'
projects=json.loads((ROOT/'projects.json').read_text(encoding='utf-8'))
assert [p['repo'] for p in projects]==['semester-desk-offline','terraplan-fieldshift','BeastScraper','sourcepilot']
assert all((ROOT/'projects'/p['slug']/'index.html').is_file() for p in projects)
for file in pages:
    text=file.read_text(encoding='utf-8')
    assert 'playxgaming' not in text.lower(),f'Old username: {file}'
    assert 'ht02-medreport' not in text and 'playx-gaming-cafe' not in text,f'Private project disclosed: {file}'
assert 'Sarvesh Sehra' in (ROOT/'profile/README.md').read_text(encoding='utf-8')
print(f'PASS {len(pages)} pages: local links/assets, fragments, unique IDs, landmarks, metadata, selected projects and public scope.')
