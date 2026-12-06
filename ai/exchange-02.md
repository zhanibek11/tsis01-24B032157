---
id: 2
date: 2026-12-06
tool: Claude (claude.ai)
model: Claude Sonnet 5.5 (as shown in the system information; verify in the app)
stage: planning
---
## Prompt summary
Student did not understand the T1..T8 names and proposed to open the template in VS Code and replace files step by step.

## Exact prompt
```text
Вообще не понял Т1 Т2 и тд. может смотри , я темплейт открою в вскоде, свяжу его с репозиторием. Потом ты мне будешь отправлять что изменять в файлах, или отправлять эти файды , я буду их заменять с файлами темлпейта и постепенно комитить. го?
```

## Complete response
_Note: this is the assistant's visible reply copied from the chat, including short status messages between steps. Tool calls and their raw outputs are not included._

Го, это хороший план. Так вы реально контролируете каждый коммит.

Сначала расшифровка, чтобы не путаться. **T1, T2... T8** это просто номера восьми заданий из PDF. Каждое задание превращается в один файл в папке `docs/`:

| Задание | Что это | Файл |
|---|---|---|
| T1 | Требования | `docs/01_requirements.md` + `docs/requirements.csv` |
| T2 | Контент и приватность | `docs/02_content_privacy.md` |
| T3 | Дизайн и диаграммы | `docs/03_design.md` + `docs/diagrams/` |
| T4 | Код сайта | `src/` |
| T5 | Три языка | внутри `src/` |
| T6 | Тесты | `docs/04_testing.md` + `docs/tests.csv` |
| T7 | ИИ-обмены и ревью | `ai/exchange-NN.md` + `docs/05_ai_review.md` |
| T8 | Деплой и рефлексия | `docs/06_deployment.md` + `docs/07_reflection.md` |

## Что сделать сейчас (подготовка)

1. Распакуйте `tsis01-template_1.zip` в папку `tsis01-<StudentID>` и откройте её в VS Code.
2. Создайте на GitHub **пустой публичный** репозиторий `tsis01-<StudentID>` (без README).
3. В терминале VS Code:
```
git init
git add -A
git commit -m "Initialize repository from course template"
git branch -M main
git remote add origin https://github.com/<ваш_логин>/tsis01-<StudentID>.git
git push -u origin main
```

## Порядок работы (один шаг = один коммит)

1. `docs/requirements.csv` + `docs/01_requirements.md` → коммит `Add requirements baseline (T1)`
2. `docs/02_content_privacy.md` → `Add content and privacy review (T2)`
3. `docs/diagrams/*` + `docs/03_design.md` → `Add design and UML diagrams (T3)`
4. Начальный промпт в `docs/evidence/` → `Add initial prompt`
5. Сайт из vibe-платформы в `src/` → `Add first AI-generated version`
6. Правки сайта мелкими коммитами
7. Тесты, ИИ-обмены, ревью, деплой, рефлексия, `submission/`, тег `v1.0`

## Что мне нужно от вас, чтобы выдать первые файлы

Файлы по T1 и T2 зависят от ваших данных. Ответьте одним сообщением:

1. Student ID и группа (`Tue, 13 - 16`, `Tue, 16 - 19` или `Thu, 14 - 17`)
2. Специальность в KBTU и курс
3. Школа, которую окончили (если готовы публиковать)
4. Интересы, достижения, внеучебная деятельность
5. Планы на будущее
6. Какую vibe-платформу будете использовать (Bolt.new, Lovable, v0...)
7. Как вам удобнее связь на сайте: email, LinkedIn, GitHub?

Если что-то не хотите публиковать, так и напишите, это попадёт в категорию `private` или `omitted`. Если каких-то данных нет, я оставлю в файле чёткие пометки, что заполнить, но выдумывать факты о вас не буду.

Пока вы отвечаете, делайте шаги подготовки (распаковка, репозиторий, первый push). Если во время распаковки увидите, что структура шаблона отличается от гайда, напишите мне список файлов, и я подстрою всё под него.


## Output used
Table mapping T1-T8 to repository files, the Git setup commands and the working order (one step = one commit).

## Problems found
None.

## Changes made
Created the repository from the template and made the first commit.

## Verification sources
Submission Guide (repository structure).
