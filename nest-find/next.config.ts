import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
 async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://nestfind.duckdns.org/api/:path*",
      },
    ];
},

};

export default nextConfig;

