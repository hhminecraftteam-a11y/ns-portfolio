/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs')
const path = require('path')

function main() {
  const root = process.cwd()
  const publicDir = path.join(root, 'public')
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://nazarka.dev'

  const staticRoutes = ['/', '/about', '/case-studies', '/services'].filter((r) => !r.includes('#'))
  const urls = staticRoutes.map((route) => ({ loc: `${base}${route}`, changefreq: 'weekly', priority: '1.0' }))

  const dataPath = path.join(root, 'data', 'projects.json')
  try {
    const projects = JSON.parse(fs.readFileSync(dataPath, 'utf-8'))
    if (Array.isArray(projects)) {
      projects.forEach((p) => {
        if (p && p.slug) {
          urls.push({ loc: `${base}/projects/${p.slug}`, changefreq: 'monthly', priority: '0.8' })
        }
      })
    }
  } catch (err) {
    console.warn('Could not read projects data for sitemap:', err.message)
  }

  const now = new Date().toISOString()
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls
      .map(
        (u) =>
          `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
      )
      .join('\n') +
    '\n</urlset>\n'

  fs.mkdirSync(publicDir, { recursive: true })
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xml, 'utf-8')
  console.log(`Wrote sitemap.xml with ${urls.length} URLs -> public/sitemap.xml`)
}

main()
