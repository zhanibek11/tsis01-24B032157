# Testing, security and quality

Traceability: `docs/requirements.csv` (AC-xx) -> `docs/tests.csv` (T-xx) -> evidence in `docs/evidence/`. All 25 acceptance criteria are covered by at least one test (33 tests, 33 PASS, 0 FAIL, 0 NOT RUN).

## Automated checks
- Scripts in `docs/evidence/tests/`: `check_gallery.py` (42 checks), `check_site.py` (acceptance, NFR-05/06) and `check_extras.py` (AC-07, AC-22..25, keyboard). Playwright, headless Chromium, desktop 1280 px and mobile 375 px, against a local server. How to run: `docs/evidence/tests/README.md`.
- Results on 6 Dec 2026 (local build, final run): check_gallery 0 failures of 42, check_site no FAIL, check_extras 0 failures. Raw output: `docs/evidence/results.json`, `results2.json`, `results_extras.json`; screenshots `docs/evidence/*.png`.
- These runs were executed by the AI assistant in its sandbox, not by the author. They are real executions, but they are not the author's manual tests.

## Checks on the deployed site (6 Dec 2026)
Done by the assistant through the built-in browser of the Claude desktop app on `https://24b032157.freedev.app/` (T-26, T-27): HTTPS works, assets load, three languages switch, `<html lang>` changes. The deployed files were those of the first upload; the author uploads the final files before tagging (see `06_deployment.md`).

## Manual user testing
One friend of the author opened the public site on her phone and said that everything works (T-28). The author reported this orally; no names, steps or observations were recorded, so it is weak evidence. It is not a structured usability test.

## Not done
- Firefox and Safari: not tested (only Chromium).
- Lighthouse audit: not run.
- Screen reader: not used; keyboard test is an automated approximation (T-25).
- Real phone test with a recorded protocol: only the informal report above.

## Defects and corrections
| ID | Found by | Defect | Correction |
| --- | --- | --- | --- |
| D-01 | Playwright test (first version of the quiz widget, later replaced) | A button with the HTML `hidden` attribute stayed visible because `.btn { display:inline-flex }` overrides it | Added `[hidden] { display: none !important; }` to `style.css` (still used by the lightbox and the filter); test passed afterwards |
| D-02 | Visual check of the photos | Instagram interface arrows and an orange box were visible at the left edge of two screenshots; a passer-by was visible in the LA photo | Photos cropped; re-checked visually |
| D-03 | First test script | Test expected mixed-case text but `.lb-place` is uppercase through CSS | Test fixed (not a site defect) |
| D-04 | Deployed site (first upload) | The main portrait did not load on the public URL (alt text visible) while the other images loaded | Fixed by uploading the file again; the cause was not recorded and is not known. Test `*-images` checks that every image loads |
| D-05 | Author, first deployed version | The e-mail button (`mailto:`) did nothing on a computer without a mail application | Added Gmail web-mail link, copy button and mailto fallback (FR-19, AC-24, AC-25); T-23, T-24 |
| D-06 | Playwright, final review | The lightbox contained `<img src="" alt="">` in the static page (an empty image reference and an empty alt text) | `gallery.js` creates the `<img>` only while the lightbox is open |
| D-07 | Playwright, AC-10 | Tachometer digits 1, 3, 5, 7 in the car SVG looked like a number to the privacy pattern (false positive) | Digits removed from the drawing (AC-10 still scans for phone/ID patterns) |
| D-08 | Size check, NFR-06 | `src/` was 2308 KB, over the 2 MB limit, after the new photos | Photos recompressed to at most 800 px wide; `src/` is now 1600 KB (T-19) |
| D-09 | Review of the documents | Requirement IDs in `requirements.csv` did not match `tests.csv` (AC-18..21 were used for two different things) and AC-07 had no test | IDs reconciled, T-20 added |
| D-10 | Playwright | Gallery test still expected 1 / 4 / 5 photos after more photos were added (7 now) | Test expectations updated (not a site defect) |
| D-11 | Playwright, first run of `check_extras.py` | Engine test failed: it read the state during the "Cranking" phase, and a first fix with `wait_for_function` was blocked by the site CSP (no `unsafe-eval`) | Wait loop rewritten (test defect; the CSP working as intended) |

## HTTPS, input validation, secrets, authentication, failure handling, backup
- HTTPS: all external links use https; the hosted site must be opened through the HTTPS version of the InfinityFree subdomain (T-27).
- Input validation: the site has no forms or text inputs; the map and gallery accept only clicks / keys on buttons. Dynamic text is inserted with `textContent` (no `innerHTML`), so there is no HTML injection path.
- Content-Security-Policy meta tag: `default-src 'self'`, no inline script/style, no third-party resources. Playwright found no CSP violations (T-17); the policy also blocked a `wait_for_function` string evaluation in my own test (D-11).
- Secrets: repository scan for password/token/key patterns found nothing (6 Dec 2026). Credentials of InfinityFree and GitHub are not stored in the repository.
- Authentication: not implemented (`has_auth = false`).
- Graceful failure: language and theme storage are wrapped in try/catch; the HTML contains the English fallback text if JavaScript is unavailable; `[hidden]` rule and `loading="lazy"` images.
- Backup: source in GitHub; release tag `v1.0`.
