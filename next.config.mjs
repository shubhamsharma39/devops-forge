/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enables standalone output for optimised Docker builds.
  // Copies only the minimum files needed to run the app.
  output: 'standalone',
};

export default nextConfig;
