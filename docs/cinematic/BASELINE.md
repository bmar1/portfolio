# Phase 1 · Portfolio before the redesign

24 December 2026 · [Approved plan](IMPLEMENTATION-PLAN.md) · [Source `114b79a`](https://github.com/bmar1/portfolio/commit/114b79a7865093aa50a67371bac5b7e7316265bf)

This is a historical snapshot. All references to the current build and source below describe the starting revision. [See the redesign results](HANDOFF.md).

**Recommendation for review:** open with the OPS migration and let the visitor break one source in a simulated Nest search. The current skyline, lettering and train already establish a distinctive setting. The first screen can do more to explain who Bilal is and what he shipped. The 501 Queen destination already exists on the train; the proposed route gives that detail a role beyond the hero.

## See the current site

[Phone · 390 × 844](before-390.jpg) · [Tablet · 768 × 1024](before-768.jpg) · [Desktop · 1440 × 900](before-1440.jpg)

Read left to right: hero, experience, projects, community, off the clock, contact. Each image shows the section's entry viewport. The [interaction sheet](before-actions.jpg) shows Toronto, Nest collection, Plated and the group photo. The [motion comparison](before-motion.jpg) pairs default motion on the left with reduced motion on the right, at arrival and at the workshop finale.

| Perspective | Evidence from the current build | What to test after approval |
| --- | --- | --- |
| Recruiter | On a phone, Experience and Resume fit above the fold. The introduction mentions backend work but omits a direct job title, Toronto and availability. The expanded OPS description repeats its figures. The AWS results appear in the final workshop frame. | Keep both links in view. Try the 22-screen migration as the opener. Time how quickly a first-time visitor finds a result, availability and contact. |
| Cyberpunk enthusiast | The 501 Queen sign, clickable district map, competing rooftop ads, landlord joke and typed portrait are specific to Bilal. Choosing Toronto changes the hero, but the choice currently ends there. | Carry the destination into the next scene and let an action change the outcome of the project demo. Keep the direct jumps. |
| Motion designer | At 390 px the train spans the screen under the links. By the time the Nest diagram is visible, the billboard has scrolled away. The workshop takes 4.35 viewport heights in both motion modes. | Give the train one clear stopping point. Stage the phone failure sequence entirely in the diagram. Lead with the group photo and offer playback by choice. |
| Senior engineer | The project stories diverge from public source in the scoring and price lookup paths. The site passes existing tests, yet a blocked entry bundle hides both fallback actions. | Compare the demo states with the pinned code below. Exercise a failed script download as well as disabled JavaScript. |

These are review findings, not measured responses from first-time visitors. Two tablet details also need attention: at 768 px the Westbrook button reaches x = 773, clipping its label despite no document overflow. The email address and résumé extension break across lines beside the portrait.

## Claim ledger

The [shipped résumé](../../portfolio-site/public/assets/Bilal_Umar_Resume_SWE.pdf) matched the downloaded résumé byte for byte. It documents Bilal's claims; public code can establish control flow, but cannot establish user counts or workplace measurements.

| Topic | Evidence and proposed treatment |
| --- | --- |
| Hiring timeline | Résumé: **Infotech Research**, incoming Software Engineer Intern, Winter 2027. [Roles](../../portfolio-site/src/content/experience.ts) shortens the name to Infotech. The page gives August 2027 graduation and Summer 2027 availability. Confirm whether the search is for co-op, full-time or both, and recheck current employment before publication. |
| Ontario Public Service | Fall 2026, .NET and React, 22 backend configuration screens, platform serving 120+ Ministry of Finance users. The résumé says “80% of total”; the site says “80% of the platform.” Use 22 until the denominator is explicit. The résumé attributes two weeks saved to a verified repair workflow and 37% less PR review effort to an Azure DevOps extension. Ask what was measured, against which baseline and over what period. |
| Sikh Sparks | [Main copy](../../portfolio-site/src/content/journey.ts) claims adoption by 100+ organizations. The résumé says **targeting** 100+. Lead with publishing time falling from 4+ minutes to under 30 seconds per post and the 200+ daily messages consolidated. |
| Liza Bilal Enterprise | The site lists December 2025–April 2026, 200+ users, 22% faster initial load and 2+ hours saved weekly. This role is absent from the one-page résumé. Confirm the measurements with Bilal before featuring them. |
| Nest | The résumé reports 150+ searches, results in under 30 seconds and 140+ listings **ranked** per search. [Project copy](../../portfolio-site/src/content/projects.ts) calls them returned results and describes separate worker scoring. The queue-mode API returns up to **20**. Keep observed volume distinct from an example run or guarantee. |
| Plated | The résumé reports 100+ users, 400+ recipes and 86% test coverage. It describes three data types, not three recipe feeds. Confirm coverage scope, which integrations are active, and the [reverse-proxy incident](../../portfolio-site/src/content/projects.ts) before treating the numbers as current or describing the outage. |
| Community | Résumé: founded Seneca's AWS group, 90+ members, 20+ certification vouchers and $400+ in AWS credits. The [workshop notes](../../portfolio-site/src/content/journey.ts) give 60 signups, not attendance, and 93 Meetup members by December. [GDG](../../portfolio-site/src/content/leadership.ts): former president, 3+ workshops, 120+ students **per term**. Keep membership, registrations and attendance separate. |

### Two engineering stories checked against source

- **Nest:** [Polling and top 20](https://github.com/bmar1/nest/blob/31eb8e665410e89923b325d9494f0d794437fd2f/src/main/java/com/nest/nestapp/service/SearchService.java#L161-L189) · [Locked finalization](https://github.com/bmar1/nest/blob/31eb8e665410e89923b325d9494f0d794437fd2f/src/main/java/com/nest/nestapp/service/SearchService.java#L261-L299). In queue mode a slow source delays the result even while the others continue collecting. Once each task is `DONE` or `FAILED`, a results poll can finalize the job and score once. With no usable listings the job fails.
- **Plated:** [Lookup order and refresh](https://github.com/bmar1/Plated/blob/dd877547bb14e2f1035ce153c6f42299e453d842/src/main/java/spring/demo/service/MealPlanService.java#L148-L205). A local hit bypasses the database. A fresh database value avoids an external lookup. An expired value triggers a refresh; failure returns an empty result. The [README](https://github.com/bmar1/Plated/blob/dd877547bb14e2f1035ce153c6f42299e453d842/README.md#L184-L186) names TheMealDB, Walmart and Nutritionix. [NutritionService](https://github.com/bmar1/Plated/blob/dd877547bb14e2f1035ce153c6f42299e453d842/src/main/java/spring/demo/service/NutritionService.java#L1-L4) marks the Nutritionix service deprecated.

## Current motion inventory

Durations below come from source. Stills show framing and end states, not playback quality.

| Scene | Behavior at the starting revision |
| --- | --- |
| [Hero](../../portfolio-site/src/sections/Hero.tsx) | Train enters over 2,100 ms and replays on pointer selection. Scrolling maps to 55% train travel and 10% skyline drift. Other views mount after 2 seconds or on selection. City opacity changes over 600 ms. The [wordmark](../../portfolio-site/src/index.css) has a 7-second repeating glitch cycle. |
| [District map](../../portfolio-site/src/components/DistrictMap.tsx) | Draws near the viewport. A selection interpolates along the route from the current position over `min(1200, 420 + 1.3 × distance)` ms, or snaps with reduced motion. |
| [Billboards and panels](../../portfolio-site/src/styles/express.css) | 600 ms sign shift, 400 ms facade filter, 240 ms story entrance and a repeating 900 ms flow on active paths. |
| [AWS 101](../../portfolio-site/src/sections/Leadership.tsx) | Six scroll-linked photos. The reel spans `100 + (5 + 0.4) × 62 = 434.8svh`. Reduced motion switches the wipes to cuts while retaining the full scroll distance. |
| [Holocall](../../portfolio-site/src/styles/call.css) | The [portrait](../../portfolio-site/src/components/TextPortrait.tsx) samples a photo into letters on canvas. The figure and beam have a 6-second loop. The heading caret runs six 1.1-second cycles. Contact links are independent of terminal commands. |

## Build and browser baseline

**Checkout:** `portfolio-cinematic` on `redesign/501-connection`. Run commands from `portfolio-site`. The original checkout is the sibling directory `../portfolio` on `main`.

Windows · Node 24.12.0 · npm 11.6.2 · Vite 7.3.1 · Playwright 1.65.0 · headless Chromium 158.0.8127.18.

| Check | Result |
| --- | --- |
| `npm.cmd ci --no-audit --no-fund` | 205 packages installed from the existing lockfile. |
| `npm.cmd run lint` · `npm.cmd run check` | ESLint and terminal command checks passed. |
| `npm.cmd run build` | TypeScript and Vite passed. Main JS 379.68 kB (124.27 kB gzip); CSS 128.72 kB (25.97 kB gzip). |
| `npm.cmd test -- --reporter=list --workers=3` | 30 passed. [Playwright config](../../portfolio-site/playwright.config.ts) uses the development server. The [no-JS test](../../portfolio-site/tests/portfolio.spec.ts#L22-L28) points directly to port 5173. |
| Separate production preview | Playwright captured 11 states per viewport and preference, 66 images in total. All six normal capture runs completed without page or console errors. The separate bundle-failure probe below intentionally blocked a request. |

**Failure probe.** On the built `/` at 768 px, a normal load showed Experience and Resume. Disabling scripting showed Email me and Resume. Allowing inline scripting but aborting `/assets/index-3dWFLBvk.js` left neither link visible. [The inline script](../../portfolio-site/index.html#L45-L49) hides the actions before React starts. The app uses `createRoot` to replace the static markup.

**Local lab sample.** One fresh browser context per cell, default then reduced motion, desktop first. No CPU or network throttling. Viewport sizes in CSS pixels, not physical devices. Sampled after fonts were ready, an arrival screenshot and about 2.4 seconds of waits, before scrolling.

| Viewport | FCP / LCP, default | FCP / LCP, reduced | Initial resources | Page / reel height | Résumé bottom |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1440 × 900 | 308 / 640 ms | 136 / 220 ms | 1.74 MB | 8,794 / 3,913 px | 650 px |
| 768 × 1024 | 128 / 304 ms | 148 / 260 ms | 1.65 MB | 10,343 / 4,452 px | 611 px |
| 390 × 844 | 112 / 220 ms | 68 / 196 ms | 1.50 MB | 10,613 / 3,670 px | 662 px |

Resource totals sum `PerformanceResourceTiming.transferSize`, excluding the HTML document. The sum of observed layout shifts without recent input was 0 on desktop and tablet, about 0.0002 on phone. At the sample point `document.getAnimations()` reported 13 entries by default and zero with reduced motion. The train changed position only in the default runs. These observations do not measure frame rate, field Core Web Vitals or the speed benefit of a motion preference.

Raw JPGs, JSON samples and the local capture helper live in ignored `docs/cinematic/captures.local/`. The stand-alone Taste browser inspector stopped after the first frame; the sheets and measurements above come from the completed Playwright preview. A separate Taste source-style scan flagged 62 failures and two warnings, including intentional brand choices. Treat those as design review prompts, separate from ESLint.

## Project tools

OpenCode's project list reports **46** skills under `.agents/skills`: 13 existing Taste skills plus 33 additions. [The v2 lockfile](../../portfolio-site/skills-lock.json) records sources and versions. The CLI refreshed the stored hashes for the original entries; their tracked files have no changes. A frozen install dry run recognized all 46.

| Source | Added | Use in this proposal |
| --- | ---: | --- |
| [iArt motion-skills](https://github.com/iart-ai/motion-skills) | 10 | Full core collection. Motion direction and animation principles inform the focal point, timing grid and resting frames. |
| iArt web animation, motion design, kinetic typography and map collections | 13 | Web transitions, reduced motion, frame budgets, ASCII, wordmark, composition, color, type and route movement. |
| [GreenSock GSAP skills](https://github.com/greensock/gsap-skills) | 8 | Timeline ownership, responsive cleanup and performance review. |
| Hallmark and Impeccable | 2 | Layout and interface critique. |
| Desloppify, installed separately | 1 | OpenCode skill document v7 at `.opencode/skills/desloppify/SKILL.md`. Tool 1.0 via uv 0.13.15 and managed Python 3.12.16. |

That makes **34 added skills**. To restore the ignored copies from `portfolio-site` on a fresh Windows checkout with these setup files:

```powershell
npx.cmd --yes skills@1.12.2 install --agent opencode --frozen-lockfile --no-telemetry
uvx --managed-python --python 3.12 --from desloppify==1.0 desloppify update-skill opencode
```

**Review point:** choose the opening emphasis, confirm the Summer 2027 role type and the OPS measurements, and indicate whether there is usable workshop footage. The proposed edit also works with the existing photographs.
