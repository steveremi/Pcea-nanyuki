import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Registration is closed (owner, 18 Dec 2026). The printed QR code points at
  // /register, so send every visit there to the survey instead.
  async redirects() {
    return [
      { source: "/register", destination: "/survey", permanent: false },
      { source: "/register/:path*", destination: "/survey", permanent: false },
    ];
  },
};

export default nextConfig;
