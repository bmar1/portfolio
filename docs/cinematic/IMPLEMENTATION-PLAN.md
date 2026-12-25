# Night City Express: the 501 connection

**Approved 501 connection plan · Implemented locally · 25 December 2026**

**Approved stills:** [Hero](mock-hero.jpg) · [OPS map](mock-ops.jpg) · [Nest search](mock-nest.jpg). [Compare before, mockup and build](REVIEW.html#hero).

This records the original scope and acceptance criteria. Bilal approved the OPS opening and all eight phases. See the [implementation and review results](HANDOFF.md) and [baseline and evidence](BASELINE.md). Starting point: [`114b79a`](https://github.com/bmar1/portfolio/commit/114b79a7865093aa50a67371bac5b7e7316265bf), [bilalumar.dev](https://bilalumar.dev/).

**Revision after Bilal’s first preview:** the [hero](REVIEW.html#hero) now uses the 4K source, separate city shots, rain and forming type. The [Community recording](REVIEW.html#community) includes a point-cloud organizer layer. The first edit’s eight-second total was too fast for the captions: the revised six shots hold for 21.6 seconds in total. The [handoff](HANDOFF.md) records both rounds of critique and supersedes the prototype timings below.

## The impression to leave

Bilal builds backend systems in Toronto. He can show you what happens when a system breaks, explain the trade-off he made, and teach a room of students how to ship something.

**The idea:** the train in Bilal's skyline can take you from Night City to the 501 Queen streetcar. Its route becomes an employment map, branches into the systems behind two businesses advertised above Spadina, and ends at a real workshop and a call home. Visitors can jump directly to any stop. The site remembers the last project they explored during this visit and offers its engineering story again at Contact.

Two ways through **one page**, with the same facts and links:

- **Skim:** read the role and location, jump to Experience, see the strongest result at each job, compare both projects, open the résumé or contact Bilal. No required playback, mode selection, command, hover or puzzle.
- **Explore:** change cities, follow an employer's route, interrupt a simulated search, compare a cached grocery price with a fresh lookup, inspect the workshop from the organizer's perspective and discover the cat.

The first prototype after approval should connect **hero → OPS → Nest** on desktop and phone. It tests the experience end to end before investing in all the artwork. The most important question: does a visitor remember both a personal detail and an engineering decision?

## How the four reviews shape every phase

| Reviewer | Task, without coaching | Evidence of success |
| --- | --- | --- |
| Recruiter | Start on a phone. Who is this? What did he ship? When is he available? Share the résumé. | Role and location identifiable in 5 seconds; one relevant result and a direct contact route within 20 seconds. Time with people; treat agent critiques as predictions. |
| Cyberpunk enthusiast | Ride the line, follow a callback and find something specific to Bilal. | Can explain the Toronto connection and a choice that changed the scene. References make sense even if the game vocabulary is removed. |
| Motion designer | Watch at normal speed, scrub the cuts, then interrupt every sequence. | One clear focal point per shot. Legible first, middle and resting frames; no competing loop, flash, layout jump or delayed action. |
| Senior software engineer | Trace one claim to its source. Trigger a partial failure, backtrack and reload. | Can explain the real architecture and its limitations. The example, copy and repository agree. Navigation, focus and performance survive interruption. |

**Review protocol:** after each slice, give the four reviewers the same build, a cold link and their task independently. Ask for one thing remembered, one friction point with a screenshot/timecode or source line, and the smallest correction. Resolve wrong claims and blocked access first. Keep the more expressive treatment when both versions are equally clear. Recheck the affected journey after each fix.

## Motion direction

**Mood:** electric, precise, personal. **Surface:** silent, interactive web on touch, mouse and keyboard. **Energy:** kinetic and sharp; use short bursts followed by still reading time. The city change is the signature reveal. It only plays on request.

Adapted from iArt's [motion direction playbook](https://github.com/iart-ai/motion-skills/blob/master/skills/motion-art-direction/references/direction-playbook.md) and [animation principles](https://github.com/iart-ai/motion-skills/tree/master/skills/animation-principles). Timings are prototype targets, not loading requirements.

| Decision | Working rule |
| --- | --- |
| Pulse | 40 ms unit. Feedback 120 ms, panel changes 240 ms, scene moves 480–800 ms. Stagger decorative parts by 40 ms. Leave at least 320 ms of rest between autonomous beats. Input always interrupts. |
| Weight | Land on `cubic-bezier(.16,1,.3,1)`; use `cubic-bezier(.65,0,.35,1)` for moving between two visible positions. Zero bounce on data and controls. |
| Continuity | Match a line across cuts: wordmark circuit → rail → route → signal path. Use a passing object to conceal the city swap. Never animate the full page between anchors. |
| Depth | One primary action; one supporting response; restrained ambient light. Limit UI travel to 16 px. Reserve large displacement for the train or scenery inside a clipped frame. |
| Stillness | Keep the name underneath its effects, body copy, numbers, links, focus outline and diagram labels stable. No rolling counters or repeated wordmark glitches. Stop nonessential activity offscreen and when the tab is hidden. |
| Reduced motion | Respect OS preference from first paint and provide a visible motion setting. Instantly select the final state, replace movement with labels and highlighted paths, present the workshop as stills, keep every outcome and control. |

**Why these references:** [CDPR's NCART ride or fast travel](https://www.cyberpunk.net/en/news/49597/update-2-1-patch-notes) informs navigation. [Player-as-actor cinematics](https://gdcvault.com/play/1027889/FPP-Storytelling-and-Player-as) inform the failure simulation. [Adam Blumert's title and ad breakdown](https://adamblumert.pl/work/cp2077) informs original motion built from Bilal's wordmark and billboards. [SIGGRAPH's interview with CDPR's technical artists](https://blog.siggraph.org/2021/08/cyberspaces-and-braindances-in-cyberpunk-2077.html) informs the two views of a single workshop.

## 1. Foundation and evidence — complete

1. Start from a fresh clone on `redesign/501-connection`. Install skills for this project and restore dependencies from the lockfile. Record tool versions, source revision and setup paths.
2. Build and run the existing lint, command and browser checks. Capture the production site at 390, 768 and 1440 px, including active interactions and reduced motion. Record the test conditions and limitations of any performance samples.
3. Compare the shipped résumé with `src/content`, the two public project repositories and visible copy. Record conflicts and owner questions in the baseline. Defer edits until approval.

**Review:** recruiter identifies missing facts on first paint; fan inventories personal callbacks; motion designer records what already moves and for how long; engineer establishes reproducible checks and claim sources.

**Exit:** [Branch, tool inventory, before captures, fact ledger and test results](BASELINE.md). Pause for Bilal here.

## 2. Art direction, writing and a still prototype

**Deliverable:** two compositions using the same true facts, at phone and desktop sizes. One opens with the OPS migration, one with the personal reason behind Nest. Both put a plain role, Toronto, résumé, availability and the next action within easy reach.

> I'm a backend developer in Toronto. I got tired of checking the same rental sites, so I built Nest.

This is proposed copy. Compare it with “I build backend systems in Toronto. At Ontario Public Service, I moved 22 configuration screens to .NET and React.” Test what readers remember.

- Compare IBM Plex Sans against current Instrument Sans at 17–18 px, 1.5 line height, 50–65 characters per line on desktop. Try Rajdhani Semibold for short headings. Keep independent lettering inside the ads.
- Use near-black reading surfaces, warm white text, yellow for the primary action and cyan for routes. Reserve red for disruption, saturated magenta for street advertising and warmer light for people. Labels and shapes must also carry state.
- Draft the full copy deck before markup. Store outcomes once and reference them from previews, details and labs. Align metadata, pre-React content and React headings. Document any proposed changes to `DESIGN.md` separately.

**Review:** recruiter repeats the opening claim; fan recognizes Toronto from the scenery; motion designer approves the resting frames and visual hierarchy; engineer checks contrast, font cost and shared facts. Pick one composition to carry forward.

## 3. Hero — the impossible commute

**Where:** `index.html`, `src/sections/Hero.tsx`, `src/components/{NcartTrain,SiteNav}.tsx`, `src/styles/express.css`, legacy `.wordmark-idle` in `src/index.css`.

| Beat | Primary action | Supporting detail / release |
| --- | --- | --- |
| First paint | Render the existing skyline, name, plain introduction and working links. | Preserve image dimensions and the no-JS résumé/email fallback. |
| 0–240 ms | A single cyan reflection catches the existing wordmark's right-hand circuit traces. | Keep the underlying lettering legible. |
| 240–560 ms | Hold the composition for reading. | Both links are already usable. |
| 560–1,200 ms | Train glides into the lower frame and parks its nose above the route marker. | Leave the links clear, especially on phones where the train fills the frame. |
| Choose Toronto | A foreground pillar covers the skyline cut; the CN Tower and a 501 Queen silhouette emerge. | Keep the controls anchored. Carry the destination into the project street scene; selecting Night City reverses the change. |

Render the final frame on repeat visits, deep links and reduced motion. Keep embellishments decorative and cancelable. Reuse the current image set; prototype the streetcar as an original silhouette. If a new view is not decoded, keep the previous scene visible.

**Review:** recruiter opens the résumé during the first beat; fan spots the 501 change; motion designer checks the occlusion frame by frame; engineer stress-tests fast toggles, slow images and the handoff from static HTML to React. Block the built JS entry with scripting enabled: email and résumé must remain visible and work, just as they do with scripting disabled.

## 4. Experience — follow the work

**Where:** `Experience.tsx`, `DistrictMap.tsx`, `src/content/{experience,journey}.ts`, `src/utils/useHash.ts`.

- Retain OPS as the expanded role. Show employer, title, dates and one outcome per collapsed role; mark incoming work explicitly. Keep the planned track dashed. Replace repetitive prose and metric rows with a short introduction and two or three evidence-led bullets.
- Example: “I migrated 22 configuration screens to .NET and React for a ticketing system used by 120+ Ministry of Finance staff.” Follow with the verified testing workflow and review extension. Keep denominators and measurement caveats from the ledger.
- Let map pins and the list update one selection immediately. The train catches up within 480–800 ms. Interrupt from its current position. Use the district as fictional scenery, never an employer's address. Put the list first on mobile.
- Connect skills to evidence: the Sikh Sparks integration can link to Plated's data flow. Avoid cross-links with no demonstrable relationship.

**Review:** recruiter finds a result without touching the map; fan understands the planned track; motion designer checks switching mid-route; engineer tests direct links, keyboard focus, mobile scroll and history. At 768 px and either side of the stacked-layout breakpoint, every pin label and focus outline must fit.

## 5. Projects — advertisements you can investigate

**Where:** `Projects.tsx`, `src/content/{projects,journey}.ts`, `Modal.tsx`, `express.css`. Build Nest first to finish the prototype. Give both ads permanent names, plain descriptions, live and code links, and one compact outcome line. Put architecture behind **How it works**; save decisions and lessons for the full story.

### Nest: “What if a listing site fails?”

Offer **Run example**, **Fail one source** and **Reset**. Use illustrative local fixtures, clearly labelled, without hitting the real market. Where the ad and diagram share a frame, match the apartment windows to the two collecting branches. On phones, tell the whole story inside the diagram: light two window-shaped nodes 40 ms apart, hold for 320 ms, then trace only the surviving branch on failure. Update the text immediately.

1. One Toronto search dispatches collection tasks through RabbitMQ. A successful source contributes listings. A failed source ends with an explicit status; a slow source still delays finalization.
2. Workers collect. The next results poll after all sources finish or fail triggers scoring in the API, protected by a database row lock. Show a readable status alongside the graphic. For a fixture with one failed source and 25 saved listings, an early poll says `PROCESSING`; repeated terminal polls yield one scoring pass and the same top 20. With no usable listings, show failure and retry.
3. Optionally let the visitor prioritize budget or space. Verify the scoring model before showing numbers. Distinguish measured historical volume from the simulation and candidates ranked from results returned.

### Plated: “Do we need another price lookup?”

The warm diner sign lights once and settles into the meal image. Follow one ingredient. **Already in plan** reuses the in-memory price and skips the database. On a local miss, **Fresh stored price** needs no external call; **Expired price** triggers one lookup. Show the call count. If refresh fails, mark the price unavailable rather than using the stale value. Keep recipe, nutrition and grocery pricing roles distinct. Confirm which integrations are live.

Make the reverse-proxy outage a short optional before/after story, subject to Bilal confirming the incident. Show what broke and why removing that hop helped. Keep static file serving distinct from reverse proxying.

**Review:** recruiter explains both products without opening a modal; fan makes a choice with a visible consequence; motion designer tracks a single path through each branch; engineer compares final, partial and empty states with source. All examples must work instantly in still mode.

## 6. Community — replay AWS 101

**Where:** `Leadership.tsx`, `src/content/{leadership,journey}.ts`, `src/styles/reel.css`.

Lead with founding Seneca's AWS group, the membership and resources secured. Give GDG its own result with the per-term timeframe. Replace the roughly 4.35-screen scroll commitment with a single in-flow group photo and optional **Replay workshop**.

Direct an 8-second silent photographic edit from the six existing moments: room and welcome (0–2 s), mic and lab (2–5 s), Kahoot (5–6 s), group portrait (6–8 s). Match the room monitor to the final workshop screen. Keep faces clear; use genuine footage if supplied. Include pause, step, replay and static captions. No scroll lock.

Switch between **In the room** and **Behind the scenes** without changing the moment. Pair the welcome slide with planning for beginners, the lab with the deployment goal, the group shot with organizing and growth. Distinguish registrations, attendees and members.

**Review:** recruiter gets the leadership results before playback; fan uncovers new context in the same memory; motion designer checks framing and holds; engineer verifies no hidden focusable controls, offscreen playback or upfront media load.

## 7. Off the clock and Contact — call home

**Where:** `OffGrid.tsx`, `Contact.tsx`, `TextPortrait.tsx`, `Terminal.tsx`, `call.css`.

Use the photo of Bilal and his cat as the anchor. Arrange existing trail, gym and gaming material as personal objects around it. Prototype a room illustration only if it improves recognition over the photos. On phones, give each photo its own caption. Ask for a specific game, trail or routine before writing personal anecdotes.

Resolve the route into the existing character portrait. Keep availability, copyable email, LinkedIn, GitHub and résumé visible immediately. Offer a contextual link back to the last explored project; use a plain work link on cold arrival. Let `cat` briefly put the actual cat in the portrait with a text response and a restore control.

**Review:** recruiter contacts Bilal without typing; fan recognizes the landlord joke; motion designer sees the opening visual echoed at rest; engineer verifies blocked clipboard, empty history, keyboard recall and reduced motion. At tablet width, put Copy on a separate line if needed so the email and résumé label remain readable.

## 8. Independent critique and release checks

1. Repeat the four tasks above on the production build. Compare with Phase 1 at matching sizes and motion settings. Save findings by severity, evidence and fix. Include a real first-time reader for the timed skim.
2. Run `npm run lint`, `npm run check`, `npm run build` and `npm test` inside `portfolio-site`. Update tests that lock old wording or scroll behavior to check the intended outcomes instead. The current suite targets the dev server. Run browser checks against a separate `vite preview` of the fresh build too, using its origin even for the hardcoded no-JS test. Verify hashed assets, `/lab`, `/braindance`, `/metro`, `/breach`, direct hashes, the two fallback cases, terminal and focus restoration.
3. Inspect phone, tablet and desktop; test 320–1920 px, zoom, keyboard, touch, OS motion preference, mid-animation toggles, fast navigation and failed images. Check 4.5:1 for normal text and 3:1 for large text. Test on a real phone in addition to emulation.
4. Profile on the same device and throttling as the baseline. Target smooth 60 Hz playback, no persistent offscreen work, LCP ≤2.5 s, CLS ≤0.1 and INP ≤200 ms at the 75th percentile when field data exists. Report lab measurements separately. Defer secondary scenes if loading or input regresses.
5. Return the comparison, remaining risks, evidence links and a preview for Bilal's decision. Deployment is separate.

## Implementation boundaries and decisions for Bilal

Keep the existing React, TypeScript and Vite app. Let React own semantic state; use CSS for simple feedback, Framer Motion for current interactive transitions and GSAP only for sequences that need a timeline. Never let two engines write the same transform. Scope and clean up timelines. Load below-fold effects on demand. Keep facts readable independently of the drawing layer.

The approved opening leads with OPS and uses Nest as the first interactive project. The workshop uses the existing photographs. See the [handoff](HANDOFF.md) for facts still awaiting confirmation.
