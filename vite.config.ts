import { defineConfig } from 'vitest/config'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { business } from './src/config/business.ts'

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!)
const domain = business.domain ? new URL(business.domain).origin : ''
const title = `${business.name} | Software a medida en México`
const image = domain + business.brand.social

function businessMetadata(): Plugin {
  return {
    name: 'business-metadata',
    transformIndexHtml(html) {
      const tags = [
        `<title>${escapeHtml(title)}</title>`,
        ...Object.entries({ description: business.description, 'twitter:card': 'summary_large_image', 'twitter:title': title, 'twitter:description': business.description, 'twitter:image': image, 'twitter:image:alt': business.name }).map(([key, value]) => `<meta name="${key}" content="${escapeHtml(value)}">`),
        ...Object.entries({ 'og:type': 'website', 'og:locale': 'es_MX', 'og:site_name': business.name, 'og:title': title, 'og:description': business.description, 'og:image': image, 'og:image:alt': business.name, ...(domain ? { 'og:url': domain + '/' } : {}) }).map(([key, value]) => `<meta property="${key}" content="${escapeHtml(value)}">`),
        `<link rel="icon" type="image/svg+xml" href="${escapeHtml(business.brand.favicon)}">`,
        `<link rel="apple-touch-icon" href="${escapeHtml(business.brand.apple)}">`,
        ...(domain ? [`<link rel="canonical" href="${escapeHtml(domain)}/">`] : []),
      ]
      const schema = { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: business.name, founder: { '@type': 'Person', name: business.owner }, description: business.description, areaServed: { '@type': 'Country', name: business.location }, ...(domain ? { url: domain, image } : {}) }
      tags.push(`<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`)
      return html.replace('<!-- business-metadata -->', tags.join('\n    '))
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${domain ? `Sitemap: ${domain}/sitemap.xml\n` : ''}` })
      if (domain) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escapeHtml(domain)}/</loc></url></urlset>\n` })
    },
  }
}
export default defineConfig({
  plugins: [react(), tailwind(), businessMetadata()],
  test: { environment: 'jsdom', include: ['tests/**/*.test.{ts,tsx}'], setupFiles: ['tests/setup.ts'] },
})
