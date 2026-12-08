import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A Node server, not a static export: the contact form's route (src/app/api/contact) runs on it. The image copies
  // .next/standalone and runs its server.js (Dockerfile).
  output: "standalone",
  experimental: {
    // src/app/global-not-found.tsx: the pages' root layout is app/[lang]/layout.tsx, under a dynamic segment, so an
    // unmatched address has no layout to render a not-found.tsx in.
    globalNotFound: true,
  },
};

export default nextConfig;
