import type { MetadataRoute } from "next";
import { COMPANY } from "@/lib/data/company";

/** Served at /manifest.webmanifest, with the app icons of visual-identity/2-sizes. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: COMPANY.name,
    short_name: "Tech Craftsmen",
    start_url: "/",
    display: "browser",
    background_color: "#111111",
    theme_color: "#111111",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
