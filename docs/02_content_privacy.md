# Content, privacy and ethics

## Content inventory (kk, ru, en)
All essential text exists in three languages (kk / ru / en) in `src/assets/js/i18n.js`.

| Item | Languages | Source | Owner |
| --- | --- | --- | --- |
| Name: Kuanysh Zhanibek / Куаныш Жанибек / Қуаныш Жәнібек | kk, ru, en | Author | Author |
| Intro text | kk, ru, en | Written by the author's facts with Claude's wording help; reviewed by the author | Author |
| Education text (KBTU, Daryn, School No. 10) | kk, ru, en | Author | Author |
| Course names (no grades) | kk, ru, en | Author's KBTU transcript (names only) | Author |
| Activities (swimming, football, boxing, travel, YouTube) | kk, ru, en | Author | Author |
| Projects text (Qazaq Rent, YouTube videos) | kk, ru, en | Author's description | Author |
| Plans text | kk, ru, en | Author | Author |
| Inspiration story (3 scenes) | kk, ru, en | Author's own words, wording by Claude | Author |
| Photo of the actor Al Pacino `src/assets/img/pacino.jpg` | n/a | Image supplied by the author; original source and licence TO BE CONFIRMED by the author (see LICENSES.md) | Unknown / copyright holder of the photo |
| Portrait photo `src/assets/img/portrait.jpg` | n/a | Personal photo of the author; the author gives permission for its publication | Author |
| Photos Istanbul (towers), San Francisco (Union Square) and the car photo `src/assets/img/moments/` | kk, ru, en (captions and alt text) | Author's own phone photos (resized, metadata removed, licence plates blurred) | Author |
| Moments photos `src/assets/img/moments/*.jpg` (New York, Chicago, Los Angeles, Miami, Istanbul) | kk, ru, en (captions and alt text) | Author's personal travel photos; captions written from what is visible in each photo | Author (confirm who pressed the shutter for the photos where the author is in the frame) |
| Icons | n/a | Inline SVG drawn for this project | Author / project code |
| Fonts | n/a | System font stack (no external fonts) | n/a |

## Public / private / omitted
| Detail | Class | Reason |
| --- | --- | --- |
| Full name in three languages | public | Needed for identity of the site |
| Portrait photo (metadata removed) | public | Chosen by the author, ordinary setting |
| KBTU, Information Systems, year 3 | public | Required content |
| Daryn school (graduated 2024), School No. 10 Aktau (2013-2019) | public | Required content |
| City Aktau | public | Coarse location only |
| Course names | public | Required content |
| Swimming: 2nd place, city competition 2018 (30 m); football in club "Kaspiy" 2017-2019; boxing ~1 year | public | Achievements and activities |
| Visited countries/cities (Turkey: Istanbul; Russia: Moscow, Saint Petersburg; USA cities) | public | Interests; no dates or addresses |
| Mention that the actor reminds the author of his father | public | One short sentence, no name and no personal details of the father; the author should be comfortable with it and have his father's agreement |
| Moments photos (5 travel photos, metadata removed, cropped) | public | Chosen by the author; no exact location beyond the city; Instagram interface buttons and a passer-by were cropped out |
| Car photo (Mercedes-Benz E550, bought for 1,530 USD) | public | Licence plate blurred before upload because a plate identifies a vehicle and its owner; the price is a deliberate personal detail |
| Passers-by in the Istanbul and San Francisco photos | public | Small incidental figures, nobody is the subject; the photo is removed on request |
| Photo of Al Pacino | public | Public figure; third-party photo, source linked in `LICENSES.md`; licence not stated by the source (residual risk, see below) |
| YouTube videos, Instagram, GitHub project link | public | Author's own public profiles |
| Email | public | Offered through a web-mail button, a copy-address button and a mailto link |
| Grades, GPA, transcript | omitted | Forbidden by the assignment |
| Date of birth, student ID | omitted | Personal identifiers |
| Phone, home address | omitted | Forbidden by the assignment |
| Hosting/GitHub credentials | private | Never in the repository |

## Permissions
- No other person is named or shown. If the photo shows other people in the original, it is cropped to the author only.
- The portrait is the author's own photo and he gives permission (stated on 6 Dec 2026).
- The two YouTube videos are the author's own.
- The photo of Al Pacino is a third-party image. Its source page is credited in `LICENSES.md`; the source does not state a licence and the author notes that it is freely accessible. Residual risk: medium. If the rights holder objects, the photo is removed or replaced with an image from Wikimedia Commons.
- The father is mentioned only in one general sentence (no name, no details). The author is responsible for that sentence; if his father objects, it is removed (`insp.s2.text` in `i18n.js`).

## Risk assessment: oversharing, copyright, false claims, bias, account security
| Risk | Level | Control |
| --- | --- | --- |
| Oversharing | Medium | Classification above; photo EXIF/GPS removed; no exact dates of birth |
| Copyright | Medium | Own photo, own SVG icons, system fonts, own videos; the Al Pacino photo is third-party and its licence must be confirmed; every reused item in `LICENSES.md` |
| False claims | Medium | Only author-supplied facts; "second place" stated exactly as given; no invented ranks, awards or grades |
| Bias in generated text | Low | Neutral wording; translations reviewed by the author, especially Kazakh |
| Account security | Medium | 2FA on GitHub and InfinityFree; no passwords in the repository or in the submission; FTP/credentials stay outside Git |
| Spam via public email | Low | Email only behind a mailto button; no address in the visible text |

## Contact method
A "Write me an email" button that opens a Gmail compose page over HTTPS in a new tab (the address is part of the link), a "Copy email address" button, a `mailto:` link as a fallback, and links to Instagram, YouTube and GitHub. No contact form and no storage of visitor data, so no personal data of visitors is processed.

## Update: Moments gallery (iteration 3)
- Photos were cropped and re-encoded (EXIF/GPS removed, 900 px wide). In the Los Angeles photo the left part with a passer-by was cropped out; in the New York photo the people are small crowd figures seen from behind. Nobody else is named.
- Captions state only what is visible (place, scene). The author must confirm that the cities are correct and that the wording is his own.
- Photographer consent: the Moments photos are the author's personal photos; the two small crowd scenes show no identifiable subject.
- New risk: AI-inferred place names. Control: the author verified each place against his own travel history.

## Update: car section and contact (iteration 3, 6 Dec 2026)
- Licence plates are unreadable in all published photos (Gaussian blur applied to the original before resizing; the original files are not in the repository).
- The e-mail address is intentionally public (the author chose it). Testing showed that `mailto:` alone does nothing without a mail app, so the contact section now offers web mail, copy and mailto. The Gmail page opens only when the visitor clicks; the site itself sends and stores nothing.
- The engine sound is synthesised in the browser (Web Audio API). No audio file is stored and nothing is recorded from the visitor.
