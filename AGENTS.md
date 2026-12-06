# Agent instructions

## Scope
Personal website of Kuanysh Zhanibek (KBTU, Information Systems). Static HTML/CSS/JS in `src/`. Three languages: kk, ru, en. No backend, no login, no third-party scripts, fonts or CDNs.

## Commands
- Run locally: `cd src && python -m http.server 8000`
- Deploy: upload the content of `src/` to InfinityFree `htdocs` over HTTPS
- Release: `git tag v1.0 && git push origin v1.0`, then `git rev-parse v1.0`

## Conventions
- All visible text lives in `src/assets/js/i18n.js` (keys used by `data-i18n`, `data-i18n-alt`, `data-i18n-aria`). `index.html` contains the English text as no-JavaScript fallback; keep both identical.
- Required markers: `data-testid="lang-kk|lang-ru|lang-en"`, `data-testid="menu"` on the mobile menu button, `data-section` on intro, education, subjects, activities, projects, plans, contact, privacy.
- Changing language must update `<html lang>`, `<title>` and the meta description.
- Keep UTF-8, `<meta charset="utf-8">`, viewport tag, alt text on every image.
- CSP is set by a meta tag: no inline scripts or styles, no external resources.
- Never publish: date of birth, phone, home address, grades, documents, student ID.

## Acceptance criteria
See `docs/requirements.csv` (AC-01 .. AC-14) and `docs/tests.csv`.
- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
- No horizontal scroll at 375 px width.
