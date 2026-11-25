"""Extract blueprint sections 8.1–8.5; preserve wording and source notes."""
import hashlib
import json
import re
import sys
from pathlib import Path
import pymupdf

source = Path.home() / 'Downloads/Clocktos_Corporate_Website_Content_and_Developer_Blueprint_2026.pdf'
text = '\n'.join(page.get_text() for page in pymupdf.open(source))
text = re.sub(r'CLOCKTOS  /  WEBSITE CONTENT MASTER\s*DRAFT FOR PRODUCT & LEGAL APPROVAL\s*•\s*NOV 2026\s*\|\s*\d+\s*', '', text)
start = text.rindex('8. Company, Trust and Conversion Pages')
section = text[start:text.index('\n9. ', start)]
clean = lambda value: re.sub(r'\s+', ' ', re.sub(r'-\n\s*', '-', value)).strip()
markers = ['Section:', 'Values:', 'Suggested story timeline:', 'Security proof blocks [publish only if documented]:', 'Implementation stages:', 'Recommended conversion offer:', 'Case study structure (template; do not populate with invented results):', 'Proof data to request:', 'Demo invitation:', 'Suggested form fields:', 'Thank-you copy:', 'Existing publicly listed India contact, verify before go-live:', 'CTA:']
pages = []
for match in re.finditer(r'^8\.([1-5]) ([^\n]+)\n(.*?)(?=^8\.[1-5] |\Z)', section, re.M | re.S):
    number, title, body = match.groups()
    lines = body.splitlines()
    url = re.search(r'^URL: (.+)', body, re.M).group(1)
    seo = re.search(r'^SEO title: (.+)', body, re.M)
    hero = re.search(r'^Hero H1: (.+)', body, re.M).group(1)
    copy = body.split('Hero H1: ', 1)[1].split('\n', 1)[1]
    if copy.startswith('Hero paragraph: '): copy = copy[len('Hero paragraph: '):]
    parts = re.split('(?='+'|'.join(re.escape(marker) for marker in markers)+')', copy)
    intro = clean(parts[0])
    blocks = []
    for part in parts[1:]:
        label = next(marker for marker in markers if part.startswith(marker))
        value = clean(part[len(label):])
        block = dict(label=label, text=value)
        if label == 'Section:':
            block['title'], block['text'] = value.split('. ', 1)
            block['title'] += '.'
        elif label == 'Implementation stages:':
            block['items'] = [item.strip() for item in re.split(r'\d+\. ', value) if item.strip()]
        elif label.startswith('Case study structure'):
            block['items'] = [item.strip() for item in value.split('•') if item.strip()]
        assert value in clean(copy)
        if 'items' in block:
            assert all(item in value for item in block['items'])
        blocks.append(block)
    assert intro and blocks[-1]['label'] == 'CTA:'
    pages.append(dict(number='8.'+number, title=title, path=url.split(' and ')[0].rstrip('/'), seo=seo.group(1) if seo else title, hero=hero, intro=intro, blocks=blocks, sourceText=clean(copy)))
assert len(pages) == 5
assert len(next(block for block in pages[2]['blocks'] if block['label']=='Implementation stages:')['items']) == 6
assert len(next(block for block in pages[3]['blocks'] if block['label'].startswith('Case study structure'))['items']) == 7
result = dict(source=source.name, sha256=hashlib.sha256(source.read_bytes()).hexdigest(), sourcePages=[20,21,22], demoInbox='erp@clocktos.com', pages=pages)
destination = Path('src/content/company-trust.json')
if '--check' in sys.argv:
    assert json.loads(destination.read_text(encoding='utf-8')) == result
else:
    destination.write_text(json.dumps(result, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
print('Verified sections 8.1–8.5, six implementation stages and seven case-study fields.')
