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
| Portrait photo `src/assets/img/portrait.jpg` | n/a | Photo taken by a friend/relative, supplied by the author | Author (confirm photographer's permission) |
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
A "Write to me" button with `mailto:` and links to Instagram, YouTube and GitHub. No contact form and no storage of visitor data, so no personal data of visitors is processed.

## Update: Moments gallery (iteration 3)
- Photos were cropped and re-encoded (EXIF/GPS removed, 900 px wide). In the Los Angeles photo the left part with a passer-by was cropped out; in the New York photo the people are small crowd figures seen from behind. Nobody else is named.
- Captions state only what is visible (place, scene). The author must confirm that the cities are correct and that the wording is his own.
- To do before launch: confirm with the photographers that they agree with publication, and replace the processed screenshots by the original photo files if available.
- New risk: AI-inferred place names. Control: the author verified each place against his own travel history.
