// Optional production-only build. Vite still reads vite.config.ts and index.html.
// Use npm run build for a development preview that includes the lab routes.
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { build, normalizePath } from 'vite'
import { BOARDS, REEL } from '../src/content/journey.ts'
import { PROJECTS } from '../src/content/projects.ts'

const source = (name: string) => normalizePath(resolve('src', name))

// Public URLs are not in Vite's module graph. These three groups are composed
// at runtime by Plaza.tsx, Leadership.tsx and Projects.tsx respectively.
const files = new Set([
  ...['ride', 'ride-tall'].flatMap(stem => ['.webp', '.mp4', '-glass.mp4'].map(ext => stem + ext)),
  'ride-tall-4k.webp', 'ride-tall-4k.mp4',
  ...REEL.map(shot => shot.file + '.webp'),
  'skyline-1280.webp', 'japantown.webp', 'spadina.webp',
].map(name => 'assets/express/' + name))

// Restrict discovery to literal public media URLs. Never copy entire folders,
// drafts or unrelated HTML experiments into the published directory.
const media = /\/(?:favicon\.svg|(?:assets|fonts)\/(?:[\w-]+\/)*[\w.-]+\.(?:webp|avif|png|jpe?g|svg|gif|mp4|webm|pdf|woff2?))\b/gi

await build({
  build: { outDir: 'dist-release', copyPublicDir: false },
  plugins: [{
    name: 'portfolio-release',
    enforce: 'pre',
    resolveId(id, importer) {
      // Bypass only the experimental router. Preserve main.tsx's CSS and mount.
      if (importer === source('main.tsx') && id === './Root') return source('App.tsx')
    },
    transform(code, id) {
      if (id !== source('content/projects.ts')) return
      // Projects.tsx spreads BOARDS over PROJECTS. Align the legacy image
      // defaults with the V1 screenshots so the bundle has no dangling URLs.
      for (const board of BOARDS) {
        const original = PROJECTS.find(project => project.id === board.id)?.shot
        if (original) code = code.replaceAll(original, board.shot)
      }
      return code
    },
    generateBundle: {
      order: 'post',
      async handler(_, bundle) {
        for (const file of Object.values(bundle)) {
          if (file.type === 'chunk' && file.moduleIds.some(id => id.startsWith(source('experiences') + '/'))) {
            this.error('Unexpected lab route in the main-site release.')
          }
          if (!/\.(?:js|css|html)$/.test(file.fileName)) continue
          const text = file.type === 'chunk' ? file.code : Buffer.from(file.source).toString('utf8')
          for (const url of text.match(media) ?? []) {
            const name = url.slice(1)
            if (!bundle[name]) files.add(name)
          }
        }
        // Verify before writing. An absent poster or misspelled path fails the build.
        for (const fileName of [...files].sort()) {
          const bytes = await readFile(resolve('public', fileName))
          this.emitFile({ type: 'asset', fileName, source: bytes })
        }
      },
    },
  }],
})
