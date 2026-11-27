"""Import reviewed public WordPress posts as text, never executable HTML/shortcodes."""
import hashlib
import html
from html.parser import HTMLParser
import json
from pathlib import Path
import re

class Blocks(HTMLParser):
    def __init__(self):
        super().__init__(); self.blocks = []; self.text = []; self.kind = 'p'; self.skip = 0
    def flush(self):
        text = clean(' '.join(self.text))
        if text and not re.fullmatch(r'(?:https?://)?(?:www\.)?clocktos\.com/?', text):
            self.blocks.append({'kind': self.kind, 'text': text})
        self.text = []
    def handle_starttag(self, tag, attrs):
        if tag in ('script', 'style', 'iframe'): self.skip += 1
        if self.skip: return
        if tag in ('p', 'div', 'h1', 'h2', 'h3', 'h4', 'li', 'br'):
            self.flush(); self.kind = 'h2' if tag.startswith('h') else 'li' if tag == 'li' else 'p'
    def handle_endtag(self, tag):
        if tag in ('script', 'style', 'iframe'): self.skip = max(0, self.skip - 1); return
        if not self.skip and tag in ('p', 'div', 'h1', 'h2', 'h3', 'h4', 'li'): self.flush(); self.kind = 'p'
    def handle_data(self, value):
        if self.skip: return
        for index, paragraph in enumerate(re.split(r'\r?\n\s*\r?\n', value)):
            if index: self.flush()
            self.text.append(paragraph)

def clean(value):
    return re.sub(r'\s+', ' ', html.unescape(value).translate(str.maketrans({'\x91': '‘', '\x92': '’', '\x93': '“', '\x94': '”', '\x96': '–', '\x97': '—', '\xa0': ' '}))).strip()

posts = json.loads(Path('.local-assets/content.json').read_text(encoding='utf-8'))['posts']
public = [p for p in posts if p['status'] == 'publish' and p['type'] == 'post']
reviewed = {10206,10222,10363,10437,10439,10443,10447,10455,10457,10464,10467,10472,10486,10490,10498,10506,10513,10522,10528,10532,10542,10552,10555,10559,10582,10588,10594}
articles, held = [], []
for post in public:
    raw = post['content']
    parser = Blocks(); parser.feed(re.sub(r'\[[^\]]*\]', '\n', raw)); parser.flush()
    body = ' '.join(b['text'] for b in parser.blocks)
    if int(post['id']) not in reviewed:
        reason = 'Other-brand Palgeo content' if re.search('palgeo', body, re.I) else 'Duplicate of post 10490' if int(post['id']) == 10494 else 'Product or marketing claims require review'
        held.append({'id':post['id'],'slug':post['slug'],'title':clean(post['title']),'reason':reason}); continue
    assert parser.blocks and not re.search('palgeo|classter', body, re.I)
    excerpt = body[:170].rsplit(' ', 1)[0] + ('…' if len(body) > 170 else '')
    category = 'Product updates' if re.search('attendance|leave|transport|access control', post['title'], re.I) else 'Thought leadership'
    articles.append({'id':post['id'],'slug':post['slug'],'title':clean(post['title']),'excerpt':excerpt,'category':category,'blocks':parser.blocks,'sourcePath':'/'+post['slug'],'sourceSha256':hashlib.sha256(raw.encode()).hexdigest()})
assert len(public) == len(articles) + len(held) == 70
Path('src/content/articles.json').write_text(json.dumps(articles,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
Path('tasks/legacy-article-review.json').write_text(json.dumps(held,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(f'Imported {len(articles)} public articles; held {len(held)} for review. No dates, authors or testimonials invented.')
