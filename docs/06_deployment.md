# Deployment and launch

## Hosting platforms (all must use HTTPS)
InfinityFree (free static hosting, upload of the content of `src/` into `htdocs`). The address `https://24b032157.freedev.app/` is served over HTTPS. GitHub hosts the source code (public repository, HTTPS).

## Public URL
https://24b032157.freedev.app/

## Release tag
`v1.0` on the final commit of https://github.com/zhanibek11/tsis01-24B032157 . The full 40-character SHA is given in the submission form (`git rev-parse v1.0`).

## Launch date
First upload to InfinityFree: 6 December 2026. Final upload (files of the tagged commit) and tag `v1.0`: 6 December 2026, before the deadline of 23:59 (UTC+5).

## Screenshots
- `docs/evidence/deploy-desktop.png` (public URL on a computer)
- `docs/evidence/deploy-mobile.png` (public URL on a phone)

Taken by the author from the public URL after the final upload.

## Checks on hosted site
- HTTPS address opens; assets return HTTP 200; language buttons KK / RU / EN work and `<html lang>` changes; checked by the assistant through the built-in browser of the Claude desktop app on 6 Dec 2026 (T-26, T-27). That check was done on the first upload.
- First upload: the main portrait did not load while the other images did; fixed by uploading the file again (defect D-04, cause not recorded).
- A friend opened the site on her phone and reported that everything works (T-28); no further details were recorded.
- After the final upload the author repeats the check on the public URL and takes the two screenshots.

## Hosting limitations
- InfinityFree free hosting may show a short cookie/JavaScript check page (`?i=1`) to first-time visitors and automated clients; the site itself sets no cookies.
- Free hosting gives no guaranteed uptime and no server-side logs for the author.
- The site is static: language switching needs JavaScript; without it the English fallback text is shown.
- The Content-Security-Policy is set by a `<meta>` tag because the free plan does not allow custom HTTP headers.
