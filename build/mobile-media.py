"""Regenerate mobile-only derivatives locally with Pillow, fonttools and brotli."""
from pathlib import Path
from PIL import Image, ImageOps, ImageSequence
from fontTools import subset
import json

site = Path(__file__).resolve().parents[1] / 'portfolio-site'
out = site / 'mobile'
out.mkdir(exist_ok=True)
manifest = {}
media = site / 'portfolio/media'
files = [*media.glob('*/*'), *(site / 'portfolio/covers').glob('*'), site/'mawen-portrait.png']
for i, path in enumerate(sorted(files)):
    key = '/' + path.relative_to(site).as_posix()
    with Image.open(path) as original:
        motion = getattr(original,'n_frames',1)>1
        details = path.parent.name == 'details'
        width = 384 if details else 360 if motion else 720 if 'covers' in key or 'portrait' in key else 480
        def resize(frame, w):
            img = ImageOps.exif_transpose(frame).convert('RGBA' if frame.mode in ('RGBA','P','LA') else 'RGB')
            if img.width <= w: return img
            return img.resize((w,round(img.height*w/img.width)), Image.Resampling.LANCZOS)
        image = resize(original,width)
        name = str(i)
        entry = manifest[key] = {'name':name,'w':image.width,'h':image.height}
        if details:
            resize(original,288).save(out/f'{name}-quick.webp',quality=72)
            for j,y in enumerate(range(0,image.height,768)):
                image.crop((0,y,image.width,min(image.height,y+768))).save(out/f'{name}-{j}.webp',quality=83)
        else:
            image.save(out/f'{name}.webp',quality=82)
        if 'kv68' in key:
            resize(original,240).save(out/f'{name}-small.webp',quality=73)
        if motion:
            frames, times = [], []
            for frame in ImageSequence.Iterator(original):
                frames.append(resize(frame,width).convert('RGBA'))
                times.append(frame.info.get('duration') or 100)
            frames[0].save(out/f'{name}-play.webp',save_all=True,append_images=frames[1:],duration=times,loop=0,quality=70,method=3)
            entry['motion']=True

text = ''.join(f.read_text('utf8') for pattern in ('*.html','portfolio/*.html','assets/page*.js') for f in site.glob(pattern))
font = subset.load_font(str(site/'fonts/hanyi-yakuhei-85.ttf'),subset.Options())
sub = subset.Subsetter()
sub.populate(text=text+''.join(chr(n) for n in range(32,127)))
sub.subset(font)
font.flavor='woff2'
font.save(out/'mobile.woff2')
# Keep the glyphs used by the exported pages, plus all printable ASCII.
for face in (site/'fonts').glob('din-pro-*.otf'):
    font = subset.load_font(str(face),subset.Options())
    sub = subset.Subsetter()
    sub.populate(text=text+''.join(chr(n) for n in range(32,127)))
    sub.subset(font)
    font.flavor='woff2'
    font.save(out/(face.stem+'.woff2'))
(site.parent/'build/mobile-map.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf8')
print(len(files),'originals;',sum(p.stat().st_size for p in out.iterdir()),'bytes')
