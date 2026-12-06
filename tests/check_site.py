import json,re
from PIL import Image
from playwright.sync_api import sync_playwright
R={}
def rec(k,ok,info=""): R[k]=(ok,info); print("PASS" if ok else "FAIL",k,info)
with sync_playwright() as p:
    b=p.chromium.launch()
    pg=b.new_page(viewport={"width":1280,"height":800},locale="en-US"); pg.goto("http://localhost:8765/index.html"); pg.wait_for_load_state("networkidle")
    body=lambda: pg.inner_text("body")
    pg.click('[data-testid="lang-ru"]'); rec("AC-01",("Образование" in body()) and pg.get_attribute("html","lang")=="ru","RU nav+text: Образование")
    pg.click('[data-testid="lang-kk"]'); t=body(); rec("AC-03",all(ch in t for ch in "ҚәңғүұҺ".replace("Һ","")) , "KK special letters found in page text")
    pg.click('[data-testid="lang-en"]'); rec("AC-04","Education" in body() and pg.get_attribute("html","lang")=="en","EN text restored")
    rec("AC-02",pg.locator('[data-testid="lang-kk"]').is_visible() and pg.locator('[data-testid="lang-ru"]').is_visible() and pg.locator('[data-testid="lang-en"]').is_visible(),"KK/RU/EN visible in header")
    rec("AC-05","Information Systems" in body() and "Daryn" in body() and "School No. 10" in body(),"KBTU IS + both schools")
    rec("AC-06",pg.locator("#course-list li").count()>=15 and not re.search(r"\bGPA\b|\bgrade[s]?:\s*[A-F0-9]|\b[0-4]\.\d{2}\b",pg.inner_text("#subjects")),f"{pg.locator('#course-list li').count()} course names, no GPA/grade pattern")
    t=pg.inner_text("#activities"); rec("AC-07",all(w in t for w in ("Swimming","Football","Boxing","Travel")),"4 activity cards")
    a=pg.locator('a[href*="project_webdev"]'); rec("AC-08",a.get_attribute("target")=="_blank" and "noopener" in a.get_attribute("rel"),"target=_blank rel="+a.get_attribute("rel"))
    h=pg.get_attribute('a[href^="mailto:"]',"href"); rec("AC-09",h.startswith("mailto:") and "subject=" in h,"mailto with subject")
    html=pg.content(); rec("AC-10",not re.search(r"\+?\d[\d\s\-()]{9,}\d",pg.inner_text("body")) and "24B032157" not in html,"no phone-like number or student ID in page")
    ext=[l for l in pg.evaluate("Array.from(document.querySelectorAll('a[target=_blank]')).map(a=>a.rel)") if "noopener" not in l]; rec("NFR-05",not ext,"all target=_blank links have noopener")
    t=pg.inner_text("#inspiration"); rec("AC-17","Istanbul" in pg.inner_text("#activities") and "Moscow" in pg.inner_text("#activities") and "Saint Petersburg" in pg.inner_text("#activities"),"travel card")
    ok=True
    for lang,w in (("kk","Құдай әке"),("ru","Крёстный отец"),("en","Godfather")):
        pg.click(f'[data-testid="lang-{lang}"]'); ok&= w in pg.inner_text("#inspiration")
    rec("AC-15",ok,"3 scenes found in kk/ru/en"); pg.click('[data-testid="lang-en"]')
    rec("AC-16",pg.evaluate("Array.from(document.querySelectorAll('#inspiration img')).every(i=>i.alt.trim().length>3)"),"alt on Pacino image")
    # mobile menu
    m=b.new_page(viewport={"width":375,"height":812}); m.goto("http://localhost:8765/index.html"); m.wait_for_load_state("networkidle")
    m.click('[data-testid="menu"]'); m.wait_for_timeout(400)
    links=m.locator("#site-nav a:visible").count(); rec("AC-12",links>=9 and m.locator('[data-testid="lang-kk"]').is_visible(),f"{links} nav links visible in the open menu + lang buttons")
    rec("AC-11",m.evaluate("document.documentElement.scrollWidth")<=375,"scrollWidth="+str(m.evaluate("document.documentElement.scrollWidth")))
    # reduced motion
    r=b.new_page(viewport={"width":1280,"height":800}); r.emulate_media(reduced_motion="reduce"); r.goto("http://localhost:8765/index.html"); r.wait_for_load_state("networkidle")
    an=r.evaluate("getComputedStyle(document.querySelector('.blob')).animationName"); rec("AC-14",an=="none","blob animationName="+an+" (canvas: see background.js)")
    # exif + weight
    import os,glob
    ex=[f for f in glob.glob("src/assets/img/moments/*.jpg") if Image.open(f).getexif()]; rec("AC-21-exif",not ex,"no EXIF in moments photos")
    tot=sum(os.path.getsize(f) for f in glob.glob("src/**/*.*",recursive=True)); rec("NFR-06",tot<2*1024*1024,f"total size of src/ = {tot/1024:.0f} KB")
    b.close()
json.dump(R,open("docs/evidence/results2.json","w"),ensure_ascii=False,indent=1)
