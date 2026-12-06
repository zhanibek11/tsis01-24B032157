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
| Gallery photos Istanbul (towers) and San Francisco (Union Square), car photo | n/a | Author's own phone photos (resized, metadata removed) | Author |
| Portrait photo `src/assets/img/portrait.jpg` | n/a | Photo taken by a friend/relative, supplied by the author | Author (confirm photographer's permission) |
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
| Car photo (Mercedes-Benz E550, bought for $1,530) | public | Licence plate blurred before upload because a plate identifies a vehicle and its owner; price is a deliberate personal detail |
| Passers-by in the Istanbul and San Francisco photos | public | Incidental, small, no one is the subject; if a person asks for removal the photo is removed |
| Photo of Al Pacino | public | Public figure; copyright of the photo must be checked |
| YouTube videos, Instagram, GitHub project link | public | Author's own public profiles |
| Email | public | Offered through a mailto button |
| Grades, GPA, transcript | omitted | Forbidden by the assignment |
| Date of birth, student ID | omitted | Personal identifiers |
| Phone, home address | omitted | Forbidden by the assignment |
| Hosting/GitHub credentials | private | Never in the repository |

## Permissions
- No other person is named or shown. If the photo shows other people in the original, it is cropped to the author only.
- The photographer's consent for the portrait must be confirmed by the author (to do before launch).
- The two YouTube videos are the author's own.
- The photo of Al Pacino is a third-party image: before launch the author must confirm its source and licence, or replace it with an image licensed for reuse (for example from Wikimedia Commons with its credit). Until then the risk is recorded as open.
- The father is mentioned only in one general sentence; the author confirms that his father agrees.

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
A "Write me an email" button that opens a Gmail compose page over HTTPS (the author's address is in the link), a "Copy email address" button and a `mailto:` link as a fallback, and links to Instagram, YouTube and GitHub. No contact form and no storage of visitor data, so no personal data of visitors is processed.

## Update 6 Dec 2026 (iteration 2)
- The first version relied on `mailto:` only; testing showed that on a computer without a mail app the browser opens and nothing happens. Fixed by web-mail link plus copy button (AC-20, AC-21).
- Third-party service involved: Gmail compose page is opened only if the visitor clicks; no data is sent by the site itself.
