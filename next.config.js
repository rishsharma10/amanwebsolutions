/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://www.facebook.com",
      "frame-src 'self' https://wickervibes.com https://nirakt.com https://skillytalk.com",
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; '),
  },
];

const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  productionBrowserSourceMaps: false,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/services/ai-agent-development',
        destination: '/services/ai-agents',
        permanent: true,
      },
      {
        source: '/services/cloud-engineering',
        destination: '/services/cloud-development',
        permanent: true,
      },
      {
        source: '/web-development-company-chandigarh',
        destination: '/locations/chandigarh',
        permanent: true,
      },
      {
        source: '/web-designing-company-chandigarh',
        destination: '/locations/chandigarh',
        permanent: true,
      },
      {
        source: '/website-development-company-in-chandigarh',
        destination: '/locations/chandigarh',
        permanent: true,
      },
      {
        source: '/web-development-company-mohali',
        destination: '/locations/mohali',
        permanent: true,
      },
      {
        source: '/website-designing-company-mohali',
        destination: '/locations/mohali',
        permanent: true,
      },
      {
        source: '/web-development-company-panchkula',
        destination: '/locations/panchkula',
        permanent: true,
      },
      {
        source: '/web-development-company-tricity',
        destination: '/locations/tricity',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
