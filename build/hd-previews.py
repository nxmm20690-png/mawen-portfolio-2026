"""Generate only new mobile derivatives. Run locally before publishing new media."""
from pathlib import Path
import hashlib, json, io
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps, ImageSequence

site = Path(__file__).resolve().parents[1] / 'portfolio-site'
out = site / 'assets' / 'hd'
out.mkdir(exist_ok=True)
files = sorted([*(site/'portfolio/media').glob('*/*'), *(site/'portfolio/covers').glob('*'), site/'mawen-portrait.png'])

def save(image, **settings):
    buf = io.BytesIO()
    image.save(buf, 'WEBP', method=4, **settings)
    data = buf.getvalue()
    name = hashlib.sha256(data).hexdigest()[:20]+'.webp'
    (out/name).write_bytes(data)
    return name

def generate(p):
    path = '/' + p.relative_to(site).as_posix()
    with Image.open(p) as src:
        image = ImageOps.exif_transpose(src).convert('RGBA')
        width = min(image.width, 1200 if '/covers/' in path else image.width if 'portrait' in path else 800)
        if width < image.width:
            image = image.resize((width, round(image.height*width/image.width)),Image.Resampling.LANCZOS)
        step = width*2 if '/details/' in path else image.height
        parts = [save(image.crop((0,y,width,min(y+step,image.height))),quality=93)
                 for y in range(0,image.height,step)]
        item = dict(parts=parts, width=width, height=image.height, step=step,
                    source=hashlib.sha256(p.read_bytes()).hexdigest())
        if getattr(src,'n_frames',1)>1:
            frames, durations = [], []
            for frame in ImageSequence.Iterator(src):
                frames.append(frame.convert('RGBA'))
                durations.append(frame.info.get('duration') or 100)
            item['motion']=save(frames[0],quality=90,save_all=True,append_images=frames[1:],duration=durations,loop=0)
        return path,item

with ThreadPoolExecutor(4) as pool:
    items=dict(pool.map(generate,files))
Path(__file__).with_name('hd-previews.json').write_text(json.dumps(items,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
print(len(items),sum(p.stat().st_size for p in out.iterdir()))
