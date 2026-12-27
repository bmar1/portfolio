# 501 Queen · V1

Signature keeps the 3.25-second timing. The city is now the only moving subject once the name settles. The portfolio runs from a night train to a district map, project billboards, the community reel and a holocall.

## Film and graphic design

| Choice | Other ideas considered | Reason |
| --- | --- | --- |
| Remove the BU overlay from both the opening tower and the repeating hero. Keep the full hand lettering. The final release uses a yellow tram in the header. | Remove the loop initials alone, rebrand a different ad or delete the header identity. | One introduction is enough. The tower briefly shows the original abstract yellow strokes in the arrival, then remains pink for the entire hero loop. |
| Maintain the 3.25-second Signature cut with the 625 ms handoff. | A generated connecting clip, a hard cut to a new camera or the shorter Glass reveal. | The carriage already hides the scene change. The existing name animation can work over different future exports without rendering the lettering again. |
| Hold the camera on the office towers. | A push through the window, a platform walk, rocking the camera or a second near train. | The skyline needs a stable frame. The passengers in the opening supply the foreground movement. |
| Put a small train on the lower viaduct for one pass, with white and red traffic moving in opposing lanes. | Static traffic and animated signs, a vehicle filling the glass or a long passing foreground column. | Both crops preserve this stretch of rail, directly below the tower. The cars continue through the join without reversing. |
| Preserve the purple grade and leave warm cabin light. | Lift the whole exposure, add heavy haze or use a red monochrome treatment. | Keeping blue-black recesses gives the windows depth and keeps the yellow name legible. |
| Finish at 1920 × 1080. | Use the lighter 720p version, simply stretch the clip or replace the whole skyline. | The 1080p version uses a larger working frame, restrained sharpening, projection of window bays and edge lights on the architecture, then downsampling. This is a local composite from a 720p source. A fresh, genuinely higher-detail take could improve fine structures and distant traffic. |
| Use an eight-second silent loop on demand. | Autoplay an additional movie under Signature or encode two versions of the same background. | The original separate portrait opening stays. The same wide city movie fits both hero crops, with separate stills for the motion-free view. |
| Supply a local clip tester with the portfolio composition. | Swap site files and rebuild after every Flow render, or choose a take outside the website. | It is easier to judge both the view behind the name and the first-to-last frame join with the controls in place. |
| Put Nest's actions directly under the diagram and label the resume in Contact. | Keep the instructions first, with the controls below, or use a generic download label. | The first action fits on the desktop viewport and readers can see what the PDF contains. |
| Leave all other opening studies on their own branches. | Combine paper textures, the portrait and the train opening in one page. | The train is the only entrance in the V1 release. |

## What the next shot should fix

The local composite adds motion to the main freeway and the lower train track. The aircraft and side street are mostly still. The aim for Flow is independently moving background traffic with crisp, stable architecture and no change in camera position. The site retains Bilal's original profile and visual assets. No generated text goes into the movie.

# From the window to the district map

The map keeps its current street layout and raised landmarks. The train route connects the updated hero to Experience.

| Decision | Alternative considered | Reason |
| --- | --- | --- |
| Let the navy window shadow carry into Experience. A thin line draws toward the selected district as the heading enters. | A second train wipe on scroll | Recruiters can jump straight to the jobs. Nothing needs to finish playing first. |
| Repeat the active district above the list and link the desktop job markers with the same solid and dashed line convention as the map. | A second map or permanent legend on phones | The current stop stays visible while the phone map is below the fold. Keeping the full column available helps long job descriptions fit. |
| Use a city-specific rooftop behind Projects. The selected sign lights up cyan for Nest or coral for Plated. | A single Toronto background and continuous flicker | The selected destination now carries through from the opening. Steady light and a visible “Show” action make switching easy. |
| Keep the community photo reel and bring the same text face, deeper indigo and pink lettering edge into Off the clock. | Another generated film | Bilal’s photographs and workshop stories already give these sections a personal voice. |

The project skyline uses the existing 1280-pixel image with lazy loading. The project billboards use existing artwork and CSS lighting. The heading line stays in place with reduced motion or without CSS scroll timeline support.

## Render checks

Playwright in Chromium covered desktop and phone layouts, both billboard states, and a 320-pixel narrow-screen check. The production build passed. The paired 1440 × 900 and 390 × 844 stills use reduced motion to show the resting states.

# Contact on the 501

Choosing an email subject changes Bilal’s line, the yellow selection and the waveform on the receiver. The project question follows the last project opened. Nest explains parallel collection and Plated explains its price lookup. The email address and the terminal’s `email` command open a draft with the chosen subject. Copy gives the address alone.

## What changed during review

- **An open line.** I considered making visitors accept a call. The receiver now comes into focus on arrival, while email, LinkedIn, GitHub and the résumé stay within reach. The portrait and waveform are decorative. The site never turns on a microphone, places a call or sends a message.
- **A return trip.** The telephone frame carries the same 501 Queen route as the opening. Entering `501` at the prompt returns links to Night City, the districts, Spadina and Seneca. Try `cat` for the landlord.
- **Phone layout.** A full-width receiver would push contact actions below the fold. A smaller inset leaves the PDF visible at 375 × 620. The mobile subtitle reserves room for a second line so a change of subject keeps the buttons steady.
- **Movement.** The focus corners settle once. A short pulse follows a change of topic. I dropped the idea of continuous glitches to keep the portrait clear. With motion disabled, the words and selection change immediately. Read as text replaces the portrait with an introduction.

The Contact captures show the hiring topic. Bilal’s dialogue is draft portfolio copy. Browser checks used Chromium with desktop and emulated mobile viewports.

## Final train release

| Decision | Other options | Why |
| --- | --- | --- |
| Use the same custom tram silhouette in the header and favicon. | Keep the small BU monogram or use text alone. | The name is legible beside the icon. The rest of the first screen is free of initials. |
| A small yellow three-car indicator travels above the active station. | Keep the static yellow line at the beginning of the route, or add a second progress bar. | The motion follows the selected name even when the route shrinks to phone width. Left and Right keys have the same effect as tapping a stop. |
| Replaying always returns to City Center and cancels pending changes. | Keep the last view and cut from the train to an unrelated street or the Toronto skyline. | The location caption, train window and first live frame stay aligned. |
| Make the existing Japantown signs cast two moving pools of light. | Move the whole still, animate the parked vehicle or add another background movie. | The headlight, sign, windscreen and road stay registered. The reflections add about 4 KB before compression and only load for viewers who allow them. |
| Reserve a distinct touch area for Replay, and shorten the stop typography on very narrow phones. | Shrink the Replay target or hide a destination. | The right edge of Toronto used to trigger Replay on several widths. The smallest verified gap is now 8 px for standard text. |
| Collapse the full header earlier and scroll only enough to expose a job beside its pin. | Hide the motion control or move every selected job to the very top. | At 1024 px, the name and first link previously ran together and the header could cover Heywood. |
| Ship the portfolio by itself in the release build. | Include every older demo, video, test layout and image in the deployment. | The normal build remains available to test the lab. The smaller release contains the actual site, résumé and all active assets. |
| Treat the two fixed views as loops. Treat the car and air vehicle as short transitions. | Loop a driving shot backward or require visitors to sit through all four. | The carriage stays the default. Driving and flying need a place to cut before returning to a reading view. Their reference briefs are optional and have no effect on the live site. |

## 26 December 2026 · Local camera studies

Keep Signature. The wide and portrait films match V1, including the 63 frames at 24 fps and the live 625 ms title transfer. The yellow wordmark stays in the site. No new footage has been selected.

| Shot | Preferred framing for the next test | Alternative reviewed and reason |
| --- | --- | --- |
| City Center | Keep the V1 crop at both sizes. | A 5.5% desktop enlargement loses context. Changing the phone position from 45% to 48% moves the pink panel left of center. Keep the distant train on the viaduct above the lettering. |
| Japantown | Keep the desktop framing and test a 55% image height on phone with a soft lower edge. | At the original 73%, the headlights fall behind the name. The shorter crop lifts them about 32 px above it at 390 × 844. The alternative disables the original light overlays because they follow the original image coordinates. Realign them if keeping a still. Check the door light on its own if using film. |
| Driving | For the supplied alley, offset the desktop scene 5% from the left and use an 88% horizontal phone crop. Use this as a transition. | The standard phone crop loses the end of the road. A flush desktop view puts a pink sign against the last yellow stroke. The 5% offset clears it. A centered road in the generated footage would need a fresh crop check. Look for a clean girder cut near 7.6 s. |
| Aerial | Keep the desktop crop and try 56% horizontal position on phone. End on a level hold. | Moving the desktop view left brings the white chevron too close to the name. On phone the adjusted view centers the magenta tower. Check the air vehicle crossing at 4 s and the final two seconds for drift. |

These decisions come from the supplied reference stills in the release layout and a second visual review. Playwright captured 1440 × 900 and emulated 390 × 844 views. The drive and descent use the City Center window as a framing test. They are not new stops. Japantown uses its actual stop and lighting.

### Motion controls

Playwright decoded every frame of the eight-second V1 loop and the supplied eight-second source film. The source comparison used a silent stream copy. The original stayed intact. The title was sampled at 0, 312 and 625 ms of its transfer. The tester wrapped the loop and stopped a separate travel-mode control on the final frame.

| Clip | Frames | Median adjacent change | Largest adjacent change | Last to first |
| --- | ---: | ---: | ---: | ---: |
| V1 window | 192 | 0.247 | 0.399 | 0.367 |
| Original train source | 192 | 4.897 | 21.097 | 29.938 |

Values are mean absolute differences in luma on a 0–255 scale after resizing each video frame to 224 × 126, before site overlays. V1's join is within its ordinary range of motion. The source jumps from a dark wall to the open skyline. Keep the moving foreground in the arrival only. These numbers measure brightness change, not detail or traffic direction.

### Five completed takes · Director’s choices

**Keep V1 and the approved Signature intro unchanged.** Bilal shelved further Flow and Flash video work. The five Veo 3.1 Lite takes remain local review material. The five takes cost 50 credits in total.

| Take | Decision and evidence |
| --- | --- |
| City Center A | Keep V1’s crop and loop. A holds the skyline steady, but the nearest red taillights jump backward as the loop restarts. |
| City Center B | B has the more prominent train. Removing eight frames improves the nearest car’s join, but the office windows still look softer than V1. |
| Japantown | Keep V1’s parked car and subtle reflections. A passing pillar at 1.08 s and a bright yellow storefront at 1.50 s draw attention away from the name. The higher phone crop clears the headlights. |
| Driving | The bridge at 5.42 s gives the cleanest exit before the road brightens. The darker phone study keeps the taxi above the lettering. |
| Aerial | The landing pad sits near center at 7 s, then keeps drifting. Use this moment as the end of the archived travel study. |

Playwright sampled all 192 source frames per take and captured nine moments in both layouts. The mean absolute change in luma across the loop join was 1.118 for A and 1.062 for B, versus 0.367 for V1. The close-up of the lanes confirms the backward jump in both takes. V1 keeps the cars moving forward and preserves the title’s contrast.

See [the local review workflow](Flow-review.md) for the comparison scripts and evidence.
