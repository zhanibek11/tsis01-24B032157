# Requirements baseline

Source of truth for IDs: `docs/requirements.csv` (FR-01..FR-13, NFR-01..NFR-08, US-01..US-09, AC-01..AC-14).

## Target audience
- Admissions committees of European master's programmes.
- Recruiters and internship supervisors.
- KBTU classmates and instructors.
- Friends and viewers of the author's YouTube channel.

## User goals
- Quickly understand who the author is, what he studies and what he has built.
- Read the content in Kazakh, Russian or English.
- Find a safe way to contact the author and open his projects.

## Scope
A static, responsive, three-language personal website of Kuanysh Zhanibek (KBTU, Information Systems, year 3).
Sections: intro, education, subjects, activities, moments (photo gallery + interactive travel map), inspiration, projects, plans, contact, privacy.
Hosting: InfinityFree free subdomain over HTTPS. No paid hosting or domain.

## Constraints
- Individual work; AI-assisted ("vibe-coded") with Claude, with the full dialogue preserved in `ai/`.
- Only free tools. Deadline: 6 December 2026, 23:59 (UTC+5).
- Public repository: no secrets and no private data.
- Automated checker markers: `data-testid` language buttons, `data-section` blocks, `<html lang>`, UTF-8, viewport, alt text.

## Risks
| Risk | Mitigation |
| --- | --- |
| Very short time before the deadline | Static site without backend; strict priority order (core first, effects second) |
| Incorrect Kazakh text | Self-review of every string; native speaker (the author) checks the deployed page |
| Oversharing of personal data | Classification in `02_content_privacy.md`; NFR-04 |
| Hosting limitations / downtime of InfinityFree | Backup of the source in GitHub; test after upload |
| AI-fabricated facts | Only facts supplied by the author are published; every claim reviewed |
| Heavy animation harming mobile performance | Particle count adapts to screen size; reduced-motion support |

## Exclusions
- Authentication and private area (optional in the assignment, not implemented: `has_auth = false`).
- Backend, database, contact form that stores data, analytics and cookies.
- Grades, GPA, transcript, date of birth, phone, home address, student ID.

## Backlog and iterations
| Priority | Item | Iteration |
| --- | --- | --- |
| 1 | FR-01, FR-02, FR-03..FR-10, all NFR except NFR-06 | 1 |
| 2 | FR-11 remember language, FR-12 animated background, FR-13 theme toggle, NFR-06 performance, FR-14, FR-15 | 2 |
| 3 | FR-16 Moments gallery with lightbox and filter, FR-17 interactive travel map with photos, FR-18 first-car section with engine simulator, FR-19 contact fallback (web mail, copy address) | 3 |

Iteration log (changes are recorded when they really happened; no teacher checkpoint took place, see `08_checkpoints.md`):
- Iteration 1: baseline written on 6 Dec 2026 before code generation.
- Iteration 2: effects and polish after the first working version. On 6 Dec 2026 the author asked for an extra "Inspiration" section (FR-14, US-10, AC-15, AC-16), more travel details (FR-15, AC-17) and a three-scene story format. Changes after teacher checkpoints: see `08_checkpoints.md` (only real events are recorded).
- Iteration 3: on 6 Dec 2026 the author asked for a photo gallery of favourite moments and interactive elements (FR-16, FR-17, US-11, US-12, AC-18..AC-21). A first idea, a "Guess the city" quiz, was rejected by the author because the city names were already visible in the gallery captions right above it, so it had no challenge; it was replaced by an interactive travel map where each city pin opens the author's photo from that city. A fifth photo (Miami) was added. Implemented without libraries (`gallery.js`, `travelmap.js`) to keep the CSP and NFR-07. Tests T-13..T-19 in `tests.csv`.
- Iteration 3 (continued), 6 Dec 2026: the author added a section about his first car and asked for an engine start sound (FR-18, US-13, AC-22, AC-23). While testing the first deployment, the e-mail button was found to do nothing on a computer without a mail application, so a web-mail link and a copy-address button were added (FR-19, US-14, AC-24, AC-25) and AC-09 was reworded. After the automated run, the requirement IDs were reconciled with `tests.csv` (AC-18..AC-21 stay with the gallery).
