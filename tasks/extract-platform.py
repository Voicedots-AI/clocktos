from pathlib import Path
import json,re,hashlib,pymupdf
source=Path(r'C:\Users\yashm\Downloads\Clocktos_Corporate_Website_Content_and_Developer_Blueprint_2026.pdf')
t='\n'.join(p.get_text() for p in pymupdf.open(source))
t=re.sub(r'CLOCKTOS  /  WEBSITE CONTENT MASTER\s*DRAFT FOR PRODUCT & LEGAL APPROVAL\s*•\s*NOV 2026\s*\|\s*\d+\s*','',t)
a=t.index('4.1 Platform Overview');b=t.index('5. Solution Pages',a);t=t[a:b]
def clean(s): return re.sub(r'\s+',' ',s.replace('-\n','-')).strip()
pages=[]
for m in re.finditer(r'^4\.([1-5]) ([^\n]+)\n(.*?)(?=^4\.[1-5] |\Z)',t,re.M|re.S):
 n,title,body=m.groups();content=body.split('Hero paragraph: ',1)[1]
 markers=list(re.finditer(r'^(Section|Subsection|Example scenario cards|Trust microcopy|Ethical AI position|Copy blocks|Deployment cards|Integration groupings|Data migration paragraph|Page CTA): ?',content,re.M))
 page=dict(number='4.'+n,title=title,path=re.search(r'^URL: (.*)',body,re.M)[1].strip().rstrip('/'),seo=re.search(r'^SEO title: (.*)',body,re.M)[1].strip(),hero=re.search(r'^Hero H1: (.*)',body,re.M)[1].strip(),intro=clean(content[:markers[0].start()]),blocks=[])
 for i,mark in enumerate(markers):
  label=mark[1];raw=content[mark.end():markers[i+1].start() if i+1<len(markers) else len(content)];value=clean(raw)
  if label=='Page CTA':page['cta']=value;continue
  block=dict(kind='note',heading=label,text=value)
  if label in ['Section','Subsection']:
   if '\n1.' in raw:
    heading,rest=raw.split('\n1.',1);items=re.split(r'\n\d+\.\s*\n?', '1.'+rest);items=[clean(x) for x in items if clean(x)];items[0]=re.sub(r'^1\.\s*','',items[0]);block=dict(kind='steps',heading=clean(heading),items=items)
   else:
    heading,paragraph=value.split('. ',1);block=dict(kind='section',heading=heading+'.',text=paragraph)
  elif '•' in raw:
   block=dict(kind='cards',heading=label,items=[clean(x) for x in raw.split('•') if clean(x)])
  for s in [block['heading']] if label in ['Section','Subsection'] else []:assert s in clean(body)
  for s in block.get('items',[block.get('text','')]):assert s in clean(body),s
  page['blocks'].append(block)
 assert page['cta'] and page['intro'];pages.append(page)
assert len(pages)==5
Path('src/content/platform.json').write_text(json.dumps(dict(source=source.name,sha256=hashlib.sha256(source.read_bytes()).hexdigest(),pages=pages),ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
for p in pages:print(p['number'],p['path'],[(b['kind'],len(b.get('items',[]))) for b in p['blocks']])
