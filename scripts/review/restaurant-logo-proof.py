#!/usr/bin/env python3
"""Offline proof of archived logos. No runtime modification or activation."""
import base64
import hashlib
import html
import io
import json
import sys
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[2]
REGISTER = ROOT / 'docs/restaurant-logo-originals/additional-candidate-readiness-20261207.json'
OUT = Path(sys.argv[1] if len(sys.argv) > 1 else 'logo-review-output')
OUT.mkdir(parents=True, exist_ok=True)
Image.MAX_IMAGE_PIXELS = 20_000_000
BG = {'light': '#f5f2ec', 'dark': '#242424'}
# 144x64 current selected card; 100x48 compact card; 32x32 illustrative marker test.
SIZES = [('compact', 100, 48), ('card', 144, 64), ('marker', 32, 32)]
def esc(value):
    return html.escape(str(value), quote=True)
def preview(im, w, h, backing, scale):
    # Keep aspect ratio and never enlarge original artwork. Output separate proof only.
    canvas = Image.new('RGBA', (w*scale, h*scale), backing)
    content = im.copy()
    content.thumbnail((w*scale, h*scale), Image.Resampling.LANCZOS)
    canvas.alpha_composite(content, ((canvas.width-content.width)//2, (canvas.height-content.height)//2))
    data = io.BytesIO()
    canvas.convert('RGB').save(data, 'PNG')
    return base64.b64encode(data.getvalue()).decode('ascii')
def main():
    register = json.loads(REGISTER.read_text())
    report, cards = [], []
    seen = set()
    for row in register['rows']:
        assert row['slug'] not in seen
        seen.add(row['slug'])
        assert row['activation'] is False and row['rights'] == 'pending'
        for variant in row['variants']:
            item = {'slug': row['slug'], 'file': variant['path'], 'status': row['status']}
            try:
                path = (ROOT / variant['path']).resolve()
                assert path.is_relative_to(ROOT / 'docs/restaurant-logo-originals')
                raw = path.read_bytes()
                if variant.get('encoding') == 'base64':
                    raw = base64.b64decode(b''.join(raw.split()), validate=True)
                digest = hashlib.sha256(raw).hexdigest()
                assert digest == variant['sha256'], 'SHA-256 mismatch'
                with Image.open(io.BytesIO(raw), formats=['PNG', 'JPEG', 'WEBP']) as source:
                    assert not getattr(source, 'is_animated', False), 'animated artwork held'
                    fmt = source.format
                    source.verify()
                with Image.open(io.BytesIO(raw), formats=['PNG', 'JPEG', 'WEBP']) as source:
                    im = ImageOps.exif_transpose(source).convert('RGBA')
                w, h = im.size
                item.update(sha256=digest, bytes=len(raw), format=fmt, width=w, height=h,
                            has_transparency=im.getchannel('A').getextrema()[0] < 255,
                            density_2x={label: 2*min(bw/w,bh/h)<=1 for label,bw,bh in SIZES},
                            result='byte integrity and raster decode passed')
                examples = []
                for backing, color in BG.items():
                    pieces = []
                    for label, bw, bh in SIZES:
                        uri = preview(im, bw, bh, color, 2)
                        pieces.append(f'<figure><img src="data:image/png;base64,{uri}" width="{bw}" height="{bh}" alt="{esc(row["name"])}"><figcaption>{label} {bw}×{bh}</figcaption></figure>')
                    examples.append(f'<div class="sample"><small>{backing}</small><div class="samples">{"".join(pieces)}</div></div>')
                cards.append(f'<article><h2>{esc(row["name"])}</h2><p>{esc(path.name)} · {w}×{h} · {esc(fmt)}</p><p>{esc(row["status"])} · suggested: {esc(row["backingSuggestion"])}</p>{"".join(examples)}<p>{esc(row["note"])}</p></article>')
            except Exception as error:
                item.update(result='hold', error=str(error)[:300])
                cards.append(f'<article><h2>{esc(row["name"])}</h2><p>HOLD: {esc(error)}</p></article>')
            report.append(item)
    result = {'activation': False, 'rights': 'pending', 'variants': len(report),
              'passed': sum(x['result'].startswith('byte integrity') for x in report),
              'method': 'Raster decode and exact SHA-256; no enlargement; two backings, three test sizes. Visual acceptance remains manual. Marker size is illustrative.',
              'results': report}
    (OUT / 'report.json').write_text(json.dumps(result, ensure_ascii=False, indent=2)+'\n')
    page = '''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Fysen logo review</title><style>
    *{box-sizing:border-box}body{background:#111;color:#eee;font:15px system-ui;margin:20px}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:12px}article{background:#1b1b1b;padding:14px;border:1px solid #363636;border-radius:12px;overflow-wrap:anywhere}h2{font-size:18px;margin:0}p,small,figcaption{color:#bbb;font-size:12px}figure{margin:0}img{display:block;border-radius:5px;max-width:100%;object-fit:contain}.sample{margin:10px 0}.samples{display:flex;flex-wrap:wrap;gap:8px;align-items:end}figcaption{margin-top:4px}
    </style><h1>Fysen — original logo quality proof</h1><p>Review only. No public activation or permission claim. Card: 144×64; compact: 100×48; illustrative marker: 32×32. Both contrast backgrounds; 2× preview, no enlargement of original. Visual selection remains manual.</p><main>''' + ''.join(cards) + '</main></html>'
    (OUT / 'review.html').write_text(page)
    print(json.dumps({k:v for k,v in result.items() if k!='results'}))
    return 0 if result['passed']==len(report) else 1
if __name__ == '__main__':
    sys.exit(main())
