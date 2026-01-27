import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/despliegue_cloudfare',
  assetPrefix: '/despliegue_cloudfare/',
  images: {
    unoptimized: true,
  },
}

export default nextConfig