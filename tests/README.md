# Automated checks (Playwright, headless Chromium)

```
pip install playwright pillow
playwright install chromium
cd src && python -m http.server 8765        # terminal 1
python tests/check_gallery.py                # terminal 2, from the repository root
python tests/check_site.py
```
`check_gallery.py` covers the Moments section (filter, lightbox, travel map, languages, image loading, alt text, CSP/console, 375 px overflow).
`check_site.py` covers the original acceptance criteria (AC-01..AC-17, NFR-05, NFR-06) and writes `docs/evidence/results*.json`.
Manual and deployed-site checks are listed as NOT RUN in `docs/tests.csv` until you execute them.
