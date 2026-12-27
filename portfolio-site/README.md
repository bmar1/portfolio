# Bilal Umar · 501 Queen

The production page opens with a short, silent train ride. The illustrated name becomes the page heading over City Center. Experience keeps the district map, Projects uses interactive billboards, Community begins with the AWS group, and Contact offers a holocall with direct links.

## Develop

Use Node.js 24 and npm. From this folder run the following.

```sh
npm ci
npm run dev
```

To check the production output locally, run the following.

```sh
npm run build:release
npm run preview:release
```

The publish directory is **dist-release**. Its contents belong at the root of the domain. See [the release guide](scripts/RELEASE.md) for hosting and cache details. The standard `npm run build` includes the older lab routes for development and regression testing.

## Test

```sh
npm run lint
npm run check
npx playwright install chromium
npm run build
PLAYWRIGHT_PREVIEW=1 npm test -- --workers=1
```

The browser suite includes the lab routes. Use the normal build for this suite. Running one browser worker helps when checking the short time window during the opening. The film is designed to give way to a usable still hero if decoding is too slow.

## Review the journey

- On first load the film hands off to the live heading at 3.25 seconds. Replay intro starts it again from City Center. The optional `?reveal=glass` cut has a faster handoff.
- A deep link such as `/#experience`, `/#ops`, `/#plated` or `/#contact` bypasses the opening. Motion off, the system reduced-motion preference, and Data Saver also skip autoplay.
- Tab to a stop and use Left or Right to move between City Center, Japantown and Toronto. The selection changes the view behind Projects. The district map remains linked to the work history.
- Choose a contact topic to set the email subject. Selecting a topic does not send anything, request a microphone or make a call. The terminal is optional.

## Edit the work

- Facts, links and copy live in `src/content/`. The section components are in `src/sections/`.
- The train and title transfer are in `src/components/Plaza.tsx` and `src/styles/plaza.css`. The background movie, route selection and keyboard controls are in `src/sections/Hero.tsx`. The new local light reflections are in `src/styles/japantown.css`.
- The hero movie is `public/assets/express/window.mp4`. Its first frame supplies `window.webp` and the centered phone crop `window-portrait.webp`. Keep these three in sync when replacing the movie. The city backdrop and opening ride are separate.
- Design decisions and optional shot briefs live in `docs/501-v1/` at the repository root.

This is an independent fan portfolio. Night City and Cyberpunk 2077 belong to CD PROJEKT RED. Photographic credits are in the site footer.
