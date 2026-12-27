# Staying aboard the 501

## Recommendation
Use Signature for the first visit. The red stripe passes, a light on the wet window draws Bilal’s name and the same lettering becomes the heading. A reader who skips the shot still sees the train window, the city and the name together. The quickest route to work is always the Experience link in the header.

The previous version took 5.05 seconds to settle. Signature takes 3.25 seconds, a reduction of 1.80 seconds. Glass takes 2.875 seconds. The review movies include another 4.79 seconds to show how the city behaves after the controls arrive. That hold is part of the review recording only.

## What changed and what else I considered

| Decision | Other options considered | Why I chose it |
| --- | --- | --- |
| Stay inside the same carriage. | Cut to a wide postcard skyline, push out through the glass or step onto a platform. | The previous cut lost the rain, scale and reflections all at once. The same viewpoint lets the intro lead straight into the portfolio. |
| Keep the 501 sign, moving passengers and one brief tower takeover. | Open on the name, repeat both train passes or use a street montage. | These three clues establish the place and the person in the first second. |
| Compress the middle of the pass most. | Speed up all eight seconds equally or trim the final title hold. | The row of windows has the most repetition. Let the light and hand lettering stay readable. |
| Use the original signature as the default. | Introduce a different typeface, put the name on an ad or use only the initials. | The title was already the strongest personal detail. Its cyan edges can carry a moving reflection. |
| Test an intact silhouette in Glass. | Use an all-black title on a flashing panel, a long glitch effect or another draw-on. | A short pink and cyan echo clears quickly. The text grows slightly where it will finish, without crossing the city. |
| Keep a 625 ms handoff to real text and controls. | Cut directly to a smaller mark, keep a second title, or hold the previous 1.05-second movement. | A measured match between the last video frame and the heading lets the eye follow one object. Both versions settle before the next action. |
| Keep the desktop title large, up to 61% of viewport width, with the role close below. | Retain the former 44% width, fill the entire viewport or break the name across the central tower. | The name stays dominant and the right-hand tower gets its own silhouette. |
| Remove the former skyline completely from City Center. | Reflect the high-resolution city faintly in the new glass, or layer a train drawing in front. | The first review caught an extra face behind the type and a double skyline on mobile. One clean plate reads as a real place. |
| Use blue shadows, pink signage, cyan glints and warm cabin windows. | A red expansion-themed grade, cyan everywhere or a monochrome title plate. | The base-game colors preserve the distinction between people inside and the cold city outside. |
| Let the tower cycle from pink to the stacked BU and back. | Loop the foreground train, use a still or continuously zoom the camera. | The tower turns into a second moment of recognition. The role, actions and navigation stay still. |
| Settle into an eight-second silent loop. | Commission another generation immediately, use a full-screen shader or replay the arrival. | Reusing the supplied footage made the idea testable without spending credits. There is one cinematic entrance per browsing session. |
| Give the phone its own tracked crop for the intro, then move the tower above the name. | Scale down the desktop composition, center-crop the whole opening or put text across the billboard. | A reader can still see the location and use both main actions at phone size. |
| Keep the role and proof in ordinary, live text. | Encode everything in the film, use randomized terminal characters for the city or wait for a click to expose the work. | The location and the result at Ontario Public Service are legible and selectable on arrival. |
| Put the three stops together in a bottom line and keep Replay separate. | Float another district callout, show an illustrated train or put the selector in a menu. | This keeps the existing destinations discoverable and gives the window room. The selected destination is announced for screen readers. |
| Use one on-demand movie at a time. | Preload both cuts, play the background underneath the intro or load videos for every visitor. | A still matches the moving first frame. Reduced motion, data saving and deep links can bypass both video requests. The loop pauses when the hero leaves view. |
| Use street-level movement in Japantown and the physical terminal in Contact if new clips are made. | Cut all three environments into the opener or assign a random hero each visit. | Each shot would have a clear purpose. The trip stays short, and the contact interaction keeps its own setting. |
| Keep the alternative selectable on the same branch. | Build two diverging copies of the portfolio or randomly split visitors. | A query switch keeps both cuts on identical page code. The preceding approved version remains on its original branch. |

## Research and review

See [the opening breakdown](Opening.md) for timing and source links. The study separates the game intro, the later interactive title screen and the post-prologue title. No game footage, logo or audio was imported.

The independent reviewer picked Signature after comparing the rendered frames. On desktop the role and buttons are readable by roughly frame 73 of 78. On the phone the heading matches the final title almost exactly at frames 62 and 63. Glass saves nine frames but brings the name in as the carriage is still leaving.

## Current limits

The hero is a composited loop made from the beginning of the supplied 1280 × 720 clip. The underlying source moves gently forward and backward, with independently animated traffic lights, a distant beacon, a passing reflection and a tracked sign. Repeated small movements and softer tower detail can show on large displays. Spend the next generation on an uninterrupted, higher-resolution hold of the window if available.

The production site gates motion by preference, tab visibility and hero visibility. The comparison clips are silent Chromium captures sampled at 24 fps with Playwright. They show the intended motion and timing. Live device decoding and download speed can vary.

## Verification

The 57 Chromium tests covered the intro, fallback, hash navigation, city switching, project stories, experience map, keyboard navigation, contact flow, small-screen layouts and lab routes. An early run found that the header left a sliver of the hero visible on an Experience deep link. Requiring one fifth of the hero to be visible fixed that unnecessary video request. A separate layout check caught the long system motion label crowding the phone header, so the disabled button drops its decorative icon at narrow widths.

## Viewing the branch

Run the site normally for Signature. For Glass open `/?reveal=glass`. The session remembers when an opening has played. Use Replay intro to see the selected version again. The existing district map, project stories and contact flow remain intact. The terminal and street shots are prompt concepts, ready for a separate generation.
