import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    // Blog kapak görselleri Cloudinary'den gelir
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
  experimental: {
    serverActions: {
      // Panelden görsel yükleme (API tarafı sınırı 8 MB)
      bodySizeLimit: "9mb",
    },
  },
  partialPrefetching: true,
  // Older URLs (template / foreoffical.com page paths) → their Fore Sport counterparts
  async redirects() {
    return [
      { source: "/:lang/services", destination: "/:lang/manufacturing", permanent: true },
      { source: "/:lang/production", destination: "/:lang/manufacturing", permanent: true },
      { source: "/:lang/private-label", destination: "/:lang/manufacturing", permanent: true },
      { source: "/:lang/manufacturers", destination: "/:lang/products", permanent: true },
      { source: "/:lang/collections", destination: "/:lang/products", permanent: true },
      { source: "/pages/fore-catalog", destination: "/en/products", permanent: true },
      { source: "/pages/fore-catalog-tr", destination: "/tr/products", permanent: true },
      { source: "/pages/fore-about", destination: "/en/about", permanent: true },
      { source: "/pages/fore-about-tr", destination: "/tr/about", permanent: true },
      { source: "/pages/fore-contact", destination: "/en/contact", permanent: true },
      { source: "/pages/fore-contact-tr", destination: "/tr/contact", permanent: true },
      { source: "/pages/fore-home-tr", destination: "/tr", permanent: true },
    ];
  },
  turbopack: {
    // Project root (a stray package-lock.json in the home folder would otherwise be picked up)
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
