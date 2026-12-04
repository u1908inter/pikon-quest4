import asyncio,json,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':400,'height':760})
        errs=[];pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(''+'file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'..','dev.html'))+''); await pg.wait_for_timeout(300)
        await pg.click('[data-pick="kenshi"]'); await pg.wait_for_timeout(200)
        src=open(__import__('os').path.join(__import__('os').path.dirname(__file__),'sim.js')).read()
        await pg.evaluate("s=>PQ.ev(s)",src)
        cmds=json.loads(sys.argv[1])
        for name,expr in cmds:
            r=await pg.evaluate("s=>PQ.ev(s)",f"JSON.stringify({expr})")
            print(name,r,flush=True)
        print(errs[:3]); await b.close()
asyncio.run(main())
