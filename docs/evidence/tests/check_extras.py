# Automated checks for AC-07, AC-22..AC-25 and a keyboard-only pass (NFR-03).
# Run from the repository root while `python3 -m http.server 8765` serves ./src
import json
from playwright.sync_api import sync_playwright
res=[]
def rec(id,name,ok,info=""): res.append({"id":id,"name":name,"ok":bool(ok),"info":info}); print(("PASS" if ok else "FAIL"),id,name,info)
with sync_playwright() as p:
    b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
    ctx=b.new_context(viewport={"width":1280,"height":800},locale="en-US"); ctx.grant_permissions(["clipboard-read","clipboard-write"])
    pg=ctx.new_page(); pg.goto("http://localhost:8765/index.html"); pg.wait_for_load_state("networkidle")
    pg.click('[data-testid="lang-en"]')
    t=pg.inner_text("#activities").lower()
    rec("AC-07","activities mention swimming, football, boxing, travel",all(w in t for w in("swimming","football","boxing","travel")))
    pg.locator("#engine-btn").scroll_into_view_if_needed()
    off=pg.inner_text("#engine-state"); revdis=pg.locator("#rev-btn").is_disabled()
    pg.click("#engine-btn")
    for _ in range(40):
        pg.wait_for_timeout(150)
        if "Crank" not in pg.inner_text("#engine-state"): break
    on=pg.inner_text("#engine-state"); revon=pg.locator("#rev-btn").is_enabled(); pressed=pg.get_attribute("#engine-btn","aria-pressed")
    rec("AC-22a","Start engine: state changes, rev enabled",off!=on and revdis and revon and pressed=="true",f"{off!r} -> {on!r}")
    pg.click("#rev-btn"); pg.wait_for_timeout(300)
    pg.click("#engine-btn"); pg.wait_for_timeout(300)
    back=pg.inner_text("#engine-state"); rec("AC-22b","Stop engine returns to off state, rev disabled",back==off and pg.locator("#rev-btn").is_disabled(),repr(back))
    alt=pg.get_attribute(".car-photo img","alt") or ""
    rec("AC-23","car photo has alt text mentioning blurred plate",len(alt)>20 and "plate" in alt.lower(),alt[:90])
    href=pg.get_attribute("#mail-web","href"); tgt=pg.get_attribute("#mail-web","target"); rel=pg.get_attribute("#mail-web","rel")
    rec("AC-24","Gmail link: https, new tab, noopener, author's address",href.startswith("https://mail.google.com/") and "janibekk042" in href and tgt=="_blank" and "noopener" in rel,href[:70])
    pg.click("#mail-copy"); pg.wait_for_timeout(300)
    clip=pg.evaluate("navigator.clipboard.readText()"); msg=pg.inner_text("#mail-status")
    rec("AC-25","copy button puts the address in the clipboard and shows a message",clip=="janibekk042@gmail.com" and msg.strip()!="",f"{clip!r} / {msg!r}")
    mt=pg.get_attribute('a[href^="mailto:"]',"href"); rec("AC-24b","mailto fallback link exists",bool(mt),mt or "")
    # keyboard only
    pg.goto("http://localhost:8765/index.html"); pg.wait_for_load_state("networkidle")
    seen=set(); vis=0
    for i in range(60):
        pg.keyboard.press("Tab")
        info=pg.evaluate("(()=>{const e=document.activeElement;if(!e||e===document.body)return null;const cs=getComputedStyle(e);const o=cs.outlineStyle!=='none'&&parseFloat(cs.outlineWidth)>0;return {t:e.tagName+'#'+(e.id||e.getAttribute('data-testid')||e.textContent.trim().slice(0,12)),o:o,sh:cs.boxShadow!=='none'}})()")
        if info: seen.add(info["t"]); vis+= 1 if (info["o"] or info["sh"]) else 0
    rec("KEY","60 Tab presses reach many controls and focus is visible",len(seen)>=25 and vis>=len(seen)*0.8,f"distinct={len(seen)} visible-focus-presses={vis}")
    b.close()
json.dump(res,open("docs/evidence/results_extras.json","w"),indent=1)
print("FAILED:",[r["id"] for r in res if not r["ok"]])
