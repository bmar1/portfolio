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

## 26 December 2026 · Signature and the live portfolio

**Keep the train, lock the view to City Center and put personal life first in Off the Clock.** These decisions supersede the earlier three-stop hero and contact dialogue. The experimental branch is `feature/501-signature-sharp`. The V1 snapshot is still at `f8449b2`.

### Signature

The first local pass sharpened the 720p footage and rebuilt the skyline at 1440p. The buildings and carriage edges still looked soft beside the live lettering. The selected pass uses [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN/releases/tag/v0.2.5.0) on the existing source frames, then blends back 18% of the recording before applying the V1 grade and artwork. The banner starts from the uncompressed opening view. The compositor renders the existing glass, windows, viaduct, distant train and traffic at 3840 × 2160. A lighter rain layer keeps the window detail visible. Super-resolution estimates missing detail, especially on distant signs.

| Element | Selected version | Reason |
| --- | --- | --- |
| Train | 3840 × 2160 landscape, 2160 × 3840 on tall displays over 1920 physical pixels high, 1080 × 1920 on smaller portrait screens | Preserve all 63 frames at 24 fps and the original framing. The ride lasts 2.625 s, followed by the 625 ms title transfer. |
| Banner | Eight seconds, 192 frames at 24 fps. 4K landscape and a matched 1760 × 1440 phone crop | The 45% crop keeps the sign above the name. Matching stills support reduced motion and data saver. |
| Identity | “Software engineer in Toronto.” with the full-size wordmark available on dense phones | One role across the navigation, page title and fallback. Removing the city selector leaves more of the road visible. Replay stays available. |

Chromium comparisons at 1920 × 1080 and 2560 × 1440 show cleaner carriage lights, tower edges and pink screen. The desktop loop's last-to-first mean luma difference is 0.201 on the same 224 × 126 measurement as V1 (0.367). All 192 timestamps align. Both desktop movies are about 8.5 MB each. Some cold headless runs dropped intro frames. The video files retain every frame, and the measured handoff stayed close to 625 ms.

### Section decisions

- **Experience and Projects** retain the map, Night City billboards and both simulations. Only the previous contact shortcut needed the last project selection.
- **Community** keeps the AWS and GDG numbers. The workshop is a rooftop billboard with six photographed moments and a 501 train marking progress. Opening on Lab made the story feel halfway through. It now begins at Room, plays once when the billboard enters view, and pauses offscreen. Manual controls, both perspectives and reduced motion remain available.
- **Off the Clock** replaced six equal tiles. A cat portrait with two small images felt too sparse, and leading with the engineering page hid the personal side. Home, Community, Gym, Trails and Games now lead. [@bilalu.exe](https://www.instagram.com/bilalu.exe/) and three local, silent reels follow. Video files load on request only.
- **Contact** keeps the holocall portrait, plain email address, Copy, LinkedIn, GitHub and résumé. Removing the dialogue, subject prompts and terminal cuts the number of choices before emailing.

The review is local. These changes used no further Flow credits and no new footage generation.

### Rebuilding the Signature media

Run the media recipe from the experimental worktree’s `portfolio-site` directory with the supplied `Film/Edit` kit, Python 3.12, its pinned dependencies, FFmpeg, OpenGL and the [portable Real-ESRGAN Vulkan runtime](https://github.com/xinntao/Real-ESRGAN/releases/tag/v0.2.5.0). The runtime directory must contain the executable and its models. This step is optional for site development because the rendered media is checked in.

```powershell
$kit = Join-Path $HOME 'Downloads\501-Local'
$review = Join-Path $kit 'Review\Signature'
& "$review\.venv\Scripts\python.exe" scripts/render-signature.py "$kit\Film\Edit" "$review\New-render" "$review\UHD\runtime"
```

Use a fresh output directory for each run. Inspect the train, portrait versions, skyline and matching posters before swapping the media. The separate Glass experiment retains its original files. The previous Flow comparisons use the multi-stop site at `78221a4` and its original assets.

### Playback checks

The player now waits for the first video frame and page fonts to be ready, with a 200 ms fallback. The encoded train is unchanged. The final GPU-enabled Chromium check reported 12 dropped presentation frames on the first 1920 × 1080 run, then zero at 2560 × 1440 and zero on an emulated 390 × 844 phone at 3×. All three reached the end at 2.625 s. The first paint after the title transfer followed 631–632 ms later. Actual playback depends on decoding and device load.

The workshop progressed from Room through Welcome, Mic, Lab, Kahoot and Everyone on both desktop and phone. Assigning distinct keys to the organizer annotation and progress bar fixed a stale overlay when switching perspectives. The map, billboards, project examples and contact links were checked with Playwright. Nothing has been pushed or deployed.

## 26 December 2026 · Project billboards and personal stories

The approved Signature version was pushed to the experimental branch in ten commits through f591fb9. This review builds on that snapshot. The four audience reviews were simulated perspectives. The measurements below came from Chromium.

### Projects

Keep the two clickable ads, dim the inactive sign, and let each project make one claim. Nest ranks 140+ listings per search. Plated supports 100+ meal planners. Each sign has a short line and one Visit link. The project source links and full-story dialog distracted from the simulations, so the main page now keeps the engineering explanation in How it works. The other lab routes retain their project stories. Back and Forward move between selected ads.

At the Projects anchor, the Nest controls and Visit link now fit on both test screens. The table records the top and bottom of each element in CSS pixels from the viewport top.

| Viewport | Element | Before | After |
| --- | --- | --- | --- |
| 1366 × 768 | Rooftop | 210–497 | 210–435 |
| 1366 × 768 | Nest simulation controls | 796–840 | 707–751 |
| 390 × 844 | Rooftop | 153–453 | 153–385 |
| 390 × 844 | Nest simulation controls | 1071–1115 | 726–770 |

The inactive phone ad uses a shorter crop. Placing Visit beside the metric also leaves room for both rows of Plated controls at 390 × 844. Shorter phones can scroll to the controls. The train, skyline, Experience, Community and Contact keep their previous designs.

### Off the Clock

Timmy opens the photo roll. The other captions connect the Seneca crew to helping people, lifting to recruiting, quiet walks to a joke about walking pace, and gaming to Expedition 33 and League. A day off with family, food and Reels comes before the smaller engineering feed. The existing photos and illustrations stay in place until Bilal provides personal shots. The three engineering clips still load only on request.

## 27 December 2026 · Five photos for Off the Clock

Bilal approved five photos for the personal gallery. Timmy opens the roll with his face tucked into Bilal’s palm. The November gym mirror shot accompanies the recruiting story. The shared grill, red-lit gaming desk and lake portrait cover dinner with family, Expedition 33 and quiet walks. The AWS group picture stays in Community. The Instagram reels remain secondary.

The mobile print uses a 4:3 frame. Timmy’s portrait is aligned to the bottom to keep his face and Bilal’s hand together. The tape sits on the left so it clears the headphones in the gym photo. On a 375 × 667 screen the last edge of the controls moved from 753 to 643 CSS pixels. On a 768 × 1024 tablet it moved from 1097 to 938. The controls stayed in place across all five selections at seven sizes from 320 to 1440 pixels wide, including keyboard selection at 1366 × 768.

The local release loads Timmy and five thumbnails when the gallery comes into view, about 260 kB in total. The other full photos load on selection. The ten WebP files contain no EXIF or XMP. The original JPEGs stay outside the project.
