/** @type {import('next').NextConfig} */
const nextConfig = {
  // Turbopack (default in Next.js 16) handles browser module exclusion natively.
  // An empty turbopack object silences the config-mismatch warning.
  turbopack: {},
}

export default nextConfig
