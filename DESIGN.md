# Design notes: Night City Express

The main site is one trip through Night City. Each section is a place on the
line, and the train is the thread: it crosses the hero, runs along the district
map, and pulls into the Community platform.

Styles live in `portfolio-site/src/styles/` and are scoped under `.nc`. The lab
routes (`/lab`, `/braindance`, `/metro`, `/breach`) keep their own look.

## How loud each section is

| Section | Volume | Layout | Background |
| --- | --- | --- | --- |
| Hero | Loudest | Full screen, type over a scene | City skyline, three views |
| Experience | Medium | List beside a map | Drawn district map |
| Projects | Loud | Two overlapping billboards | Spadina at night, street level |
| Community | Loud and warm | A recording: scrolling scrubs through one workshop to the group photo | The workshop photos themselves |
| Off the clock | Medium | Photo grid | Teal ambient light |
| Contact | Medium | Portrait beside a working terminal | A dark screen with scanlines |

No two sections share a background. A new one should bring its own.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `--night` | `#060a10` | Page background |
| `--plate` | `#08131d` | Raised surfaces |
| `--yellow` | `#fcee0a` | Main action, current item, AWS line |
| `--cyan` | `#62eff7` | Technical detail, planned route, hologram |
| `--gdg` | `#ff5c8a` | GDG line only |
| `--lamp` | `#ffb765` | Warm light. Community only |

Warmth comes from light sources (lanterns, windows, signs), never from beige or
paper surfaces.

## Type

- Barlow Condensed 700, skewed, for the big section names
- Instrument Sans for everything people read
- IBM Plex Mono for dates and tech names only
- One-off faces belong to one object each: Anton (Nest), Lobster (Plated),
  Tilt Neon (the Community sign), Doto (train screens), Permanent Marker (tags),
  Chakra Petch and Share Tech Mono (Off the clock)

All fonts are self-hosted in `public/fonts`.

## Rules

- A recruiter who has never played the game has to understand every line.
  References are extras, never labels.
- No boot screens, scanline cards, fake terminal labels, or numbered sectors.
- Write like Bilal talks. Short sentences, no slogans.
- Numbers come from `src/content`. Nothing gets rounded up or invented.
- An upcoming role never lists results.
- Motion runs once or answers an action. Everything rests under
  `prefers-reduced-motion`.
- Check every background at full size before shipping it. In-game ads are not
  all safe for a hiring page (one sign in `japantown.webp` is painted over).

## Protected

Ask Bilal before changing the wordmark (`wordmark.webp`), the city hero, or the
idea of the holocall in Contact.
