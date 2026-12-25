# Night City Express: the 501 connection

**Local production build · 25 December 2026 · redesign/501-connection**

[Open the preview](http://127.0.0.1:4183/) · [Compare the hero](REVIEW.html#hero) · [Compare Community](REVIEW.html#community) · [OPS map](REVIEW.html#ops) · [Nest simulation](REVIEW.html#nest)

**Second design pass.** Start with City Center, then ride to Toronto. In [Community](http://127.0.0.1:4183/#leadership), select **Lab** and switch to **Behind the scenes**. The cyan scan is drawn from the workshop photograph. The pointer lands on the screen the students used during the deployment lab.

[![City Center, Japantown, the Toronto waterfront and the workshop scan](after-views.jpg)](after-views.jpg)

## How the research reached the screen

- **Distinct places.** The first build superimposed the CN Tower on City Center. The new version gives each destination its own shot and location marker. The skyline uses Bilal’s original 3840 × 2160 image, graded separately for desktop and portrait. Toronto uses the original 2992 × 1462 [waterfront photo](https://commons.wikimedia.org/w/index.php?curid=174480273). Japantown keeps the edited ramen sign. Passenger silhouettes, rail reflections and a thin curtain of rain give the foreground depth.
- **Forming type.** [Adam Blumert’s motion breakdown](https://adamblumert.pl/work/cp2077) describes procedural title work and subtle environmental animation. The personal wordmark catches staggered slices of light. The section names resolve through a narrow band of characters in 400 ms. Each heading retains its real, selectable text. [The game’s use of type](https://fontsinuse.com/uses/60926/cyberpunk-2077-videogame) informed the contrast between angular transit signage and the quieter Instrument Sans reading face.
- **Workshop recording.** [CDPR’s technical artists](https://blog.siggraph.org/2021/08/cyberspaces-and-braindances-in-cyberpunk-2077.html) describe point clouds and alternate views of a recorded moment. The backdrop is a point rendering of the actual Seneca lab. The organizer view samples the decoded image once, reconstructs edges as cyan points, and pairs the selected detail with a planning note. The coral view keeps the original photo clear. Both have manual controls.

## Second round of independent critiques

Four fresh subagents inspected the revised production build in Chromium. These findings led to the final pass.

| Perspective | What they saw | Change |
| --- | --- | --- |
| Cyberpunk enthusiast | A bright empty streetcar floated above the city. On a 390 × 844 phone, captions started below the viewport during replay. The fact tag sat in the same corner on every shot. | Added riders and local reflections, darkened the track foreground, framed the player on request and anchored each cue to an object in its photograph. |
| Motion designer | At 135–240 ms too many scrambled glyphs collided. At 430–510 ms two city labels mixed together. One second was too short to read a caption. | A few glyphs resolve at a time. One label appears independently at the midpoint of the cut. Each photograph holds 3.2–4 seconds. Changing layers pauses the recording. |
| Recruiter | The handle led away from the portfolio. Growth was hidden. The migration lacked a visible result on the opening screen. | Bilal Umar links home. GitHub is labeled in Contact. The group’s growth from 18 to 93 is upfront. The approved OPS opening now includes the two weeks saved. |
| Senior frontend engineer | Enlarged browser fonts clipped Toronto. Part of the role lost contrast on wide screens. The photo could keep playing behind the header. | The route adapts to type size. A wider dark area protects the copy. The player discounts the fixed header and pauses below 25% photo visibility. |

At 390 × 844, playback held the caption bottom at 699 px for all six shots. Six rapid three-city transfers interrupted with Motion off returned the matching destination and scene. The test suite includes high-density image selection, 24 px browser text, pause on layer change and header occlusion.

[![Desktop captures of the six redesigned sections](after-1440.jpg)](after-1440.jpg)

## Two routes through the portfolio

**Quick read.** Start with the 22-screen OPS migration. Open [Experience](http://127.0.0.1:4183/#experience) for the testing workflow, [Community](http://127.0.0.1:4183/#leadership) for the AWS and GDG results, or [Contact](http://127.0.0.1:4183/#contact) for email and the résumé. The phone menu also links directly to the PDF.

**Explore.** Choose Toronto, then select Watson on the map. Follow Sikh Sparks to Plated and compare a stored price with a failed refresh. In Nest, run a search, fail one site and poll again. In Community, switch perspectives during the same moment. The terminal understands `cat` and `501`. Contact remembers the last project explored during this visit.

## Matched captures

| Viewport | Original | Redesigned |
| --- | --- | --- |
| 390 × 844 | [Before](before-390.jpg) | [After](after-390.jpg) · [Map, failure, workshop and cat](after-phone.jpg) |
| 768 × 1024 | [Before](before-768.jpg) | [After](after-768.jpg) |
| 1440 × 900 | [Before](before-1440.jpg) | [After](after-1440.jpg) · [Interactions](after-actions.jpg) |
| Default and reduced motion | [Before](before-motion.jpg) | [After](after-motion.jpg) |

The six-section sheets show each section’s entry viewport. **Before** is the original checkout, **Mockup** is the approved concept where available, **First build** is the version reviewed by Bilal, and **Built** is the revision. In [Community](REVIEW.html#community), switch between **Built** and **Scan** to see the perspective change on the same frame. The Nest build shows a one-source failure. The motion sheets compare default and reduced modes at arrival and at the workshop group photo.

## First round of independent critiques

Four agents independently tried the first production preview after implementation. The table records their observations and the resulting changes. These are expert-perspective walkthroughs; a timed skim with a person new to the site is still open.

| Reviewer | Finding | Action and verification |
| --- | --- | --- |
| Recruiter | **High.** The role, city, 22 screens and availability were clear on a phone. At 375 × 620 the résumé was about 798 px down Contact. Role type and an extra job needed clarification. | Moved contact actions above the mobile portrait and added the PDF to the menu. A touch test checks the complete PDF link is in view. The two personal details are listed below. |
| Cyberpunk enthusiast | **Medium.** The Toronto streetcar and landlord joke stood out. The map lost the destination, the street sign landed behind navigation and the phone missed the cat reveal. | The map now names the route via Toronto or Japantown while preserving the selected employer. Billboard links land above the street sign. The cat gets a dedicated crop and scrolls into view alongside the reply. `501` prints a linked route. Covered by transfer and short-phone tests. |
| Motion designer | **High.** The opening beat worked. Changing cities swapped vehicles too early, reversal flashed, markers moved up to 101 px and a slow first photo lost a whole shot. | Skyline and vehicle now share one reversible mask. The controls reserve their width. Inspected the paused mid-cut and tested marker coordinates. The workshop holds the previous photograph until the next one decodes, then cuts directly. Tested a delayed image. |
| Senior engineer | **High.** Back could leave a mismatched dialog. A terminal jump scrolled without moving focus or updating the address. The workshop continued after the photo scrolled away. | Back closes the story first and restores its trigger. Deep links and commands move focus to the destination. The observer watches the photo stage. Back/Forward, refresh, Tab, Escape and offscreen pause checks passed. |

## Engineering evidence

- [Nest scoring](https://github.com/bmar1/nest/blob/31eb8e665410e89923b325d9494f0d794437fd2f/src/main/java/com/nest/nestapp/service/SearchService.java#L261-L299): the fixture demonstrates a pending source, a partial result, a second poll and empty collection. Workers collect. A results poll can finalize after all sources finish or fail. The 140+ figure describes historical candidates ranked. Up to 20 are returned. The example uses preordered fixture IDs, not live listings.
- [Plated lookup order](https://github.com/bmar1/Plated/blob/dd877547bb14e2f1035ce153c6f42299e453d842/src/main/java/spring/demo/service/MealPlanService.java#L148-L205): a price already in the plan avoids a database read. A fresh stored price avoids a network request. A failed refresh leaves the price unavailable. The local example makes zero real requests.
- [Baseline fact ledger](BASELINE.md): the page omits the ambiguous OPS 80% and 37% figures and the unconfirmed proxy outage. Sikh Sparks describes the target audience. Workshop registrations, group membership and per-term reach are distinct.

## Verification

TypeScript, Vite, ESLint, command checks and `git diff --check` passed. [46 browser checks](../../portfolio-site/tests/portfolio.spec.ts) passed on both the development server and an isolated production preview. They cover the four lab routes, keyboard and touch paths, 320–1920 px widths, motion settings, image failures, disabled JavaScript and a blocked built entry script. The two live project links, both repositories and AWS Seneca returned HTTP 200 on HEAD requests.

Sampled hero copy, controls and navigation against rendered backdrops on all three city views at 320, 390, 768, 1280, 1440, 1920 and 2560 px. Samples met 4.5:1 for normal text and 3:1 for large text. This was a targeted check, not a full accessibility audit.

## Production samples

Main JavaScript fell from **124.27 to 87.58 kB gzip**. CSS changed from 25.97 to 30.17 kB gzip. The higher-resolution city and lab imagery bring the initial desktop transfer to 1.90 MB, up 0.16 MB from the original site. The original scroll reel alone occupied 3,913 px at 1440 × 900. The entire new Community section occupies 813 px.

| Viewport | FCP / LCP default | FCP / LCP reduced | Initial resources, before → after | Page height, before → after |
| --- | --- | --- | --- | --- |
| 1440 × 900 | 432 / 432 ms | 892 / 892 ms | 1.74 → 1.90 MB | 8,794 → 5,362 px |
| 768 × 1024 | 492 / 492 ms | 300 / 300 ms | 1.65 → 1.75 MB | 10,343 → 7,720 px |
| 390 × 844 | 220 / 372 ms | 356 / 356 ms | 1.50 → 1.48 MB | 10,613 → 8,009 px |

Same local Windows device and headless Chromium setup as the [baseline](BASELINE.md). One fresh context per cell, no throttling. Resource timing excludes HTML. All six captures ran without console or page errors. The sum of observed layout shifts without recent input stayed below 0.0014 per run.

A separate desktop trace of the Toronto cut recorded 35 animation-frame callbacks in 733 ms, ten gaps over 25 ms, two layouts and 18 paint events. This falls short of a steady 60 Hz in headless Chromium. One rain layer runs while the hero is visible and resting with motion enabled. It pauses offscreen and during transfers. Reduced motion had zero running animations at rest. The six photo holds now total 21.6 seconds plus decode time. These lab observations do not establish field performance or sustained device frame rates.

## Before publication

1. Confirm whether Summer 2027 means a co-op, full-time work or both, and the earliest start month. The current page says “Available Summer 2027.”
2. Confirm the classification of Liza Bilal Enterprise (Dec 2025–Apr 2026). The previous site lists Software Engineer, while the supplied one-page résumé omits this role. The site keeps the existing title and describes the reporting API without unconfirmed measurements.
3. Try a physical phone and time a first-time reader finding an outcome and contact route. Only emulation was available here.

## Run locally

Run the following in PowerShell from `portfolio-site` in the sibling checkout. The review preview uses port 4183. The production test runner launches its own server on 4187.

```powershell
npm.cmd run lint
npm.cmd run check
npm.cmd run build
npm.cmd test -- --workers=3 --reporter=list
$env:PLAYWRIGHT_PREVIEW = '1'
npm.cmd test -- --workers=3 --reporter=list
Remove-Item Env:PLAYWRIGHT_PREVIEW
npm.cmd run preview -- --host 127.0.0.1 --port 4183 --strictPort
```

[Approved plan](IMPLEMENTATION-PLAN.md) · [Baseline and tool setup](BASELINE.md) · [Résumé](../../portfolio-site/public/assets/Bilal_Umar_Resume_SWE.pdf)
