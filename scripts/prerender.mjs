import { PassThrough } from 'node:stream'
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import React from 'react'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server.js'
import { createServer } from 'vite'

const root = process.cwd()
const dist = resolve(root, 'dist')
// Charge .env.local / .env pour le pré-rendu local (sur Vercel, les variables
// projet sont déjà dans process.env et ont priorité — on n'écrase jamais).
for (const file of ['.env.local', '.env']) {
  try {
    const raw = await readFile(resolve(root, file), 'utf8')
    for (const line of raw.split('\n')) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/)
      if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '')
    }
  } catch { /* fichier absent : rien à charger */ }
}
const startMarker = '<meta name="prerender-head-start" content="true" />'
const endMarker = '<meta name="prerender-head-end" content="true" />'
const staticRoutes = [
  '/',
  '/a-propos',
  '/musique',
  '/ia-technologie',
  '/pedagogie',
  '/services',
  '/rma',
  '/culture-recherche',
  '/projets',
  '/journal',
  '/conferences',
  '/presse',
  '/videos',
  '/reservation',
  '/contact',
  '/thank-you',
  '/mentions-legales',
  '/confidentialite',
  '/cgu',
]

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char])
}

function pageHead(seo, site, assetMap = {}) {
  const cleanPath = !seo.path || seo.path === '/' ? '' : seo.path.replace(/\/+$/, '')
  const canonical = `${site.url}${cleanPath}`
  const image = seo.image.startsWith('http') ? seo.image : `${site.url}${seo.image}`
  const tags = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}">`,
    `<meta name="robots" content="${escapeHtml(seo.robots)}">`,
    `<link rel="canonical" href="${escapeHtml(canonical)}">`,
    `<link rel="alternate" hreflang="fr" href="${escapeHtml(canonical)}">`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(canonical)}">`,
    `<link rel="alternate" type="application/rss+xml" title="Le Journal du Musicien Augmenté — Hervé Nanfang" href="${escapeHtml(site.url)}/journal/rss.xml">`,
  ]

  // Preload des polices latines critiques (Instrument Serif + Space Grotesk)
  const serifFont = Object.entries(assetMap).find(([k]) => k.includes('instrument-serif-latin-400-normal') && k.endsWith('.woff2'))?.[1]
  const sansFont = Object.entries(assetMap).find(([k]) => k.includes('space-grotesk-latin-wght-normal') && k.endsWith('.woff2'))?.[1]
  if (serifFont) {
    tags.push(`<link rel="preload" as="font" type="font/woff2" href="${escapeHtml(serifFont)}" crossorigin>`)
  }
  if (sansFont) {
    tags.push(`<link rel="preload" as="font" type="font/woff2" href="${escapeHtml(sansFont)}" crossorigin>`)
  }

  // Preload prioritaire de l'image Hero LCP sur la page d'accueil
  if (cleanPath === '') {
    const heroLcpImg = assetMap['/src/assets/live-scene-piano.webp']
    if (heroLcpImg) {
      tags.push(`<link rel="preload" as="image" href="${escapeHtml(heroLcpImg)}" fetchpriority="high">`)
    }
  }

  tags.push(
    `<meta property="og:type" content="${escapeHtml(seo.type)}">`,
    `<meta property="og:site_name" content="${escapeHtml(site.name)}">`,
    '<meta property="og:locale" content="fr_FR">',
    `<meta property="og:title" content="${escapeHtml(seo.title)}">`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}">`,
    `<meta property="og:url" content="${escapeHtml(canonical)}">`,
    `<meta property="og:image" content="${escapeHtml(image)}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${escapeHtml(seo.title)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}">`,
    `<meta name="twitter:image" content="${escapeHtml(image)}">`,
  )
  const gscTokens = new Set(['p_ZbSiZ94DyZ5e9YEy3oLDXLvaszQGE7pKnPHAZFtzQ'])
  if (process.env.VITE_GOOGLE_SITE_VERIFICATION) {
    gscTokens.add(process.env.VITE_GOOGLE_SITE_VERIFICATION.trim())
  }
  for (const token of gscTokens) {
    tags.push(`<meta name="google-site-verification" content="${escapeHtml(token)}">`)
  }
  const bingToken = process.env.VITE_BING_SITE_VERIFICATION?.trim() || '8DF80077ED9D232B63A6B2865557E400'
  const pinterestToken = process.env.VITE_PINTEREST_DOMAIN_VERIFY?.trim() || '67154518be397028f4e8d887c127754b'
  tags.push(`<meta name="p:domain_verify" content="${escapeHtml(pinterestToken)}">`)
  tags.push('<meta name="yandex-verification" content="2fa82dd48c4067fa">')
  tags.push(`<meta name="msvalidate.01" content="${escapeHtml(bingToken)}">`)
  const schemas = seo.jsonLd ? (Array.isArray(seo.jsonLd) ? seo.jsonLd : [seo.jsonLd]) : []
  for (const schema of schemas) {
    const json = JSON.stringify(schema).replace(/</g, '\\u003c')
    tags.push(`<script type="application/ld+json" data-page-ld="true">${json}</script>`)
  }
  return tags.join('\n    ')
}

function injectHead(template, head) {
  const start = template.indexOf(startMarker)
  const end = template.indexOf(endMarker)
  if (start < 0 || end < start) {
    throw new Error('Prerender head markers are missing from dist/index.html')
  }
  return `${template.slice(0, start)}${head}${template.slice(end + endMarker.length)}`
}

function renderRoute(App, SeoContext, route) {
  return new Promise((resolveRender, rejectRender) => {
    let markup = ''
    let seo
    let stream
    const tree = React.createElement(
      StaticRouter,
      { location: route },
      React.createElement(
        SeoContext.Provider,
        { value: (input) => { seo = input } },
        React.createElement(App),
      ),
    )
    stream = renderToPipeableStream(tree, {
      onAllReady() {
        const output = new PassThrough()
        output.on('data', (chunk) => { markup += chunk.toString() })
        output.on('end', () => {
          if (!seo) {
            rejectRender(new Error(`No SEO metadata captured for ${route}`))
            return
          }
          resolveRender({ markup, seo })
        })
        stream.pipe(output)
      },
      onShellError: rejectRender,
      onError(error) {
        console.error(`Prerender error at ${route}:`, error)
      },
    })
  })
}

function outputPath(route) {
  return route === '/' ? resolve(dist, 'index.html') : resolve(dist, route.slice(1), 'index.html')
}

function sitemapXml(site, paths) {
  const entries = paths.map((path) => {
    const item = typeof path === 'string' ? { path } : path
    const cleanPath = !item.path || item.path === '/' ? '' : item.path.replace(/\/+$/, '')
    const url = `${site.url}${cleanPath}`
    const lastmod = item.lastmod ? `\n    <lastmod>${escapeHtml(item.lastmod)}</lastmod>` : ''
    return `  <url>\n    <loc>${escapeHtml(url)}</loc>${lastmod}\n  </url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`
}

const server = await createServer({
  configFile: resolve(root, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
})

try {
  const [{ default: App }, { SeoContext }, { ARTICLES }, { SITE }] = await Promise.all([
    server.ssrLoadModule('/src/App.tsx'),
    server.ssrLoadModule('/src/lib/seo.ts'),
    server.ssrLoadModule('/src/data/articles.ts'),
    server.ssrLoadModule('/src/data/site.ts'),
  ])
  const template = await readFile(resolve(dist, 'index.html'), 'utf8')
  const articleRoutes = ARTICLES.map((article) => `/journal/${article.slug}`)
  const routes = [...staticRoutes, ...articleRoutes]

  // Correspondance des imports d'actifs de dev (/src/assets/...) vers les fichiers hashés de prod (/assets/...)
  const assetMap = {}
  try {
    const manifestRaw = await readFile(resolve(dist, '.vite', 'manifest.json'), 'utf8')
    const manifest = JSON.parse(manifestRaw)
    for (const [key, val] of Object.entries(manifest)) {
      if (val.file) {
        assetMap[`/${key}`] = `/${val.file}`
      }
    }
  } catch (err) {
    console.warn('Vite manifest not loaded:', err.message)
  }

  // Copie de sécurité absolue : garantit que /src/assets/* renvoie toujours 200 en prod statique
  try {
    await cp(resolve(root, 'src', 'assets'), resolve(dist, 'src', 'assets'), { recursive: true })
  } catch (err) {
    console.warn('Could not copy src/assets to dist/src/assets:', err.message)
  }

  function rewriteAssetUrls(str) {
    let result = str
    for (const [srcUrl, distUrl] of Object.entries(assetMap)) {
      result = result.replaceAll(srcUrl, distUrl)
    }
    return result
  }

  for (const route of routes) {
    const { markup, seo } = await renderRoute(App, SeoContext, route)
    const processedMarkup = rewriteAssetUrls(markup)
    const html = injectHead(template, pageHead(seo, SITE, assetMap)).replace(
      '<div id="root"></div>',
      `<div id="root">${processedMarkup}</div>`,
    )
    const destination = outputPath(route)
    await mkdir(dirname(destination), { recursive: true })
    await writeFile(destination, html, 'utf8')
    if (route === '/rma') {
      const aliasDestination = outputPath('/a-laiz-academy')
      await mkdir(dirname(aliasDestination), { recursive: true })
      await writeFile(aliasDestination, html, 'utf8')
    }
  }

  const adminShell = injectHead(
    template,
    pageHead({
      title: 'Administration | Hervé Nanfang',
      description: 'Espace privé sécurisé — Hervé Nanfang.',
      path: '/admin',
      type: 'website',
      image: '/og-image.jpg',
      robots: 'noindex, nofollow',
    }, SITE, assetMap),
  )
  const adminShellPath = outputPath('/admin')
  await mkdir(dirname(adminShellPath), { recursive: true })
  await writeFile(adminShellPath, adminShell, 'utf8')

  const notFound = await renderRoute(App, SeoContext, '/not-found')
  const notFoundMarkup = rewriteAssetUrls(notFound.markup)
  const notFoundHtml = injectHead(template, pageHead(notFound.seo, SITE, assetMap)).replace(
    '<div id="root"></div>',
    `<div id="root">${notFoundMarkup}</div>`,
  )
  await writeFile(resolve(dist, '404.html'), notFoundHtml, 'utf8')

  const publishedRoutes = ARTICLES
    .filter((article) => article.status === 'Publié')
    .map((article) => ({
      path: `/journal/${article.slug}`,
      lastmod: (article.updatedAt || article.publishedAt || '').split('T')[0] || undefined,
    }))
  const xml = sitemapXml(SITE, [...staticRoutes, ...publishedRoutes])
  await writeFile(resolve(dist, 'sitemap.xml'), xml, 'utf8')
  await writeFile(resolve(root, 'public', 'sitemap.xml'), xml, 'utf8')

  console.log(`Prerendered ${routes.length} routes and 404.html; sitemap contains ${staticRoutes.length + publishedRoutes.length} URLs.`)
} finally {
  await server.close()
}