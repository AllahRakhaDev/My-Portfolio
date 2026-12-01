/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // The old placeholder testimonials page was replaced by the experience timeline
    return [
      { source: "/testimonials", destination: "/experience", permanent: true },
      // Old CV link, kept so links shared before the rename still work
      { source: "/resume.pdf", destination: "/Allah-Rakha-CV.pdf", permanent: true },
    ];
  },
};

module.exports = nextConfig;
