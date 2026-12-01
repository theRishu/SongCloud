import type { NextConfig } from "next";

// Two builds from one codebase:
//  - default: full Next.js app (UI + /api) — runs on the server as songcloud.service
//  - STATIC_EXPORT=1: UI only, exported to ./out for GitHub Pages at https://therishu.github.io/SongCloud
//    (the /api folder is left out of that build; the UI calls NEXT_PUBLIC_API_BASE instead)
const isStaticExport = process.env.STATIC_EXPORT === "1";
const basePath = isStaticExport ? "/SongCloud" : "";

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export" as const, trailingSlash: true } : {}),
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    // GitHub Pages has no image optimizer; images are loaded straight from their CDN
    unoptimized: isStaticExport,
    remotePatterns: [
      { protocol: "https", hostname: "i.scdn.co", pathname: "/**" },
      { protocol: "https", hostname: "pickasso.spotifycdn.com", pathname: "/**" },
      { protocol: "https", hostname: "*.spotifycdn.com", pathname: "/**" },
      { protocol: "https", hostname: "a.saavncdn.com", pathname: "/**" },
      { protocol: "https", hostname: "b.saavncdn.com", pathname: "/**" },
      { protocol: "https", hostname: "c.saavncdn.com", pathname: "/**" },
      { protocol: "https", hostname: "d.saavncdn.com", pathname: "/**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "ia801007.us.archive.org", pathname: "/**" },
      { protocol: "https", hostname: "*.archive.org", pathname: "/**" },
    ],
  },
};

export default nextConfig;
