# Story kit for Peakflo

A job sample by Dhruv Paleja for Peakflo's Marketing Intern role. Not Peakflo's website and not affiliated with Peakflo.

Pick one of 15 customer stories already published on blog.peakflo.co and the kit lays out:

- a five-slide carousel (1080 × 1350), drawn on a canvas in the browser and saved as PNGs
- a LinkedIn post, an Instagram caption and a newsletter blurb
- a short note asking the quoted customer for a G2 review

Every number, quote, name and title comes from the published story, unchanged. `test/kit.test.js` fails the build if a draft uses a number that isn't in its story, if a quote is cut mid-sentence, or if a channel rule breaks (no links in Instagram captions, newsletter blurb under 90 words).

```
npm install
npm test
npm run dev
```

- `kit/stories.js`: the 15 stories, copied from Peakflo's public pages
- `kit/build.js`: turns a story into the drafts
- `src/slides.js`: draws the carousel slides
