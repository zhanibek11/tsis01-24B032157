---
id: 7
date: 2026-12-06
tool: Claude (claude.ai)
model: Claude (model name not recorded for this chat)
stage: implementation + review
---
## Prompt summary
I uploaded the project zip, the TSIS #01 assignment PDF and four photos, and asked for: a gallery of favourite moments with short descriptions that the AI infers from the photos, interactive elements on the site, the list of files to change, a check of the rest of the project and which tasks are still unfinished (including the reflection).

## Exact prompt
Это проект моего сайта . Я хочу еще добавить какие нибудь мои фотки : любимые моменты моей жизни и там эти фотки , сам анализируй откуда они и сделай мини опсание. Так же сделай там каике то интерактивы на сайте.  Отправь мне файлы которые надо поменять и что-то добавить, я сам добавлю и буду комитить потихонечку. Посмотри так же все остальное, и мне надо бы закончить рефлекшенс, и остальные задания которые не закончены, посмотри какие не закончены.

## Complete response
The full text of this answer was not preserved: this exchange took place in an earlier chat window that could not be retrieved when the evidence was prepared, and I (the author) did not copy it. I do not reconstruct it from memory. What the answer produced is visible in the repository: the Moments section in `src/index.html`, `src/assets/js/gallery.js` and `travelmap.js`, the captions in `i18n.js`, and the docs updates for iteration 3. This is a known gap in the AI evidence.

## Output used
New section "Moments" (gallery, filter, lightbox, first version of a quiz that the author later rejected), `gallery.js`, new i18n keys, CSS block, tests, draft docs.

## Problems found
- A button with the `hidden` attribute stayed visible (CSS `display` overrode `hidden`); found by an automated test.
- Two photos were screenshots with Instagram arrows; one showed a passer-by.
- Place names and descriptions are inferred by the AI from the pictures and must be confirmed by the author.

## Changes made
Added a global `[hidden]` rule, cropped the photos and removed metadata, rewrote any caption that was not accurate.

## Verification sources
Playwright tests in `docs/evidence/tests/`, results in `docs/evidence/`, my own travel history for the cities.
