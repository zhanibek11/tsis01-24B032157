# Reflection (400-600 words)

> DRAFT written on 6 Dec 2026 from the real repository history. Read it, change anything that is not true for you, and fill the two [ADD] places. Remove this note before submitting.

## From first prompt to launch

I started this project the way the assignment asks: before generating any code I wrote the requirements baseline, the content and privacy classification, the sitemap and the design decisions. My first prompt to Claude described a static, three-language personal website with sections for education, subjects, activities, projects, plans and contact, and it listed the privacy rules and the checker markers that must exist. The first usable output was already a working one-page site, but it was only a baseline. The site then grew in three iterations: an animated background and theme switch, an Inspiration section, and finally a Moments gallery with a lightbox, a country filter and an interactive travel map. My first interactive idea was a "Guess the city" quiz, but I rejected it myself because the city names were already written on the photos above it; the map, where a click on a city shows my photo from there, fits the site much better.

The most important thing I learned is that the AI output is a draft that I have to own. The generated text contained claims I had to check against my real life, so only facts I supplied stayed on the site. For the gallery I asked the assistant to look at my photos and describe them. It correctly recognised well-known places such as Times Square and the Wrigley Building, but the descriptions were inferences from what is visible, so I checked every city and rewrote the wording where it did not sound like me. The screenshots I had saved also contained Instagram interface buttons and a stranger in one frame, so I cropped them, removed metadata and recorded the sources in LICENSES.md.

## What I verified

What I verified: With Claude's help I wrote and ran automated Playwright checks for the language switch, the filter, the lightbox, the travel map, image loading, alt text, console errors and the Content-Security-Policy, at 1280 px and at 375 px. They found one real defect in the AI-generated code: a button with the hidden attribute stayed visible because a CSS display rule overrode it. I fixed it with a global rule. On the first deployment my main portrait did not load while the other images did, so I added an image-loading check; the cause was [ADD: what you found, e.g. the file was missing after upload]. I also checked horizontal scroll, image metadata, total size and secrets. In the agentic review I accepted suggestions that improved accessibility and privacy, corrected one wrong suggestion and rejected the idea of adding a gallery library, because it would break my security policy and add an unnecessary dependency. [ADD: result of the manual test with another person, and your Lighthouse score.]

## Remaining limitations

Remaining limitations: translations are written with AI help and reviewed by me, but a second native speaker should still read the Kazakh text. The language switch needs JavaScript, so search engines mostly see the English fallback. The photo of the actor is a third-party image whose licence I still have to confirm or replace. [ADD: public URL, launch date, final commit, and anything you noticed on the deployed site.]

## Next improvement

Next improvement: replace the third-party photo with a properly licensed one, add real project screenshots, test with more users, and consider separate pages for each language so that every language can be indexed.
