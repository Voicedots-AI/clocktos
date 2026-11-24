"""Extract approved sections 5.1–5.7 without rewriting their copy."""
import hashlib
import json
import re
from pathlib import Path
import pymupdf

source = Path.home() / 'Downloads/Clocktos_Corporate_Website_Content_and_Developer_Blueprint_2026.pdf'
text = '\n'.join(page.get_text() for page in pymupdf.open(source))
text = re.sub(r'CLOCKTOS  /  WEBSITE CONTENT MASTER\s*DRAFT FOR PRODUCT & LEGAL APPROVAL\s*•\s*NOV 2026\s*\|\s*\d+\s*', '', text)
start = text.index('5. Solution Pages', text.index('4.1 Platform Overview'))
end = text.index('6. Institution', start)
section = text[start:end]
def clean(value):
    return re.sub(r'\s+', ' ', value.replace('-\n', '-')).strip()

pages = []
for match in re.finditer(r'^5\.([1-7]) ([^\n]+)\n(.*?)(?=^5\.[1-7] |\Z)', section, re.M | re.S):
    number, title, body = match.groups()
    url = re.search(r'^URL: (.+)', body, re.M).group(1).strip().rstrip('/')
    seo = re.search(r'^SEO title: (.+)', body, re.M).group(1).strip()
    hero = re.search(r'^Hero H1: (.+)', body, re.M).group(1).strip()
    content = body.split('Hero paragraph: ', 1)[1]
    markers = list(re.finditer(r'^(Section|Key capabilities|Callout|Page CTA|Featured policy context|Demo storyboard|Governance statement|Cards|Important disclosure|Benefits|Solution blocks|Ethics note):\s*', content, re.M))
    page = dict(number=f'5.{number}', title=title.strip(), path=url, seo=seo, hero=hero, intro=clean(content[:markers[0].start()]), blocks=[])
    for i, marker in enumerate(markers):
        label = marker.group(1)
        raw = content[marker.end():markers[i+1].start() if i+1 < len(markers) else len(content)]
        value = clean(raw)
        if label == 'Page CTA':
            page['cta'] = value
        elif label == 'Section':
            heading, paragraph = value.split('. ', 1)
            page['blocks'].append(dict(kind='section', title=heading+'.', text=paragraph))
        elif label in ('Cards', 'Solution blocks'):
            page['blocks'].append(dict(kind='cards', label=label, items=[clean(item) for item in raw.split('•') if clean(item)]))
        elif label in ('Key capabilities', 'Benefits'):
            page['blocks'].append(dict(kind='list', label=label, items=[item.strip() for item in value.split(' | ')]))
        else:
            page['blocks'].append(dict(kind='note', label=label, text=value))
    assert page['cta'] and page['intro']
    # Verify every extracted string against the original PDF text; only layout whitespace changes.
    original = clean(body)
    for block in page['blocks']:
        for value in ([block['title'], block['text']] if block['kind'] == 'section' else block.get('items', [block.get('text', '')])):
            assert value in original, value
    expected = re.sub(r'^(URL|SEO title|Hero H1):[^\n]*\n', '', body, flags=re.M)
    expected = re.sub(r'^(Hero paragraph|Section|Key capabilities|Callout|Page CTA|Featured policy context|Demo storyboard|Governance statement|Cards|Important disclosure|Benefits|Solution blocks|Ethics note):\s*', '', expected, flags=re.M)
    recovered = [page['intro']]
    for block in page['blocks']:
        recovered.extend([block['title'], block['text']] if block['kind'] == 'section' else block.get('items', [block.get('text', '')]))
    recovered.append(page['cta'])
    assert re.findall(r'\w+', clean(expected)) == re.findall(r'\w+', ' '.join(recovered)), 'Source content omitted or reordered'
    pages.append(page)
assert len(pages) == 7
output = dict(source=source.name, sha256=hashlib.sha256(source.read_bytes()).hexdigest(), pages=pages)
Path('src/content/solutions.json').write_text(json.dumps(output, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
print('Verified seven pages against the supplied PDF:')
for page in pages:
    print(page['number'], page['path'], len(page['blocks']), 'content blocks')

for index, page in enumerate(pages):
    route = Path('src/app') / page['path'].lstrip('/') / 'page.tsx'
    route.write_text('import type { Metadata } from "next";\nimport { SolutionPage } from "@/components/solution-page";\nimport content from "@/content/solutions.json";\n'
                     + f'const page = content.pages[{index}];\n'
                     + 'export const metadata: Metadata = { title: { absolute: page.seo }, description: page.intro };\n'
                     + f'export default function Page() {{ return <SolutionPage index={{{index}}} />; }}\n', encoding='utf-8')
