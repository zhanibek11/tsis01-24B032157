# AI workflow and agentic review

## Context given to the agent
Requirements (`docs/requirements.csv`), `AGENTS.md`, repository map from `README.md`, the files `src/index.html`, `src/assets/js/app.js`, `i18n.js`, `style.css`, the assignment PDF (TSIS #01) and four photos.

## Review findings
| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Build the lightbox with focus trap, Esc, arrow keys and focus restore | Accepted | Needed for NFR-03 (keyboard operable) | `gallery.js`; T-14d, T-14m |
| R-02 | Crop Instagram arrows and a passer-by out of the photos and strip metadata | Accepted | Privacy (NFR-04) and clean look | `assets/img/moments/`; T-18 |
| R-03 | Confirm the source/licence of `pacino.jpg` or replace it with a Wikimedia Commons image | Partly accepted | The author added the source page (rbc.ru) to `LICENSES.md`, but the page states no licence, so the copyright risk remains (medium); the author keeps the photo and removes it on request | `LICENSES.md` row for `pacino.jpg`; `02_content_privacy.md` |
| R-04 | Use the `hidden` attribute to hide buttons | Corrected | The agent's first version was wrong: `.btn` set `display` and overrode `hidden`; a test caught it and a global `[hidden]` rule fixed it | `style.css`; defect D-01 |
| R-05 | Add a gallery library (lightGallery/Swiper) from a CDN | Rejected | Breaks CSP `script-src 'self'`, adds a dependency (NFR-07) and external requests (NFR-05) | design decision D-05 in `03_design.md` |
| R-06 | Add a "Guess the city" quiz as an interactive element | Rejected (by the author) | The city names were already visible in the gallery captions above the quiz, so there was nothing to guess; replaced by an interactive travel map where a click on a city shows the photo from that city | commit "replace quiz with travel map"; AC-20, T-15 |
| R-07 | Remove the empty `<img src="" alt="">` from the lightbox and create it only when the viewer opens | Accepted | An empty image reference and empty alt text are an accessibility and validity defect (NFR-03) | `gallery.js`, `index.html`; defect D-06; T-16d |
| R-08 | Recompress the photos to at most 800 px to get under 2 MB | Accepted | NFR-06 was failing (2308 KB); no visible loss on the page | `src/assets/img/`; T-19 |
| R-09 | Move the test scripts into `docs/evidence/tests/` and delete the extra top-level `tests/` folder | Accepted | The submission guide allows only the listed top-level folders | `docs/evidence/tests/` |


Other observations (not decided, low risk): the e-mail address is readable in the HTML source (spam risk, low); the public README contains the student ID (the repository name already does, check the course rules).
