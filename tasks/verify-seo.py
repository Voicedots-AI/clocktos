"""Read-only SEO checks against an isolated, launch-enabled local production build."""
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
import json
import html
import os
import re
from pathlib import Path
import urllib.request
import urllib.error
import xml.etree.ElementTree as ET

origin=os.environ.get('SEO_TEST_ORIGIN','http://127.0.0.1:3002')
canonical='https://www.clocktos.com'
pages=json.loads(Path('src/content/seo-pages.json').read_text(encoding='utf-8'))
articles=json.loads(Path('src/content/articles.json').read_text(encoding='utf-8'))
redirects=json.loads(Path('src/content/legacy-redirects.json').read_text())

class Document(HTMLParser):
    def __init__(self):
        super().__init__(); self.h1=0; self.meta={}; self.canonical=None; self.links=[]; self.schema=[]; self.script=False; self.text=''
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='h1':self.h1+=1
        if tag=='meta':self.meta[a.get('name',a.get('property',''))]=a.get('content')
        if tag=='link' and a.get('rel')=='canonical':self.canonical=a.get('href')
        if tag=='a' and a.get('href','').startswith('/'):self.links.append(a['href'].split('#')[0].split('?')[0])
        if tag=='script' and a.get('type')=='application/ld+json':self.script=True;self.text=''
    def handle_data(self,data):
        if self.script:self.text+=data
    def handle_endtag(self,tag):
        if tag=='script' and self.script:self.schema.append(json.loads(self.text));self.script=False

targets={p['path'] for p in pages}|{'/insights/'+a['slug'] for a in articles}
def check(page):
    path=page['path'];response=urllib.request.urlopen(origin+path,timeout=45)
    assert response.status==200,path
    body=response.read().decode()
    doc=Document();doc.feed(body)
    visible=html.unescape(re.sub(r'<[^>]*>',' ',re.sub(r'<script\b[^>]*>[\s\S]*?</script>','',body)))
    visible=re.sub(r'\s+',' ',visible)
    for instruction in ['Blueprint source notes','Case study structure','Proof data to request','Guidance for the developer','Publish-safe language:','Not recorded','Optional catalogue interaction','Suggested form fields:','Thank-you copy:','Recommended conversion offer:','High-priority policy content for a rotating website feature','Ensure the website content is framework-neutral','Do not claim live ABC/APAAR transfer','Demo storyboard','Website foundation','ready for its content and components']:
        assert instruction.lower() not in visible.lower(),(path,'Internal instruction exposed:',instruction)
    assert doc.h1==1,(path,'H1 count',doc.h1)
    assert doc.canonical.rstrip('/')==(canonical+path).rstrip('/'),(path,doc.canonical)
    assert doc.meta.get('description'),path
    assert doc.meta.get('og:url','').rstrip('/')==(canonical+path).rstrip('/'),path
    assert ('noindex' in doc.meta.get('robots','')) == page.get('placeholder',False),(path,doc.meta.get('robots'))
    assert doc.schema,path
    assert all(link in targets or not link for link in doc.links),(path,set(doc.links)-targets)
    return path
allpages=[page for page in pages if not page.get('redirectTo')]+[dict(path='/insights/'+a['slug']) for a in articles]
with ThreadPoolExecutor(max_workers=5) as pool: list(pool.map(check,allpages))
print('Verified unique H1, canonical, metadata, JSON-LD and internal page targets on',len(allpages),'pages.')

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args):return None
opener=urllib.request.build_opener(NoRedirect)
def redirect(rule):
    try:opener.open(origin+rule['source'],timeout=30);raise AssertionError(rule['source'])
    except urllib.error.HTTPError as e:
        assert e.code==301,(rule['source'],e.code)
        assert e.headers['Location']==rule['destination'],(rule,e.headers['Location'])
with ThreadPoolExecutor(max_workers=5) as pool:list(pool.map(redirect,redirects))
print('Verified',len(redirects),'actual 301 responses and destinations.')
sitemap=ET.fromstring(urllib.request.urlopen(origin+'/sitemap.xml').read())
locations={e.text for e in sitemap.findall('{*}url/{*}loc')}
expected={canonical+('/' if p['path']=='/' else p['path']) for p in allpages if not p.get('placeholder')}
assert locations==expected,(locations^expected)
assert 'Allow: /' in urllib.request.urlopen(origin+'/robots.txt').read().decode()
try:urllib.request.urlopen(origin+'/insights/does-not-exist',timeout=30);raise AssertionError('Expected 404')
except urllib.error.HTTPError as e:assert e.code==404,e.code
image=urllib.request.urlopen(origin+'/opengraph-image',timeout=30)
assert image.headers.get_content_type()=='image/png'
assert image.read(8)==b'\x89PNG\r\n\x1a\n'
print('Verified launch sitemap, robots, unknown article 404 and PNG social image.')
for page in pages:
    if not page.get('redirectTo'):continue
    try:opener.open(origin+page['path'],timeout=30);raise AssertionError('Expected developer-page redirect')
    except urllib.error.HTTPError as e:
        assert e.code==307 and e.headers['Location']==page['redirectTo'],page['path']
print('Verified internal instructions are absent and developer-only routes redirect.')
