import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return ['/scholar', '/scholar/index.html'].map(source => ({ source, destination: '/', permanent: true }))
  },
}

export default nextConfig
