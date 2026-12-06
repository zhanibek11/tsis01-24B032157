import json, re
from playwright.sync_api import sync_playwright
res=[]
def rec(id,name,ok,info=""): res.append((id,name,ok,info)); print(("PASS" if ok else "FAIL"),id,name,info)
with sync_playwright() as p:
    b=p.chromium.launch()
    for label,vp in (("desktop",{"width":1280,"height":800}),("mobile",{"width":375,"height":812})):
        ctx=b.new_context(viewport=vp, locale="en-US"); pg=ctx.new_page()
        errs=[]; pg.on("console",lambda m: errs.append(m.text) if m.type in("error","warning") else None); pg.on("pageerror",lambda e: errs.append(str(e)))
        pg.goto("http://localhost:8765/index.html"); pg.wait_for_load_state("networkidle")
        # overflow
        sw=pg.evaluate("document.documentElement.scrollWidth"); rec(label+"-overflow","no horizontal scroll ("+label+")",sw<=vp["width"],f"scrollWidth={sw}")
        # languages
        for lang,exp in (("kk","Сүйікті сәттерім"),("ru","Любимые моменты"),("en","Favourite moments")):
            if label=="mobile": pg.click('[data-testid="menu"]'); pg.keyboard.press("Escape")
            pg.click(f'[data-testid="lang-{lang}"]')
            ok=pg.inner_text("#mom-title")==exp and pg.get_attribute("html","lang")==lang
            rec(f"{label}-lang-{lang}",f"moments title + html lang = {lang} ({label})",ok)
            sw=pg.evaluate("document.documentElement.scrollWidth"); 
            if sw>vp["width"]: rec(f"{label}-overflow-{lang}","overflow in "+lang,False,str(sw))
        # filter
        pg.click('[data-filter="turkey"]'); vis=pg.locator(".mom-item:visible").count(); rec(label+"-filter","filter Turkey shows 1 photo",vis==1,str(vis))
        pg.click('[data-filter="usa"]'); vis=pg.locator(".mom-item:visible").count(); rec(label+"-filter2","filter USA shows 3 photos",vis==3,str(vis))
        pg.click('[data-filter="all"]'); vis=pg.locator(".mom-item:visible").count(); rec(label+"-filter3","filter All shows 4 photos",vis==4,str(vis))
        # lightbox
        pg.locator(".mom-card").nth(1).scroll_into_view_if_needed(); pg.locator(".mom-card").nth(1).click()
        rec(label+"-lb-open","lightbox opens",pg.locator("#lightbox").is_visible() and "chicago" in pg.text_content("#lb-place").lower())
        pg.screenshot(path=f"docs/evidence/{label}-lightbox.png")
        pg.keyboard.press("ArrowRight"); rec(label+"-lb-next","ArrowRight -> next photo (LA)","los angeles" in pg.text_content("#lb-place").lower(),pg.text_content("#lb-place"))
        pg.keyboard.press("ArrowLeft"); pg.keyboard.press("ArrowLeft"); rec(label+"-lb-prev","ArrowLeft wraps","new york" in pg.text_content("#lb-place").lower(),pg.text_content("#lb-place"))
        pg.evaluate("document.querySelector('[data-testid=lang-ru]').click()")
        rec(label+"-lb-lang","open lightbox text switches to Russian","Нью-Йорк" in pg.text_content("#lb-place"),pg.text_content("#lb-place"))
        pg.keyboard.press("Escape"); rec(label+"-lb-esc","Esc closes lightbox",not pg.locator("#lightbox").is_visible())
        foc=pg.evaluate("document.activeElement.className"); rec(label+"-lb-focus","focus returns to photo button",foc=="mom-card",foc)
        # game
        pg.evaluate("document.querySelector('[data-testid=lang-en]').click()")
        pg.locator("#geo-game").scroll_into_view_if_needed()
        rec(label+"-game-hidden","Next button hidden before answering",not pg.locator("#game-next").is_visible())
        correct=0
        for r in range(4):
            # find the right answer via order: read image src
            src=pg.get_attribute("#game-img","src"); city={"nyc-times-square":"New York","chicago-river":"Chicago","la-downtown":"Los Angeles","istanbul-cat":"Istanbul"}[re.search(r"moments/([^.]+)",src).group(1)]
            pg.click(f'#game-options .opt:text-is("{city}")'); fb=pg.inner_text("#game-feedback"); correct+= fb=="Correct!"
            pg.click("#game-next")
        res_txt=pg.inner_text("#game-feedback"); rec(label+"-game","game: 4 correct answers -> result 4 / 4",res_txt.endswith("4 / 4"),res_txt)
        pg.screenshot(path=f"docs/evidence/{label}-game.png")
        # wrong answer path
        pg.click("#game-options button"); 
        src=pg.get_attribute("#game-img","src") if pg.locator("#game-img").is_visible() else ""
        pg.locator("#moments").scroll_into_view_if_needed(); pg.wait_for_timeout(900)
        pg.screenshot(path=f"docs/evidence/{label}-moments.png")
        # a11y basics
        miss=pg.evaluate("Array.from(document.images).filter(i=>!i.alt||!i.alt.trim()).length"); rec(label+"-alt","all images have alt text",miss==0,str(miss))
        csp=[e for e in errs if "Content Security Policy" in e or "Refused" in e]; rec(label+"-csp","no CSP violations",not csp,"; ".join(csp)[:200])
        other=[e for e in errs if e not in csp]; rec(label+"-console","no console errors/warnings",not other,"; ".join(other)[:200])
        ctx.close()
    b.close()
json.dump(res,open("docs/evidence/results.json","w"),ensure_ascii=False,indent=1)
print(sum(1 for r in res if not r[2]),"failures of",len(res))
