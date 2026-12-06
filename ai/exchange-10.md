---
id: 10
date: 2026-12-06
tool: Claude (claude.ai)
model: Claude Sonnet 5.5
stage: testing + review + documentation
---
## Prompt summary
Final session before the deadline. I asked Claude to explain the submission guide, check that the repository follows it strictly, create the missing report and other documents, fill the empty AI exchanges, and (with a fresh zip and the live URL) answered what checkpoints with the teacher mean: none took place. I also said that a friend tested the site on her phone and that everything works.

## Exact prompt
1. "Обьясни сабмишн гайд, все ли мы делаем по плану, все ли файлы строго как там? Потом у нас нет репорта и тд. Так же в папке ai, exchange 06 и 08 пустые знаешь да ? их надо заполнить братик"
2. "насчет AI exchange, сделай их сам, у тебя есть доступ к этому чату и к моим сообщениям. заполни их сам и отправь мне их"
3. "вот свежий зип, сайт уже на инфинити фри. https://24b032157.freedev.app/ Чекпоинтов с преподователем не было, что вообще это значит? Я дал подруге протестировать сайт на телефоне, все работает!"

## Complete response
The full wording is in the chat; it is not copied here word for word. In summary, Claude: explained the guide and the five checkpoints; compared the repository with the required structure; fixed the empty `<img>` in the lightbox, recompressed photos, removed tachometer digits, reconciled requirement and test IDs, added `check_extras.py`; rewrote `04_testing.md`, `05_ai_review.md`, `06_deployment.md`, `07_reflection.md`, `08_checkpoints.md`; filled `submission.json`, `02_Source.txt`, `04_Demo.txt`; renumbered and completed the AI exchanges; built the three files of `submission/`.

## Output used
All repository changes of the final commits (docs, tests moved to `docs/evidence/tests/`, `submission/`, `ai/`).

## Problems found
- Requirement IDs and test IDs did not match; AC-07 had no test.
- Several documents were drafts or empty; AI exchange 07 had no recoverable response.
- Claude could not reach the public site from its sandbox; checks of the live site were made through the built-in browser.

## Changes made
See `docs/04_testing.md` (defects D-05..D-11) and `docs/05_ai_review.md` (R-07..R-09). Statements that could not be proven (checkpoints, friend's test details, cause of the portrait failure) were written as "not recorded" or "did not happen".

## Verification sources
`docs/tests.csv`, `docs/evidence/results*.json`, the Submission Guide PDF, the live URL.
