import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Registration is closed (owner, 18 Dec 2026). The printed QR code points at
  // /register: it now opens the Haven pilot page, which then leads to the survey.
  async redirects() {
    return [
      { source: "/register", destination: "/pilot", permanent: false },
      { source: "/register/:path*", destination: "/pilot", permanent: false },
    ];
  },
};

export default nextConfig;
