// Pre-renders every page to static HTML after `vite build`, so search engines and
// link previews (WhatsApp, Facebook, X) see real content, titles and descriptions.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const { render, pageSeo, siteUrl } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)
const template = await readFile(join(dist, 'index.html'), 'utf8')

// React 19 emits <title>, <meta> and <link> tags it hoists at the start of the output; move them into <head>.
const HEAD_TAG = /^(?:<title>[\s\S]*?<\/title>|<meta\b[^>]*\/?>|<link\b[^>]*\/?>)/

function toPage(appHtml) {
  let body = appHtml
  let head = ''
  for (let m = body.match(HEAD_TAG); m; m = body.match(HEAD_TAG)) {
    head += m[0]
    body = body.slice(m[0].length)
  }
  return template.replace('<!--app-head-->', head).replace('<!--app-html-->', body)
}

const paths = Object.keys(pageSeo)
for (const path of paths) {
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, toPage(await render(path)))
  console.log(`prerendered ${path}`)
}

// Served by Cloudflare (with a 404 status) for any URL that isn't a page.
await writeFile(join(dist, '404.html'), toPage(await render('/404')))
console.log('prerendered /404.html')

const today = new Date().toISOString().slice(0, 10)
const urls = paths
  .map((p) => `  <url>\n    <loc>${siteUrl}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${p === '/' ? '1.0' : '0.8'}</priority>\n  </url>`)
  .join('\n')
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
console.log('wrote sitemap.xml')

await rm(ssrDir, { recursive: true, force: true })
