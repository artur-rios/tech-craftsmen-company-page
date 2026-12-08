import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A Node server, not a static export: the contact form's route (src/app/api/contact) runs on it. The image copies
  // .next/standalone and runs its server.js (Dockerfile).
  output: "standalone",
};

export default nextConfig;
