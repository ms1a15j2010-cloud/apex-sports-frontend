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
    const to = (slugs, dest) =>
      slugs.map((slug) => ({ source: `/articles/${slug}`, destination: dest, permanent: true }));
    return [
      ...to(["what-is-offside-in-football","what-is-a-corner-kick-in-football","what-is-a-goal-kick-in-football","what-is-a-throw-in-in-football"], "/articles/football-restarts-and-offside-explained"),
      ...to(["what-is-a-free-kick-in-football","what-is-a-penalty-kick-in-football","what-is-a-yellow-card-in-football","what-is-a-red-card-in-football","what-is-handball-in-football"], "/articles/football-fouls-cards-and-penalties-explained"),
      ...to(["what-is-added-time-in-football","what-is-extra-time-in-football","what-is-a-substitution-in-football"], "/articles/football-match-time-and-substitutions-explained"),
      ...to(["what-is-a-clean-sheet-in-football","what-is-a-hat-trick-in-football","what-is-a-football-fixture"], "/articles/football-clean-sheets-hat-tricks-and-fixtures-explained"),
      ...to(["what-is-a-football-formation"], "/articles/football-formations-explained"),
    ];
  },
};

export default nextConfig;