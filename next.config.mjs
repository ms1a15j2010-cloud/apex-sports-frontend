/** @type {import('next').NextConfig} */

const nextConfig = {
  

  images: {
    unoptimized: true,

    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.api-sports.io",
      },

      {
        protocol: "https",
        hostname: "media-4.api-sports.io",
      },

      {
        protocol: "https",
        hostname: "media-3.api-sports.io",
      },

      {
        protocol: "https",
        hostname: "crests.football-data.org",
      },
    ],
  },

  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination:
          "https://apex-sports-backend.vercel.app/api/:path*",
      },
    ];
  },
    async redirects() {
    return [
      "what-is-offside-in-football",
      "what-is-a-corner-kick-in-football",
      "what-is-a-goal-kick-in-football",
      "what-is-a-throw-in-in-football",
    ].map((slug) => ({
      source: `/articles/${slug}`,
      destination: "/articles/football-restarts-and-offside-explained",
      permanent: true,
    }));
  },
};

export default nextConfig;