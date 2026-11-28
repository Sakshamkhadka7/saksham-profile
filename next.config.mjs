/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: process.cwd(),
  // Skip ESLint during production builds — linting runs locally/in CI instead
  eslint: { ignoreDuringBuilds: true },
  // Skip TypeScript type-check during builds for faster deploys
  typescript: { ignoreBuildErrors: true },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "latest-profile-backend.onrender.com" },
    ],
  },
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/skills", destination: "/expertise", permanent: true },
      { source: "/blog", destination: "/notes", permanent: true },
    ];
  },
  // Proxy all /api/proxy/* calls to the backend server-side.
  // The browser calls the same origin (no CORS), Next.js forwards server-to-server.
  async rewrites() {
    const backend =
      process.env.BACKEND_URL || "https://latest-profile-backend.onrender.com";
    return [
      {
        source: "/api/proxy/:path*",
        destination: `${backend}/api/:path*`,
      },
    ];
  },
};
export default nextConfig;
