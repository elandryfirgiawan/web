import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// Vercel sets this to the project's custom domain once one is connected, and to its vercel.app domain before that.
const siteUrl = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || 'elandryfirgiawan-web.vercel.app'}`

// Link previews and sitemaps need absolute URLs, so they are filled in at build time.
const siteMetadata = () => ({
  name: 'site-metadata',
  transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
  generateBundle() {
    const projects = readFileSync(new URL('./src/data/projects.js', import.meta.url), 'utf8')
    const slugs = [...projects.matchAll(/slug: '([^']+)'/g)].map((match) => `/projects/${match[1]}`)
    const paths = ['/', '/about', '/projects', ...slugs, '/skills', '/certificates', '/cv', '/contact']
    const urls = paths.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n')

    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    })
    this.emitFile({
      type: 'asset',
      fileName: 'robots.txt',
      source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
    })
  },
})

export default defineConfig({
  plugins: [react(), siteMetadata()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '::',
    port: 3000,
  },
})
