import type { NextConfig } from "next";

const PAGES = ["how-it-works", "about", "contact", "privacy", "terms"];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keep links to the old static site's .html URLs working.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/index-th.html", destination: "/th", permanent: true },
      ...PAGES.flatMap((page) => [
        { source: `/${page}.html`, destination: `/${page}`, permanent: true },
        { source: `/${page}-th.html`, destination: `/th/${page}`, permanent: true },
      ]),
    ];
  },
};

export default nextConfig;
