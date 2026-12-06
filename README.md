# TSIS #01 personal website

## Student
Kuanysh Zhanibek (Куаныш Жанибек / Қуаныш Жәнібек), Student ID 24B032157, group Tue, 13 - 16. KBTU, Information Systems, year 3.

## Links
- Website: see `submission.json` (`site_url`) and `submission/04_Demo.txt`
- Repository: see `submission.json` (`repo_url`)
- AI tool: Claude (claude.ai). Full dialogue in `ai/`.

## Scope
Static three-language (kk / ru / en) personal website with sections: intro, education, subjects, activities, projects, plans (map of Rome, Prague, Budapest), contact, privacy. No backend, no authentication, no cookies, no tracking.

## How to run
No build step. Open `src/index.html` in a browser, or serve the folder:
```
cd src
python -m http.server 8000
```
then open http://localhost:8000. To deploy: upload the content of `src/` to `htdocs` on InfinityFree (File Manager or FTP).

## Repository map
- `src/` website (`index.html`, `assets/css`, `assets/js`, `assets/img`)
- `docs/` requirements, privacy, design, testing, review, deployment, reflection, diagrams, evidence
- `ai/` preserved AI exchanges
- `submission/` files for the submission package

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
