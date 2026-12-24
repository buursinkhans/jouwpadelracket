import type { NextConfig } from 'next';
import { POSTHOG_ASSETS_ORIGIN, POSTHOG_INGEST_ORIGIN, POSTHOG_PROXY_PATH } from './src/lib/analytics/posthog';
import { contentSecurityPolicy } from './src/security/csp';

const SECURITY_HEADERS = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy({ dev: process.env.NODE_ENV === 'development' }) },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  // Keep the site out of search engines until launch: the temporary Netlify address is public. Set SITE_LIVE=1
  // in Netlify (and redeploy) once jouwpadelracket.nl is ready to be indexed.
  ...(process.env.SITE_LIVE === '1' ? [] : [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      { source: `${POSTHOG_PROXY_PATH}/static/:path*`, destination: `${POSTHOG_ASSETS_ORIGIN}/static/:path*` },
      { source: `${POSTHOG_PROXY_PATH}/array/:path*`, destination: `${POSTHOG_ASSETS_ORIGIN}/array/:path*` },
      { source: `${POSTHOG_PROXY_PATH}/:path*`, destination: `${POSTHOG_INGEST_ORIGIN}/:path*` },
    ];
  },
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }];
  },
  async redirects() {
    return [
      {
        source: `/:path((?!${POSTHOG_PROXY_PATH.slice(1)}(?:/|$)).+)/`,
        destination: '/:path',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
