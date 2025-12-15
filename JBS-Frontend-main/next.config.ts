import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.jbsconsulting.co',
      },
      {
        protocol: 'https',
        hostname: 'jbsconsultingbackend-staging.up.railway.app',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.jbsconsulting.co",
          },
        ],
        destination: "https://jbsconsulting.co/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
