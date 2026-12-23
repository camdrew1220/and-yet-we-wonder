# And Yet We Wonder

An original wordless short in preproduction. The planned film runs **02:36**. **First Light** is a separate 16-second orbital camera and sound study.

[Creative direction and title choices](docs/direction.md) · [42-shot storyboard](docs/storyboard.md) · [Acquisition, rights and finishing](docs/production.md) · [Credits](public/ATTRIBUTION.txt)

![Website artwork for And Yet We Wonder](public/art/dawn.webp)

## Run the project

Use Node.js 24.2 or newer in the 24.x line, with npm. The web-ready media is included. The first Studio or render run may need to obtain a compatible browser.

~~~sh
npm ci
npm test
npm run dev
~~~

Choose **Play preview** to watch the study with its score. Background ambience is a separate opt-in loop and stops when the player opens. Select a chapter for its camera and sound directions, or open **View storyboard** for the entire plan.

| Command | Result |
| --- | --- |
| `npm run studio` | Inspect the FirstLight composition in Remotion Studio. |
| `npm run render` | Export out/first-light.mp4 with H.264 picture and AAC sound. |
| `npm run render -- --browser-executable=/usr/bin/chromium` | Use an existing Linux Chromium installation. |
| `npm run board` | Regenerate docs/storyboard.md after editing src/story.ts. |
| `npm test` | Check timing, board synchronization and the hashes of the reviewed media. |
| `npm run build` | Type-check and build the static site with bundled license notices in dist/. |
| `npm run preview` | Serve the production build locally. |

## Map

- src/main.tsx and src/site.css contain the responsive site, chapter reader, credits and theater.
- src/film/FirstLight.tsx holds the shared composition. src/film/index.tsx registers it only for Studio and export.
- src/story.ts is the edit list. The website and generated storyboard use the same times.
- public/ contains only web derivatives, notices and illustrations. docs/media.json records their hashes.
- scripts/ contains the original plate renderer, score synthesis, board generator and verification tests. The optional plate workflow is in [production](docs/production.md).
- .github/workflows/pages.yml publishes the static bundle on manual dispatch.

## Deployment

On GitHub, put the workflow on the default branch. Under Settings → Pages select GitHub Actions, then run **Publish film site** under Actions for the reviewed revision. The workflow runs tests and uploads only dist/. Vite uses relative paths, including under /and-yet-we-wonder/. No login, server, API key or paid service is required for viewers. Hosting is subject to GitHub Pages availability and quotas. This repository does not trigger a deployment on push.

The [Remotion 4 license](https://www.remotion.dev/license) covers individuals, nonprofits, evaluation and for-profit teams of up to three employees under its free terms. Larger commercial organizations should review the company license before production. This concerns the producer. Keep the bundled notices and media credits with any distribution.

The current plate uses NASA-derived imagery from scientific packages. The public ledger records the verified package terms and the remaining source-page checks. No future archive footage or orchestral recording is cleared by this prototype.
