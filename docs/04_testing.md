# Testing, security and quality

Traceability: `docs/requirements.csv` (AC-xx) -> `docs/tests.csv` (T-xx) -> evidence in `docs/evidence/`.

## Automated checks
- `tests/check_gallery.py` and `tests/check_site.py` (Playwright, headless Chromium, desktop 1280 px and mobile 375 px). See `tests/README.md`.
- Result on 6 Dec 2026 (local build): 42 + 19 checks passed. Details in `docs/evidence/results.json`, `results2.json` and in `tests.csv` (T-01..T-19).
- Not automated yet: Lighthouse accessibility audit (T-26), Firefox/Safari (T-25).

## Manual user testing
TO DO by the author: ask at least one other person to change the language and find the contact button on a phone (T-24). Record the person (first name or initials only), what they did, what confused them, and the fix.

## Defects and corrections
| ID | Found by | Defect | Correction |
| --- | --- | --- | --- |
| D-01 | Playwright test (first version of the quiz widget, later replaced) | A button with the HTML `hidden` attribute stayed visible because `.btn { display:inline-flex }` overrides it | Added `[hidden] { display: none !important; }` to `style.css` (still used by the lightbox and the filter); test passed afterwards |
| D-02 | Visual check of the photos | Instagram interface arrows and an orange box were visible at the left edge of two screenshots; a passer-by was visible in the LA photo | Photos cropped; re-checked visually |
| D-04 | Deployed site (first upload) | The main portrait did not load on the public URL (alt text visible) while the other images loaded | TO DO: record the cause (file missing or damaged during upload) and the fix after re-uploading `assets/img/portrait.jpg`; test `*-images` checks every image |
| D-03 | First test script | Test expected mixed-case text but `.lb-place` is uppercase through CSS | Test fixed (not a site defect) |

## HTTPS, input validation, secrets, authentication, failure handling, backup
- HTTPS: all external links use https; the hosted site must be opened through the HTTPS version of the InfinityFree subdomain (T-21, NOT RUN until deployed).
- Input validation: the site has no forms or text inputs; the map and gallery accept only clicks / keys on buttons. Dynamic text is inserted with `textContent` (no `innerHTML`), so there is no HTML injection path.
- Content-Security-Policy meta tag: `default-src 'self'`, no inline script/style, no third-party resources. Playwright found no CSP violations (T-17).
- Secrets: repository scan for password/token/key patterns found nothing (6 Dec 2026). Credentials of InfinityFree and GitHub are not stored in the repository.
- Authentication: not implemented (`has_auth = false`).
- Graceful failure: language and theme storage are wrapped in try/catch; the HTML contains the English fallback text if JavaScript is unavailable; `[hidden]` rule and `loading="lazy"` images.
- Backup: source in GitHub; release tag `v1.0`.
