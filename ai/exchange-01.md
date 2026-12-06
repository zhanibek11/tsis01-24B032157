---
id: 1
date: 2026-12-06
tool: Claude (claude.ai)
model: Claude Sonnet 5.5 (as shown in the system information; verify in the app)
stage: planning
---
## Prompt summary
Student attached the assignment PDF, the submission guide and the template zip and asked for a step-by-step plan, and how to commit gradually when AI gives finished projects.

## Exact prompt
```text
[attachments: Lesson_14 - Software Engineering - TSIS 01.pdf, TSIS 01 Submission Guide.pdf, tsis01-template.zip]

Мне нужно выполнить данное задание , и выполнить каждое требование в файле. Помоги, дай пошаговую инструкцию с чего начать. 

Так же я не понимаю , как мне постепенно закидывать коммиты с комментариями , если ИИ помощники в частности отправляют уже готовые проекты
```

## Complete response
_Note: this is the assistant's visible reply copied from the chat, including short status messages between steps. Tool calls and their raw outputs are not included._

# Пошаговый план по TSIS #01

**Срок: воскресенье, 6 декабря 2026, 23:59 (UTC+5). Сегодня 4 декабря, так что у вас примерно 2 дня.** Работу нужно начинать прямо сейчас и идти по приоритетам. Формат нарушать нельзя: при неправильной структуре работу отклонят без права пересдачи.

## Что проверяется

Оценивается не сам сайт, а **прослеживаемость**: требования → дизайн → код → тесты → ревью → деплой. Сайт без инженерных доказательств считается незавершённым. Автоматический скрипт проверит сайт в браузере и ровно ту структуру репозитория, что указана в Submission Guide. Берите именно **шаблон из `tsis01-template_1.zip`**, он уже содержит нужные папки.

## День 1 (сегодня): основа и документы

**Шаг 1. Репозиторий (15 мин)**
1. Создайте на GitHub публичный репозиторий `tsis01-<StudentID>` из шаблона курса. Если шаблона-репозитория нет, создайте пустой и залейте туда содержимое zip.
2. Сделайте первый коммит: `Initialize repository from course template`.

**Шаг 2. Требования, T1 (1–1,5 часа)**
- В `docs/requirements.csv` внесите **≥8 FR, ≥6 NFR, ≥6 US** (у каждой US есть AC в формате Given/When/Then) и **минимум 2 итерации**. Сохраняйте формат колонок: `id,type,parent,text,priority,iteration`.
- В `docs/01_requirements.md` опишите аудиторию, цели, scope, риски, исключения и backlog.
- NFR должны охватывать: адаптивность, удобство, доступность, приватность, безопасность, производительность, поддерживаемость.

**Шаг 3. Контент и приватность, T2 (45 мин)**
- В `docs/02_content_privacy.md` сделайте инвентарь контента на 3 языках: источник и владелец каждого фото и иконки. Классифицируйте каждую деталь как public / private / omitted и опишите риски (овершеринг, авторские права, ложные утверждения, предвзятость ИИ-текста, безопасность аккаунтов).
- Не публикуйте телефон, адрес, оценки и документы. Для связи используйте форму или e-mail/LinkedIn.

**Шаг 4. Дизайн, T3 (1 час)**
- В `docs/diagrams/` положите: sitemap, wireframes (desktop и mobile), **одну** use-case или sequence диаграмму и **одну** component или class диаграмму (в Mermaid `.mmd` или PlantUML `.puml`).
- В `docs/03_design.md` опишите архитектуру, механизм переключения языка, хранение данных и **минимум 2 решения с trade-offs**.

Все эти файлы можно написать вместе со мной, а я подготовлю черновики. Но данные о себе (вуз, школа, достижения) должны быть **вашими и правдивыми**.

## День 1 вечер – День 2 утро: код

**Шаг 5. Первый промпт (T4)**
1. Составьте подробный промпт: требования + дизайн + технические маркеры (см. ниже). Сохраните его **дословно** в `docs/evidence/initial_prompt.md`.
2. Отправьте его в vibe-платформу (Bolt.new, Lovable, v0 и т. п.) на бесплатных токенах.
3. Первый вывод сохраните в `docs/evidence/first_output/` (скриншоты и/или код).

**Обязательные маркеры для автопроверки** (включите их в промпт):
- Кнопки `data-testid="lang-kk"`, `lang-ru`, `lang-en` **на каждой главной странице**. Если они в мобильном меню, то на кнопке меню `data-testid="menu"`.
- При смене языка меняется `<html lang="kk|ru|en">`.
- Блоки с `data-section`: `intro, education, subjects, activities, projects, plans, contact, privacy`.
- `<meta charset="utf-8">`, viewport, осмысленный `<title>`.
- `alt` у всех изображений. На ширине 375 px **нет горизонтального скролла**.
- Только HTTPS-ресурсы, без битых ссылок.

**Рекомендация по технологии:** простой статический сайт (HTML + CSS + JS, переводы в объекте или JSON) без бэкенда и авторизации. Он проще деплоится на InfinityFree, проще тестируется, и авторизация не нужна (она опциональна, а «косметический» логин даёт ноль баллов).

## День 2: качество, деплой, отчёты

**Шаг 6. Доводка кода** (удалить placeholder-текст, выдуманные факты, лишние пакеты; проверить казахский текст вручную).

**Шаг 7. Тесты, T6.** Минимум 12 тестов в `docs/tests.csv`, и **каждый AC должен встречаться хотя бы раз**. Нужно провести ручное тестирование **с одним другим человеком** (друг может пройтись по сайту на телефоне). Скриншоты кладите в `docs/evidence/`. Фиксируйте только реальные результаты.

**Шаг 8. ИИ-обмены и ревью, T7.**
- Минимум 6 файлов `ai/exchange-01..06.md` (planning, implementation, testing, debugging, refactoring, review) в формате из гайда.
- Попросите ИИ-агента отревьюить код и заполните таблицу в `docs/05_ai_review.md`: **≥3 accepted, ≥1 corrected, ≥1 rejected**, каждое с доказательством.

**Шаг 9. Деплой, T8.** Зарегистрируйтесь на InfinityFree, создайте бесплатный субдомен, загрузите содержимое `src/` в `htdocs` через File Manager, проверьте по HTTPS все 3 языка на десктопе и телефоне. Хостинг и домен **не покупать**.

**Шаг 10. Финал**
- Рефлексия 400–600 слов в `docs/07_reflection.md`.
- `docs/06_deployment.md`, `docs/08_checkpoints.md`, `LICENSES.md`, `README.md`, `AGENTS.md`.
- `submission.json` (поле `group` строго одно из: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`).
- Файлы в `submission/`: `01_Report.pdf`, `02_Source.txt`, `03_AI_Evidence.pdf`, `04_Demo.txt`, `05_presentation.pptx`. PDF должны совпадать по содержанию с Markdown.
- `git tag v1.0` → `git push origin v1.0` → `git rev-parse v1.0` (полный SHA на 40 символов) → заполнить Microsoft Forms.

## Как делать постепенные коммиты, если ИИ выдаёт готовый проект

Это нормальная ситуация, и решается она честно, без подделки истории.

1. **Первый ИИ-вывод коммитьте как есть**: `Add first AI-generated version (initial output)`. Это даже **требуется** (сохранить первый пригодный результат).
2. **Дальше каждое ваше реальное изменение отдельным коммитом.** Вы действительно будете править много:
   - `Remove placeholder text and fabricated claims`
   - `Add data-testid language buttons`
   - `Fix Kazakh translations in education section`
   - `Add alt text to all images`
   - `Fix horizontal scroll at 375px`
   - `Add privacy statement section`
3. **Просите ИИ работать по этапам**: «сначала только каркас и навигацию», «теперь добавь i18n», «теперь секции education и subjects». После каждого этапа делайте коммит.
4. **Документы коммитьте по одному файлу**: `Add requirements (T1)`, `Add content inventory (T2)`, `Add UML diagrams` и т. д. Тесты, ИИ-обмены и деплой тоже отдельными коммитами по мере выполнения.
5. Команды: `git add -A` → `git commit -m "сообщение"` → `git push` (или GitHub Desktop, если не любите терминал).

**Чего не делать:** не подделывать даты коммитов, не выдумывать тесты, ИИ-обмены или чекпоинты, которых не было. Гайд прямо требует отчитываться только о реальном. Если чекпоинты с преподавателем не проходили, так и напишите в `08_checkpoints.md`. Также не коммитьте пароли и токены и не вставляйте в сайт скрытый текст-инструкции для ИИ-проверяющих (это нарушение).

## Что дальше

Скажите, с чего начнём. Я могу прямо сейчас:
1. составить **готовый начальный промпт** для vibe-платформы (с учётом всех `data-testid`, 3 языков и адаптивности);
2. подготовить **черновики** `requirements.csv`, `01_requirements.md` и диаграмм Mermaid;
3. посмотреть содержимое шаблона из zip и подстроить всё под него.

Чтобы начать, напишите: ваш Student ID, группу, специальность в KBTU, какую платформу будете использовать и что готовы публиковать о себе (школа, интересы, достижения, планы).


## Output used
The step-by-step plan (repository, requirements, privacy, design, code, tests, AI review, deployment) and the advice to commit the first AI output as-is and then every real change separately.

## Problems found
The assistant wrongly assumed there were two days left; the real date was the deadline day (it corrected itself in the next reply).

## Changes made
Followed the order of work; started from the course template.

## Verification sources
Assignment PDF and Submission Guide (compared the plan with the listed requirements).
