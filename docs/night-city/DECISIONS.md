# Night City · Design decisions

Bilal asked for an opening that feels like standing inside Night City, a takeover by the existing signature, the base game's pink, magenta, blue and yellow, a lightly dimensional district map, and a holocall confined to Contact. Those are the brief. The entries below cover the choices I made within it and the alternatives I considered.

## Arriving in Corpo Plaza

| Choice | Other options considered | Why I chose it |
| --- | --- | --- |
| Approach the displays from the low railing of a circular pedestrian terrace. The camera rises and straightens as it advances. | A skyline flyover, a car window on the expressway, an elevator opening onto the plaza. | A nearby railing disappears rapidly while distant towers barely move. That difference gives a sense of standing inside a large place within the first second. |
| Give one luminous koi the foreground. Repeat its shape on the City Center map. | A passing vehicle, a flock of drones, a corporate insignia. | A fish swimming above a road is the detail most likely to identify this plaza. It also gives the eye a path from the right edge toward the lettering. |
| Split the handwriting across three curved electronic signs. As the view squares up, the fragments align and light up in yellow. | One giant ad, a glitch cut, a digital zoom through a tower window. | The viewer can discover the name in the city before it fills the screen. Three surfaces also give the approach a visible destination. |
| Use the original transparent signature on the signs and in the page heading. A diagonal wipe passes the image from the movie to the live heading. | Generating the lettering in video, a retyped logo, a fade to black between the two. | The spelling and stroke shapes survive the move. The same heading can then settle in the right place at any screen size. |
| Let blue glass and pink signs light the surroundings. Reserve bright yellow for the signature, location symbol and primary actions. | Yellow buildings throughout, alternating red and blue screens, a monochrome background. | The name is easy to find when the shot gets busy. The red treatment remains a separate storyboard on `design/night-city-opening`. |
| Write “Night City / Corpo Plaza” against the dark lower edge with a custom tower symbol. | A compass strip, permanent mission text, a label attached to a moving tower. | A visitor gets one place name and a quiet area to read it. The badge disappears during the takeover. |
| Use 61 frames at 30 fps, then about 1.4 seconds for the heading to settle. Reveal the role after the signature clears it. | A longer establishing shot, a single hard cut, a scroll-controlled camera. | About 3.43 seconds gives the name a brief hold. Scrolling still takes the visitor straight to the work. |
| Keep the opening silent. | Plaza ambience, an electronic chime on alignment. | The camera and light cue already mark the transition, including when a recruiter watches at work. |

## Moving from spectacle to evidence

| Choice | Other options considered | Why I chose it |
| --- | --- | --- |
| Use a small yellow BU and Bilal's full name in the header. Show the role there at wide desktop sizes. | Portrait thumbnail, initials alone, hiding the identity until the final frame. | People can identify whose work they are viewing immediately. Hiding the extra role at narrower widths keeps the navigation on a single line. |
| Keep the existing Toronto introduction, the Ontario Public Service result and View experience as the primary action. Keep the résumé accessible from the navigation and hero. | Leading with a stack of technology logos, opening on projects, an in-world mission briefing. | The first claim is specific and verifiable. A recruiter does not need to interpret any game vocabulary. |
| Land back at the original skyline and 501 line. Keep the three destinations and let the travel controls appear after the name settles. | Staying inside the 3D scene for the rest of the page, replacing the route with a chapter menu. | The train still connects the fictional city to Toronto. Its controls no longer compete with Skip during the transition. |
| Play once per session, allow replay, and exit on Skip, Escape, scrolling or navigation. Respect direct links, reduced motion and reported data saving. | An introductory gate, playback every time, a looping backdrop. | A second visit or a direct link to a section should be fast. Media failure, a blocked player or a slow start all leave the portfolio usable. |
| Render the shot offline with a 3D camera, animated mesh and lights, using the portfolio's own city images and wordmark as textures. | A real-time WebGL scene, an AI video pass, sliding layers of one image. | The geometry controls perspective and the exact final pose. The page only needs a short muted MP4 and its poster. This is an original interpretation of the plaza, not gameplay footage. |
| Compose a separate vertical camera path and load just one format at entry. | Cropping the desktop video in the middle, letterboxing on every phone, sending both assets. | The railing, koi and signature all fit on a narrow screen. The two compressed clips are about 1.5 MiB for landscape and 1.2 MiB for portrait, before their posters. |

## Experience and Contact

| Choice | Other options considered | Why I chose it |
| --- | --- | --- |
| Raise a small group of buildings only in the selected district, using SVG. Keep roads, pins, route and district edges flat. | Full 3D orbit, a new game-map background, raising the entire city. | The current job gets a recognizable silhouette and every existing stop stays in place. The structures are illustrative landmarks, not a surveyed game map. |
| Give City Center a ring garden, towers and a koi. Give Watson Northside freight yards and a lattice crane. | Corporate logos, extra text labels, a row of identical extrusions. | The circular roads and industrial coast already suggest different building forms. The opening has a visual echo at the Ontario Public Service stop. |
| Give Heywood civic terraces, palms and a gold rose mural. Give Westbrook a raised Japantown shopping street with vertical signs. | Explicit gang insignia, a Dogtown checkpoint, another job marker. | The mural and signs borrow local street culture without assigning a faction to a real employer or inventing career history. |
| Add a phone shortcut to the map while keeping the experience list first. | A forced swipe between views, a map covering the list, always leading with the map. | Mobile reviewers could miss the map below a long list. Both views are now easy to reach. |
| Resolve Bilal's portrait in cyan against the alley and allow a switch to text. | A persistent incoming call, a ringing overlay, a full video conversation. | The person is visible at the moment of contact. The text view is useful on its own, and the rest of the site stays free of call controls. |
| Let three dialogue choices set an email subject. The project option remembers the last project viewed, with Nest as the initial example. | An invented conversation tree, a contact form, opening the mail app as soon as a subject is selected. | The choice changes a real draft. A visitor can reconsider, copy the visible address, or follow a direct link. The site never sends messages. |
| Keep terminal commands and the cat reveal as extras. | A commands-only contact screen, removing the terminal, a timed puzzle. | Familiar links stay available. Someone who wants to explore gets a small personal detail. |

## Review and references

The independent review led to a shorter header at intermediate widths, a later reveal for the role and a mobile link to the map. Playwright stepped through the rendered opening and checked navigation, interruptions, media failure, reduced motion, contact choices and screen widths from 320 to 1920 pixels. The production test run passed 55 checks in Chromium.

The supplied [YouTube player](https://www.youtube.com/watch?v=u15tEo0wsQI) stalled in this workspace. The frame study used [Juice's version](https://j.studio/projects/cyberpunk-2077-phantom-liberty/) in Playwright, sampling the transition at 34.84–35.14 seconds and continuity around 1 minute 52 seconds. The useful idea was to let the eye stay on a shape through a cut. No footage or soundtrack from the sequence appears in the opening.

- [Night City district guide](https://www.nightcity.love/en/) and [the city's visual history](https://www.gamesindustry.biz/the-57-years-of-unseen-work-that-built-cyberpunk-2077s-night-city) informed the district silhouettes.
- [CD PROJEKT RED on calls, messages and map filters](https://www.cyberpunk.net/en/news/41435/patch-1-5-next-generation-update-list-of-changes) informed the text switch and selection-based detail. [Metro travel](https://www.cyberpunk.net/en/news/49597/update-2-1-patch-notes) informed the distinction between a destination and the optional ride.
- [Fonts In Use](https://fontsinuse.com/uses/60926/cyberpunk-2077-videogame), [Territory Studio](https://territorystudio.com/project/cyberpunk/), [iArt motion skills](https://github.com/iart-ai/motion-skills) and this repository's design guidance informed the hierarchy and timing.

## Production options

Higgsfield declined the lower-cost video request under the current plan. The connected Runway workspace also required a plan upgrade for every video model. This environment could not connect to Gemini or Flow. The implemented shot uses the local 3D render. The optional Flow kit includes start and end images for each camera, motion references, the original signature and a prompt so a future render can be compared against the same composition.
