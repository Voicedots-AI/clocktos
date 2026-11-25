"""Export only the nine images referenced by the published WordPress Gallery."""
import hashlib
import io
import json
import re
from pathlib import Path
from urllib.parse import unquote, urlparse
from PIL import Image, ImageOps

archive = Path.home() / 'Downloads/www-clocktos-com-20261122-135628-y9wgb4m6h377.wpress'
posts = json.loads(Path('.local-assets/content.json').read_text(encoding='utf-8'))['posts']
gallery = next(post for post in posts if post['slug'] == 'gallery' and post['status'] == 'publish')
urls = re.findall(r'\[fusion_gallery_image\s+image="([^"]+)"', gallery['content'])
inventory = {entry['path']: entry for entry in json.loads(Path('.local-assets/inventory.json').read_text(encoding='utf-8'))}
copy = [
    ('A moment of recognition', 'Recognition', 'Two men at a ceremony, one holding a framed presentation.'),
    ('Sharing campus technology', 'Institutional moments', 'Three men in an office presenting a tablet to the camera.'),
    ('Institutional conversations', 'Institutional moments', 'Three men standing together with a document in an office.'),
    ('Recognition in good company', 'Recognition', 'A group gathered around a presentation at an institutional event.'),
    ('An award presentation', 'Recognition', 'An event photograph of a trophy presentation alongside a recognition message.'),
    ('Together at an event', 'Events', 'A group posing on a red-carpeted stage at an event.'),
    ('A memorable meeting', 'Institutional moments', 'Two men posing together indoors in an archival photograph.'),
    ('A ceremonial inauguration', 'Events', 'Participants gathered around a brass ceremonial lamp.'),
    ('An institutional visit', 'Institutional moments', 'Three men posing together during a presentation in an office.'),
]
assert len(urls) == len(copy) == 9
output = Path('public/gallery'); output.mkdir(parents=True, exist_ok=True)
images = []
with archive.open('rb') as source:
    for index, (url, (title, category, alt)) in enumerate(zip(urls, copy), 1):
        path = unquote(urlparse(url).path).split('/wp-content/', 1)[1]
        entry = inventory[path]
        assert 0 <= entry['offset'] < entry['offset'] + entry['size'] <= archive.stat().st_size
        source.seek(entry['offset']); original = source.read(entry['size'])
        image = ImageOps.exif_transpose(Image.open(io.BytesIO(original))).convert('RGB')
        name = f'clocktos-moment-{index:02d}.webp'
        image.save(output / name, 'WEBP', quality=88, method=6)
        images.append(dict(id=f'moment-{index:02d}', title=title, category=category, alt=alt, src='/gallery/'+name, width=image.width, height=image.height, sourcePath=path, sourceSha256=hashlib.sha256(original).hexdigest()))
result = dict(title='The Clocktos album', sourcePage='/gallery/', sourcePageId=gallery['id'], sourceArchive=archive.name, images=images)
Path('src/content/album.json').write_text(json.dumps(result, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
(output/'CREDITS.md').write_text('# Clocktos album\n\nAll nine images are from the published Gallery page (WordPress post 10035) in the user-supplied Clocktos backup. Original upload paths and SHA-256 hashes are recorded in src/content/album.json. Original composition and dimensions are preserved; images are re-encoded to WebP without upscaling. Captions describe visible scenes; no dates, people, award titles or endorsements are inferred. The rest of the WordPress uploads and private backup data are not included.\n', encoding='utf-8')
print(f'Exported {len(images)} gallery originals; total WebP bytes: {sum((output/Path(item["src"]).name).stat().st_size for item in images)}')
