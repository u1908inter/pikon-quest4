import asyncio,json,sys,os
from playwright.async_api import async_playwright
D=os.path.dirname(os.path.abspath(__file__))
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':400,'height':760})
        errs=[];pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file://'+os.path.join(D,'..','dev.html')); await pg.wait_for_timeout(300)
        await pg.click('[data-pick="kenshi"]'); await pg.wait_for_timeout(200)
        for f in ['sim.js','sim2.js']:await pg.evaluate("s=>PQ.ev(s)",open(os.path.join(D,f)).read())
        await pg.evaluate("s=>PQ.ev(s)","S.tut=1;for(const k in HINTS)S.hints[k]=1;document.getElementById('tut').hidden=true")
        for name,expr in json.loads(sys.argv[1]):
            r=await pg.evaluate("s=>PQ.ev(s)",f"JSON.stringify({expr})");print(name,r,flush=True)
        print(errs[:3]); await b.close()
asyncio.run(main())
