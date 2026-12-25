const path = require('path');
const { i18n } = require('./next-i18next.config')
const { initOpenNextCloudflareForDev } = require('@opennextjs/cloudflare');

module.exports = {
  i18n,
  outputFileTracingRoot: path.join(__dirname),
  // Marks this app as upgraded by the security agent flow (Next.js 16.4.6).
  experimental: {
    agentUpgrade: 'security',
  },
  // The cryptanalysis tab used to live at the misspelt /cryptoanalysis.
  redirects() {
    return [
      {
        source: '/encoder/:algorithm/cryptoanalysis',
        destination: '/encoder/:algorithm/cryptanalysis',
        permanent: true,
      },
      // Hebrew exists for the Atbash pages only. Next's locale detection
      // sends Hebrew browsers from / to /he, so the bare /he goes to the
      // explicit /en (detection skips prefixed paths: no loop).
      {
        source: '/he',
        destination: '/en',
        permanent: false,
        locale: false,
      },
      {
        source: '/he/:path((?!encoder/atbash(?:/|$)).*)',
        destination: '/:path',
        permanent: true,
        locale: false,
      },
      // One canonical host: www duplicates the whole site otherwise.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.cabinetnoir.eu' }],
        destination: 'https://cabinetnoir.eu/:path*',
        permanent: true,
        locale: false,
      },
    ];
  },
  // Deterministic styled-components class names, so SSR and client match.
  compiler: {
    styledComponents: true,
  },
  // Next 16 builds with Turbopack by default; the webpack() hook below is
  // only used with the explicit --webpack opt-out.
  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"]
    });

    return config;
  },
}

initOpenNextCloudflareForDev();
