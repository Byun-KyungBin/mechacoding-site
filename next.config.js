/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return ['', '/en'].map(prefix => ({
      source: prefix + '/robotics-lab', destination: prefix + '/programs/lab', permanent: true
    }))
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};
module.exports = phase => {
  if (phase === 'phase-development-server' || phase === 'phase-production-build') require('./i18n/build.cjs')
  return nextConfig
};
