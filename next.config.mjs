/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/study-in-india", destination: "/destinations/india", permanent: false },
      { source: "/study-in-malaysia", destination: "/destinations/malaysia", permanent: false },
      { source: "/find-a-course", destination: "/courses", permanent: false },
      { source: "/find-a-university", destination: "/universities", permanent: false },
      { source: "/find-a-scholarship", destination: "/scholarships", permanent: false },
      { source: "/discover", destination: "/courses", permanent: false },
      { source: "/support", destination: "/services", permanent: false },
    ];
  },
};

export default nextConfig;
