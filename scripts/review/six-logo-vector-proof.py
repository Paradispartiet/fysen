#!/usr/bin/env python3
"""Strict path-only SVG review and offline raster previews. No public activation."""
import hashlib
import io
import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from PIL import Image
import cairosvg

root=Path('docs/restaurant-logo-originals/six-candidates-20261207')
out=Path(sys.argv[1])
out.mkdir(parents=True,exist_ok=True)
ns='{http://www.w3.org/2000/svg}'
def local(tag):
    if not tag.startswith(ns): raise ValueError('unexpected namespace')
    return tag[len(ns):]
def sanitize(raw):
    assert len(raw)<100000
    assert not re.search(br'<!DOCTYPE|<!ENTITY|<\?xml-stylesheet',raw,re.I)
    source=ET.fromstring(raw)
    assert local(source.tag)=='svg'
    rules={}
    for elem in source.iter():
        tag=local(elem.tag)
        assert tag in {'svg','defs','style','g','path'},tag
        allowed={'svg':{'id','version','viewBox','width','height','fill'},'defs':set(),'style':set(),'g':set(),'path':{'class','d','fill'}}[tag]
        assert set(elem.attrib)<=allowed,elem.attrib
        if tag=='style':
            css=re.fullmatch(r'\s*\.st0\s*\{\s*fill\s*:\s*(#[0-9a-fA-F]{3,6})\s*;\s*\}\s*',elem.text or '')
            assert css,'unrecognized stylesheet'
            assert not rules
            rules['st0']=css.group(1)
        else:
            assert not (elem.text or '').strip(),'unexpected text'
        assert not (elem.tail or '').strip(),'unexpected tail'
    view=source.attrib['viewBox']
    values=[float(v) for v in view.split()]
    assert len(values)==4 and all(abs(v)<10000 for v in values) and 0<values[2]<=4096 and 0<values[3]<=4096
    clean=ET.Element(ns+'svg',{'viewBox':view})
    assert source.get('fill','none')=='none'
    count=0
    for elem in source.iter(ns+'path'):
        d=elem.attrib['d']
        assert len(d)<50000 and re.fullmatch(r'[MmZzLlHhVvCcSsQqTtAa0-9eE.,+\-\s]+',d)
        fill=elem.get('fill')
        if elem.get('class'):
            assert fill is None and elem.get('class') in rules
            fill=rules[elem.get('class')]
        assert fill is not None and re.fullmatch(r'white|none|#[0-9a-fA-F]{3,6}',fill)
        ET.SubElement(clean,ns+'path',{'d':d,'fill':fill})
        count+=1
    assert 0<count<=100
    ET.register_namespace('',ns[1:-1])
    return ET.tostring(clean,encoding='utf-8'),values[2],values[3],count
def digest(b):return hashlib.sha256(b).hexdigest()
manifest=json.loads((root/'manifest.json').read_text())
report=[]
for row in manifest['records']:
    for f in row['files']:
        raw=(root/f['file']).read_bytes()
        assert digest(raw)==f['sha256'],f['file']
        if not f['file'].endswith('.svg.bin'):continue
        clean,w,h,count=sanitize(raw)
        stem=f['file'].removesuffix('.svg.bin')
        rendered=cairosvg.svg2png(bytestring=clean,output_width=512,output_height=max(1,round(512*h/w)),unsafe=False)
        with Image.open(io.BytesIO(rendered)) as im:
            logo=im.convert('RGBA')
        assert logo.getchannel('A').getbbox()
        (out/(stem+'.png')).write_bytes(rendered)
        for label,bg in [('dark','#242424'),('light','#f5f2ec')]:
            for kind,bw,bh in [('card',144,64),('marker',32,32)]:
                canvas=Image.new('RGBA',(bw,bh),bg)
                preview=logo.copy()
                preview.thumbnail((bw,bh),Image.Resampling.LANCZOS)
                canvas.alpha_composite(preview,((bw-preview.width)//2,(bh-preview.height)//2))
                canvas.convert('RGB').save(out/f'{stem}-{label}-{kind}.png')
        report.append({'slug':row['slug'],'file':f['file'],'sourceSha256':f['sha256'],'paths':count,'viewBoxSize':[w,h],'previewSha256':digest(rendered),'status':'strict path-only derivative rendered','activation':False,'rights':'pending','visualAcceptance':'pending'})
assert len(report)==3
(out/'report.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({'svgVariants':len(report),'sizeAndBackingProofs':12,'activation':False}))
