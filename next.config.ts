import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      // placeholder host used until real media is uploaded to the CMS
      { protocol: 'https', hostname: 'picsum.photos' },
    ],
  },
  experimental: {
    // Sanity Studio ships ESM-only packages that benefit from this
    optimizePackageImports: ['@sanity/image-url', '@phosphor-icons/react'],
  },
}

export default nextConfig
