#!/usr/bin/env python3
"""ピコーン・クエスト4のビルド。
src/shell.html に src/js/ の各ファイル（ORDER.txt の順）を埋めこんで 1つの HTML に する。
  python3 build.py        → index.html（GitHub Pages 用、アクセス解析 GoatCounter あり）
                             artifact.html（Claude の アーティファクト用。アクセス解析なし）
                             dist/plicy/ と dist/pikon-quest4-plicy.zip（PLiCy 投稿用。HTML・game.js・BGM・アイコン）
  python3 build.py --dev  → dev.html（テスト用）
"""
import sys,os
D=os.path.dirname(os.path.abspath(__file__))
order=[l.strip() for l in open(os.path.join(D,'src/js/ORDER.txt'),encoding='utf-8') if l.strip()]
js=''.join(open(os.path.join(D,'src/js',f),encoding='utf-8').read() for f in order)
# 試作の画像は、中身が変わるたびにURLも変えて、ブラウザに古い画像を使わせない
import hashlib,glob,json
_hv={os.path.basename(f)[8:-4]:hashlib.md5(open(f,'rb').read()).hexdigest()[:8] for f in sorted(glob.glob(os.path.join(D,'proto/heroine_*.png')))}
js=js.replace("'__HKV__'",json.dumps(_hv,separators=(',',':')))
_pv={os.path.basename(f):hashlib.md5(open(f,'rb').read()).hexdigest()[:8] for f in sorted(glob.glob(os.path.join(D,'proto/world_*')))}
js=js.replace("'__PV__'",json.dumps(_pv,separators=(',',':')))
shell=open(os.path.join(D,'src/shell.html'),encoding='utf-8').read()
html=shell.replace('\n/*@@JS@@*/\n',js)
import datetime
html=html.replace('__BUILD__',datetime.date.today().strftime('%Y.%m.%d'))
GC='<script data-goatcounter="https://u1908inter.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>'
def wr(name,h):
    out=os.path.join(D,name);open(out,'w',encoding='utf-8').write(h);print('wrote',out,len(h),'bytes')
if '--dev' in sys.argv: wr('dev.html',html.replace('<style id="dbgHide">.dbgOnly{display:none!important}</style>','').replace('<!--GC-->','').replace('/*@@DEV@@*/','window.PQ={ev:s=>eval(s)};'))
else:
    wr('index.html',html.replace('<!--GC-->',GC))
    wr('artifact.html',html.replace('<!--GC-->',''))
    # PLiCy 用: HTML は 軽く、中身は game.js に。BGM は mp3 の まま
    import shutil,zipfile,hashlib
    rel=html.replace('<!--GC-->',GC)
    pd=os.path.join(D,'dist','plicy');shutil.rmtree(pd,ignore_errors=True);os.makedirs(os.path.join(pd,'bgm'))
    a=rel.rindex('<script>')+len('<script>');b=rel.index('</script>',a);gjs=rel[a:b]
    ph=rel[:a-len('<script>')]+'<script src="game.js?v=%s"></script>'%hashlib.sha1(gjs.encode()).hexdigest()[:8]+rel[b+len('</script>'):]
    open(os.path.join(pd,'game.js'),'w',encoding='utf-8').write(gjs);open(os.path.join(pd,'index.html'),'w',encoding='utf-8').write(ph)
    for f in sorted(os.listdir(os.path.join(D,'bgm'))):
        if f.endswith('.mp3'):shutil.copy(os.path.join(D,'bgm',f),os.path.join(pd,'bgm',f))
    for f in ['icon-192.png','icon-512.png','apple-touch-icon.png','manifest.webmanifest']:shutil.copy(os.path.join(D,f),os.path.join(pd,f))
    zp=os.path.join(D,'dist','pikon-quest4-plicy.zip')
    with zipfile.ZipFile(zp,'w',zipfile.ZIP_DEFLATED) as z:
        for r,_,fs in os.walk(pd):
            for fn in sorted(fs):z.write(os.path.join(r,fn),os.path.relpath(os.path.join(r,fn),pd))
    print('wrote',zp,'%.2f MB'%(os.path.getsize(zp)/1e6))
