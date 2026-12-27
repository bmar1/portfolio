# Through the glass · The finished 501 cut

This study uses Bilal’s supplied Flow clip, `Train_journey_through_city_48e94b01.mp4`. It keeps the experience map, the contact holocall and the rest of the portfolio from `feature/night-city`. That branch still contains the original Corpo Plaza opening.

## Edit decisions and alternatives

| What I chose | Other options I considered | Reason |
| --- | --- | --- |
| Make one four-second journey from the two passes in the eight-second upload. | Play both, use only the first pass, or start halfway through. | The first view establishes the skyline immediately. The second tunnel gives the signature a darker, quieter ending. One journey also gets visitors to the introduction sooner. |
| Join the takes as the last carriage passes, using a short overlap at output frames 59–65. | A direct cut when the train first enters, a fade through black, or doubling playback speed. | The carriages line up closely here. Movement keeps its original pace and the view through the glass stays continuous. |
| Light the tower with the two letters of the existing BU monogram. Stack them vertically inside the cyan sign. | Leave the abstract mark, put the full name on a narrow sign, or add a new title in the sky. | The visitor sees a small piece of the identity in the city before the larger, readable name appears. The initials also match the navigation. |
| Cool the darker tones toward blue and lift the pink and cyan lights, keeping the warm train windows. | Keep the green-gray shadows or apply one strong magenta wash. | The passing commuters separate from the distant buildings. The final signature stays the brightest yellow in the sequence. |
| Draw the existing wordmark onto the glass with a narrow moving highlight, a cyan reflection and softer light behind the strokes. | A single opacity change, a glitch, or animating a new font. | The small neon line entering from the left motivates the first stroke. The name itself stays faithful to the file Bilal supplied. |
| Begin the reflection at about 2.75 seconds. Keep the fully readable name in place for roughly half a second before the web handoff. | Start at a fixed percentage of the full upload or reveal the title at the first billboard. | The strongest tunnel light crosses behind the letters. Local darkening keeps the name readable there. |
| Time the web handoff to the video’s end. Match the final title to the actual heading and move it into place over 1.05 seconds. | Bake the role and links into a movie or cut to a second copy of the title. | Type and navigation stay functional. The heading matches the real viewport, including video cropping. |
| Reframe the same footage for phones. Follow the tower, then shift the crop during the passing train to hold the neon on the left. | A fixed center crop, a letterboxed landscape clip, or commissioning a new vertical shot. | This preserves both important cues and uses the footage already supplied. Phone background detail is limited by enlarging a crop of the 720p landscape source. The signature is composited after reframing. |
| Label the route 501 beside City Center in the opening. | Depend on the dim reflection in the footage or add a permanent route display. | The reflection is hard to read on desktop and outside the phone crop. The brief label connects the ride to the portfolio’s route. |
| Export silent video and preserve the uploaded file separately. | Use its audio track or add station sounds. | The brief called for silence and the page can autoplay without surprising someone at work. |

## Implementation

The two site versions under `portfolio-site/public/assets/express/train*` use 24 fps H.264 and matching first-frame WebP posters. Only one format is requested on entry. The desktop master is 1280 × 720. The vertical master is 720 × 1280. Both run for 96 frames. The website adds a 1.05-second transition to the live heading.

The navigation, résumé, Skip intro, Escape, scrolling and Replay remain available at the appropriate stages. Deep links, reduced motion and reported data saving bypass the opening. The arrival ends if the screen changes orientation across the two video formats.

The Playwright review measured all 192 source frames. The site was sampled at 320, 390, 768, 1024, 1440 and 1920 pixels wide. The phone alignment test pauses the heading at the first animation frame and compares its center and width with the photographed pane. The separate review movies show the site with a short hold on the landing view.
