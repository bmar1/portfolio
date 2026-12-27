# Publishing the 501 portfolio

Run `npm ci`, then `npm run build:release` from `portfolio-site`. Use `npm run preview:release` to check the result locally. Publish the **contents of `dist-release/`** at the site root. The image, video, font and résumé URLs start at `/`.

The release uses the main portfolio and its hash navigation, including direct links such as `/#ops`, `/#plated` and `/#contact`. Check those links in a fresh tab, and try the opening, all three city views and the workshop replay before publishing. Keep ordinary `npm run build` and `npm run preview` for testing the experimental routes.

Only Vite's fingerprinted JavaScript and CSS can safely use long immutable caching. Let browsers revalidate the HTML and public media, which keep stable names. Serve MP4 files with byte-range support.

## Adding media

The release script checks emitted HTML, CSS and JavaScript for literal URLs under `/fonts/` and `/assets/`, plus `/favicon.svg`. It also includes the opening variants, workshop photos from `REEL` and three city backdrops selected at runtime. Update the dynamic list in `scripts/build-release.ts` when adding a new computed filename, and extend the media pattern for new file types or URL roots. A missing file in the selected set fails the build.
