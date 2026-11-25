"""Rebuild the complete section 9 copy from the supplied PDF, without rewriting it."""
import hashlib
import json
import re
from pathlib import Path
import pymupdf

source = Path.home() / 'Downloads/Clocktos_Corporate_Website_Content_and_Developer_Blueprint_2026.pdf'
text = '\n'.join(page.get_text() for page in pymupdf.open(source))
text = re.sub(r'CLOCKTOS  /  WEBSITE CONTENT MASTER\s*DRAFT FOR PRODUCT & LEGAL APPROVAL\s*•\s*NOV 2026\s*\|\s*\d+\s*', '', text)
start = text.index('9. Complete Product', text.index('8. Company', 18000))
text = text[start:text.index('10. Website', start)]
clean = lambda value: re.sub(r'\s+', ' ', value.replace('-\n', '-')).strip()
title, text = text.split('\n', 1)
note, text = text.split('9.1 ', 1)
text = '9.1 ' + text
groups = []
for match in re.finditer(r'^9\.([1-4]) ([^\n]+)\n(.*?)(?=^9\.[1-4] |\Z)', text, re.M | re.S):
    number, heading, body = match.groups()
    if 'Optional catalogue interaction [developer]:' in body:
        body, developer_note = body.split('Optional catalogue interaction [developer]:', 1)
    entries = []
    for item in re.finditer(r'^(\d+)\.\s*\n(.*?)(?=^\d+\.\s*\n|\Z)', body, re.M | re.S):
        index, value = item.groups()
        name, description = clean(value).split(' — ', 1)
        entries.append(dict(id=int(index), title=name, description=description))
    assert re.findall(r'\w+', clean(body)) == re.findall(r'\w+', ' '.join(f"{item['id']} {item['title']} {item['description']}" for item in entries)), 'Source text omitted or changed'
    groups.append(dict(id=f'9.{number}', title=heading.strip(), items=entries))
assert [item['id'] for group in groups for item in group['items']] == list(range(1, 39))
result = dict(source=source.name, sha256=hashlib.sha256(source.read_bytes()).hexdigest(), title=title.removeprefix('9. '), note=clean(note.removeprefix('Implementation note:')), developerNote=clean(developer_note), groups=groups)
Path('src/content/capabilities.json').write_text(json.dumps(result, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
print('Verified all 38 descriptions and both notes against section 9 of the PDF.')
