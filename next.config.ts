import type { NextConfig } from 'next'
import manifest from './src/site/manifest.json'
const nextConfig: NextConfig = {
  poweredByHeader: false,
  outputFileTracingIncludes: { '/**': ['./public/localized/pt/404.html'] },
  async rewrites() {
    return { beforeFiles: Object.values(manifest.routes).map(([slug]) => ({ source: '/' + slug, destination: '/localized/pt/' + (slug || 'index') + '.html' })) }
  },
  async redirects() {
    return [
      { source: '/pt', destination: '/', permanent: true },
      { source: '/pt/:path+', destination: '/:path+', permanent: true },
      ...['/index.html', '/scholar', '/scholar/index.html'].map(source => ({ source, destination: '/', permanent: true })),
      { source: '/contacto', destination: '/contato', permanent: true },
      { source: '/servicos/limpeza-de-estofos', destination: '/servicos/limpeza-de-estofados', permanent: true },
      ...Object.entries(manifest.routes).filter(([page]) => page !== 'index').map(([page, [slug]]) => ({ source: '/' + page + '.html', destination: '/' + slug, permanent: true })),
      ...Object.entries(manifest.routes).map(([page, [slug]]) => ({ source: '/charitize/' + page + '.html', destination: '/' + slug, permanent: true })),
    ]
  },
}
export default nextConfig
