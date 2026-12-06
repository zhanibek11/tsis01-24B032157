---
id: 7
date: 2026-12-06
tool: Claude (claude.ai)
model: (copy the model name shown in the chat window)
stage: implementation + review
---
## Prompt summary
I uploaded the project zip, the TSIS #01 assignment PDF and four photos, and asked for: a gallery of favourite moments with short descriptions that the AI infers from the photos, interactive elements on the site, the list of files to change, a check of the rest of the project and which tasks are still unfinished (including the reflection).

## Exact prompt
Это проект моего сайта . Я хочу еще добавить какие нибудь мои фотки : любимые моменты моей жизни и там эти фотки , сам анализируй откуда они и сделай мини опсание. Так же сделай там каике то интерактивы на сайте.  Отправь мне файлы которые надо поменять и что-то добавить, я сам добавлю и буду комитить потихонечку. Посмотри так же все остальное, и мне надо бы закончить рефлекшенс, и остальные задания которые не закончены, посмотри какие не закончены.

## Complete response
PASTE HERE the complete answer of Claude from the chat (copy it word for word).

## Output used
New section "Moments" (gallery, filter, lightbox, first version of a quiz that the author later rejected), `gallery.js`, new i18n keys, CSS block, tests, draft docs.

## Problems found
- A button with the `hidden` attribute stayed visible (CSS `display` overrode `hidden`); found by an automated test.
- Two photos were screenshots with Instagram arrows; one showed a passer-by.
- Place names and descriptions are inferred by the AI from the pictures and must be confirmed by the author.

## Changes made
Added a global `[hidden]` rule, cropped the photos and removed metadata, rewrote any caption that was not accurate (author to confirm).

## Verification sources
Playwright tests in `tests/`, results in `docs/evidence/`, my own travel history for the cities.
