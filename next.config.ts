import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const SECURITY_HEADERS = [
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
]

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  // Both options write their own text into AGENTS.md.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  headers: () => [{ source: '/:path*', headers: SECURITY_HEADERS }],
}

const withNextIntl = createNextIntlPlugin('./src/shared/i18n/request.ts')

export default withNextIntl(nextConfig)
