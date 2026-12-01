/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // The old placeholder testimonials page was replaced by the experience timeline
    return [{ source: "/testimonials", destination: "/experience", permanent: true }];
  },
};

module.exports = nextConfig;
