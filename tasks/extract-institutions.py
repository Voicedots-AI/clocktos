"""Extract institution copy from supplied blueprint, preserving wording."""
import hashlib
import json
import re
from pathlib import Path
import pymupdf

source = Path.home() / 'Downloads/Clocktos_Corporate_Website_Content_and_Developer_Blueprint_2026.pdf'
text = '\n'.join(page.get_text() for page in pymupdf.open(source))
text = re.sub(r'CLOCKTOS  /  WEBSITE CONTENT MASTER\s*DRAFT FOR PRODUCT & LEGAL APPROVAL\s*•\s*NOV 2026\s*\|\s*\d+\s*', '', text)
start = text.index('6. Institution-Type Landing Pages', text.index('4.1 Platform Overview'))
section = text[start:text.index('7. Academic Policy', start)]
clean = lambda value: re.sub(r'\s+', ' ', value.replace('-\n', '-')).strip()
pages = []
for match in re.finditer(r'^6\.([1-4]) ([^\n]+)\n(.*?)(?=^6\.[1-4] |\Z)', section, re.M | re.S):
    number, title, body = match.groups()
    path = re.search(r'^URL: (.+)', body, re.M).group(1).strip().rstrip('/')
    hero = re.search(r'^Hero H1: (.+)', body, re.M).group(1).strip()
    copy = body.split('Hero H1: ', 1)[1].split('\n', 1)[1]
    intro = clean(re.split(r'What matters here:|CTA:', copy)[0])
    guidance = ''
    if number == '4':
        intro, guidance = intro.split(' The website should ', 1)
        guidance = 'The website should ' + guidance
    focus = re.search(r'What matters here: (.*?)CTA:', copy, re.S)
    items = [item.strip() for item in clean(focus.group(1)).rstrip('.').split(';')] if focus else []
    cta = clean(body.split('CTA: ', 1)[1])
    for value in [hero, intro, cta, *items]:
        assert value in clean(body), value
    pages.append(dict(number='6.'+number, title=title, path=path, hero=hero, intro=intro, items=items, cta=cta, editorialGuidance=guidance))
assert len(pages) == 4
Path('src/content/institutions.json').write_text(json.dumps(dict(source=source.name, sha256=hashlib.sha256(source.read_bytes()).hexdigest(), pages=pages), ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
print('Verified exact source copy for all four institution pages.')
