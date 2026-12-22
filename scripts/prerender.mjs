/**
 * Writes a static HTML file for every route (dist/<path>/index.html), so
 * Telegram, Google and other clients that do not run JavaScript get the right
 * <title>, description, og:* tags and page text.
 *
 * Runs after `vite build` and `vite build --ssr src/entry-server.tsx`. The
 * markup comes from src/entry-server.tsx, the head tags from src/seo.ts.
 * No inline script is added, so the CSP in firebase.json stays as it is.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const template = await readFile(join(dist, 'index.html'), 'utf8')
const SEO_BLOCK = /<!-- seo:start[\s\S]*?<!-- seo:end -->/
// index.html keeps its boot screen (a fixed overlay) inside #root. The page
// markup is added next to it, so visitors still get the same intro hand-over.
const ROOT_OPEN = '<div id="root">'
if (!SEO_BLOCK.test(template) || !template.includes(ROOT_OPEN)) {
  throw new Error('[prerender] index.html da seo:start/seo:end yoki <div id="root"> topilmadi')
}

const { prerender } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

// React 19 emits <title>/<meta>/<link> from <Seo> at the top of the markup when
// it renders a fragment. The head already has them, so they leave the body.
const HOISTED = /^(?:<title>[^<]*<\/title>|<meta [^>]*\/?>|<link rel="(?:canonical|alternate)"[^>]*\/?>)+/

let count = 0
for (const page of prerender()) {
  const body = page.html.replace(HOISTED, '')
  const html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${page.lang}">`)
    .replace(SEO_BLOCK, page.head)
    .replace(ROOT_OPEN, `${ROOT_OPEN}${body}`)
  const file = page.path === '/' ? join(dist, 'index.html') : join(dist, page.path.slice(1), 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html, 'utf8')
  count += 1
}

await rm(ssrDir, { recursive: true, force: true })
console.log(`[prerender] ${count} ta sahifa yozildi`)
