# And Yet We Wonder

**A Point of Light** is the current 34-second photographic proof for private review. The proposed wordless film remains in preproduction at 2:36. The full film has not been assembled.

[Watch the MP4](public/media/proof.mp4) · [Treatment and score](docs/direction.md) · [47-cue storyboard](docs/storyboard.md) · [Asset credits](public/ATTRIBUTION.txt) · [Missing originals and permissions](docs/acquisition.md)

![The Whirlpool Galaxy, NASA, ESA, S. Beckwith and the Hubble Heritage Team](public/art/whirlpool.webp)

## Run the project

Use Node.js 24.2 or later in the 24.x line and npm.

~~~sh
npm ci
npm test
npm run dev
~~~

Use **Play preview** to hear the temporary score with the picture. The optional background music stops when the player opens. Each chapter opens its camera and sound directions. The full storyboard follows the proposed short, separate from the proof.

| Command | Result |
| --- | --- |
| `npm run build` | Type-check and build the site and license notices in dist/. |
| `npm run preview` | Serve the static build locally. |
| `npm run offline` | Build out/review.html with the film, fonts and credits embedded. |
| `npm run studio` | Inspect the review master in Remotion Studio. |
| `npm run render` | Re-encode the review frames from the Remotion composition to out/point-of-light-review.mp4. |
| `npm run board` | Regenerate docs/storyboard.md from src/story.ts. |
| `npm test` | Validate timing, board synchronization and web asset integrity. |

The first Studio or render session may need a compatible browser. Pass `-- --browser-executable=/usr/bin/chromium` to the render command for a local Linux installation. For a first-generation export, use [the editorial workflow](docs/production.md). The Remotion composition plays the same finished mix and picture as the site.

## Review and distribution

The site is static and self-contained. React, TypeScript, Vite and the Remotion Player run with local assets. Relative URLs support GitHub Pages project paths. There is no viewer login, API key or runtime backend.

Review the [item ledger](public/ATTRIBUTION.txt) before redistribution. The proof uses real material sourced through mirrors. Several clips are lower-resolution proxies. The shell adaptation is CC BY-SA 3.0. Confirm the scope of ShareAlike or replace the plate before public release. Hold the manual workflow at .github/workflows/pages.yml until review. It tests the selected revision and uploads only dist/ when dispatched. Nothing deploys on push.

The [Remotion license](https://www.remotion.dev/license) covers individual creators, nonprofits, evaluation and eligible small companies under its free terms. Larger commercial producers should review company licensing. Preserve the font and software notices.
