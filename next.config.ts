import type { NextConfig } from 'next';

/**
 * Security-minded defaults established now; a real Content-Security-Policy
 * is intentionally NOT set here yet.
 *
 * Per Tech/Security Spec Section 6 ("do not blindly paste a restrictive
 * CSP that breaks legitimate functionality") and the Phase Plan's
 * dedicated Phase 13 security pass, CSP needs to be designed against the
 * final set of real asset origins (fonts, images, project preview media,
 * R3F/WebGL worker/blob needs, any future sandbox origin for Developer
 * Mode). Shipping a guessed CSP now risks silently breaking a later
 * theme's functionality in a way that's hard to trace back to this file.
 */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
