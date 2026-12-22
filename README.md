# Bilal Umar, portfolio

A one-page portfolio set in Night City. The train crosses the hero, follows my
jobs across a district map, and pulls into the platform where the student groups
I run are. Backend work first, Cyberpunk everywhere else.

**Live:** [portfolio-phi-pied-51.vercel.app](https://portfolio-phi-pied-51.vercel.app)

## Run it

```bash
cd portfolio-site
npm install
npm run dev
```

```bash
npm run build     # production build
npm test          # browser tests (first time: npx playwright install chromium)
npm run check     # command parser checks
npm run lint
```

`npx tsx scripts/shoot-main.ts <label>` saves a screenshot of every section
while the dev server is running.

## Where things are

| Path | What |
| --- | --- |
| `portfolio-site/src/content` | Every fact, date, number, and link |
| `portfolio-site/src/content/journey.ts` | The main page's own wording |
| `portfolio-site/src/sections` | One file per section |
| `portfolio-site/src/styles` | Main site styles |
| `portfolio-site/src/experiences` | Older experiments, at `/lab` |
| `DESIGN.md` | The design rules |

React 19, TypeScript, Vite, and Framer Motion.

## Contact

[LinkedIn](https://www.linkedin.com/in/bmar1) or [GitHub](https://github.com/bmar1).

---

Fan-made and unofficial. Cyberpunk 2077 belongs to CD PROJEKT RED.
