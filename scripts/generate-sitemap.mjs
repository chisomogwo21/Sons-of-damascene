#!/usr/bin/env node
/**
 * Generates public/sitemap.xml from all static routes + product slugs.
 * Run: node scripts/generate-sitemap.mjs
 * Also called automatically as part of postbuild via package.json.
 *
 * SITE_URL is read from VITE_SITE_URL env var, falling back to the GitHub Pages URL.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
const SITE_URL = (
  process.env.VITE_SITE_URL ||
  (vercelUrl ? `https://${vercelUrl}` : 'https://chisomogwo21.github.io/Sons-of-damascene')
).replace(/\/+$/, '')

// Static routes — add new pages here
const staticRoutes = [
  { path: '/',          changefreq: 'weekly',  priority: '1.0' },
  { path: '/products',  changefreq: 'weekly',  priority: '0.9' },
  { path: '/about',     changefreq: 'monthly', priority: '0.8' },
  { path: '/craftsman', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact',   changefreq: 'monthly', priority: '0.7' },
  { path: '/privacy',   changefreq: 'yearly',  priority: '0.3' },
  { path: '/terms',     changefreq: 'yearly',  priority: '0.3' },
]

// Extract product slugs from products.ts
const productsFilePath = path.join(rootDir, 'src', 'content', 'products.ts')
const productRoutes = []

if (fs.existsSync(productsFilePath)) {
  const code = fs.readFileSync(productsFilePath, 'utf8')
  const slugRegex = /slug:\s*['"]([^'"]+)['"]/g
  let match
  while ((match = slugRegex.exec(code)) !== null) {
    if (match[1]) {
      productRoutes.push({
        path: `/products/${match[1]}`,
        changefreq: 'monthly',
        priority: '0.8',
      })
    }
  }
}

const today = new Date().toISOString().split('T')[0]
const allRoutes = [...staticRoutes, ...productRoutes]

const urls = allRoutes
  .map(
    ({ path: p, changefreq, priority }) => `  <url>
    <loc>${SITE_URL}${p}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

const outPath = path.join(rootDir, 'public', 'sitemap.xml')
fs.writeFileSync(outPath, xml, 'utf8')
console.log(`[generate-sitemap] Written ${allRoutes.length} URLs (${SITE_URL}) to public/sitemap.xml`)

const distDir = path.join(rootDir, 'dist')
if (fs.existsSync(distDir)) {
  const distOutPath = path.join(distDir, 'sitemap.xml')
  fs.writeFileSync(distOutPath, xml, 'utf8')
  console.log(`[generate-sitemap] Written ${allRoutes.length} URLs (${SITE_URL}) to dist/sitemap.xml`)
}

