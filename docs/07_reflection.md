# Reflection (400-600 words)

## From first prompt to launch

I started the way the assignment asks: before any code I wrote the requirements baseline, the content and privacy classification, the sitemap and the design decisions. My first prompt to Claude described a static three-language personal website with the sections education, subjects, activities, projects, plans and contact, and listed the privacy rules and the checker markers. The first output was a working one-page site. It then grew in three iterations: an animated background and theme switch, an Inspiration section about Al Pacino, and a Moments gallery with a lightbox, a country filter and an interactive travel map. Later I added a section about my first car, a Mercedes E550 bought in California, with a synthesised engine sound. My first interactive idea, a "Guess the city" quiz, I rejected myself because the city names were already visible on the photos; the map fits the site better.

AI output is a draft that I have to own. The generated text contained claims that I checked against my real life, so only facts I supplied stayed on the site. The assistant recognised places in my photos, but those descriptions were inferences, so I checked every city. Screenshots contained interface buttons and a stranger, so the photos were cropped, metadata was removed and the licence plate of the car was blurred. Sources are listed in LICENSES.md.

## What I verified

Playwright checks, written and run with Claude, cover the language switch, filter, lightbox, map, car and contact buttons, image loading, alt text, console errors, the security policy, keyboard focus and the 375 px layout. They found real defects in generated code: a hidden button stayed visible, the lightbox had an empty image tag, the page was over the 2 MB limit, and the requirement numbers did not match the test numbers. I also found that the mailto button did nothing on a computer without a mail program, so I added a Gmail link and a copy button. On the first deployment my portrait did not load while other images did. Uploading it again fixed it, but I did not record the cause. A friend tried the site on her phone and said everything works; that is informal feedback, not a real usability test.

## Remaining limitations

No checkpoint with the teacher took place, so nobody else reviewed my decisions. The Kazakh text was written with AI help and reviewed only by me. The photo of the actor is a third-party image whose source page states no licence. The language switch needs JavaScript. I did not test Firefox, Safari or Lighthouse, and the automated tests were run by the assistant on a local copy, not on my own machine. The free hosting may show a short check page to first-time visitors.

## Next improvement

Ask a native speaker to read the Kazakh text, replace the third-party photo with a licensed one, run Lighthouse and test in more browsers, and arrange real teacher checkpoints and a recorded test with several users.
