"""Extract section 7 verbatim; normalise PDF line wrapping only."""
import hashlib
import json
import re
import sys
from pathlib import Path
import pymupdf

source = Path.home() / 'Downloads/Clocktos_Corporate_Website_Content_and_Developer_Blueprint_2026.pdf'
doc = pymupdf.open(source)
text = '\n'.join(page.get_text() for page in doc)
text = re.sub(r'CLOCKTOS  /  WEBSITE CONTENT MASTER\s*DRAFT FOR PRODUCT & LEGAL APPROVAL\s*•\s*NOV 2026\s*\|\s*\d+\s*', '', text)
start = text.rindex('7. Academic Policy & Regulatory Readiness Content')
section = text[start:text.index('8. ', start)]
def clean(value):
    return re.sub(r'\s+', ' ', re.sub(r'-\n\s*', '-', value)).strip()

base = '/solutions/higher-education-policy-readiness'
slugs = ['nep-ugc-academic-pathways', 'ncrf-abc-apaar', 'obe-nba', 'naac-iqac', 'nirf-aishe', 'aicte-approvals', 'apprenticeship-prior-learning', 'grievance-data-protection', 'implementation-guidance']
intro = section.split('Hero H1: ', 1)[1].split('7.1.1 ', 1)[0]
hero, intro = intro.split('\n', 1)
assert hero.strip() == 'From Regulatory Change to Operational Readiness.'
intro = clean(intro)
paragraphs = intro.split(' Clocktos supports ', 1)
paragraphs[1] = 'Clocktos supports ' + paragraphs[1]
topics = []
for match in re.finditer(r'^7\.1\.([1-9]) ([^\n]+)\n(.*?)(?=^7\.1\.[1-9] |^7\.2 |\Z)', section, re.M | re.S):
    number, title, body = match.groups()
    body = clean(body)
    if number == '9': body, cta = body.split(' CTA: ', 1)
    blocks = [part.strip() for part in re.split(r'(?=Clocktos workflow relevance:|Publish-safe language:|Important:)', body) if part.strip()]
    assert ' '.join(blocks) == body, 'Topic text was changed or omitted'
    topics.append(dict(number='7.1.' + number, title=title, slug=slugs[int(number)-1], path=base+'/'+slugs[int(number)-1], paragraphs=blocks))
assert len(topics) == 9
tables = [doc[i].find_tables().tables[0].extract() for i in [17, 18]]
headers = [clean(cell) for cell in tables[0][0]]
first = [clean(cell) for cell in tables[0][1]]
for i, cell in enumerate(tables[1][1]):
    if cell: first[i] += ' ' + clean(cell)
rows = [first] + [[clean(cell) for cell in row] for row in tables[1][2:]]
# The table font encodes these en dashes as replacement characters.
for row in rows:
    row[0] = row[0].replace('2025\ufffd26', '2025–26').replace('2024\ufffd2027', '2024–2027')
assert len(rows) == 11 and all(len(row) == 4 for row in rows)
updates_text = section.split('7.3 High-priority policy content for a rotating website feature', 1)[1]
updates = [clean(item) for item in re.findall(r'Featured update \d+ — .*?(?=Featured update \d+ — |\Z)', updates_text, re.S)]
assert len(updates) == 4
result = dict(source=source.name, sha256=hashlib.sha256(source.read_bytes()).hexdigest(), sourcePages=[16,17,18,19], title='Academic Policy & Regulatory Readiness', hero=hero.strip(), intro=paragraphs, cta=cta, topics=topics, mapping=dict(title='Policy-to-product mapping for the developer', headers=headers, rows=rows), updates=dict(title='High-priority policy content for a rotating website feature', items=updates))
destination = Path('src/content/policy.json')
if '--check' in sys.argv:
    assert json.loads(destination.read_text(encoding='utf-8')) == result, 'Policy content differs from the supplied blueprint'
else:
    destination.write_text(json.dumps(result, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
print('Extracted 9 sections, 11 complete mapping rows and 4 featured updates.')
