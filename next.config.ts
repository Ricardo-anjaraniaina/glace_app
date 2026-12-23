import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 31 jours : pour remplacer une photo, changer aussi son nom de fichier.
    minimumCacheTTL: 2678400,
  },
  // Anciennes pages de vente (voir le tag git v1-avec-vente).
  // Redirections temporaires : la vente pourrait revenir.
  async redirects() {
    return [
      "/boutique",
      "/panier",
      "/commandes",
      "/connexion",
      "/admin",
      "/admin/:path*",
    ].map((source) => ({ source, destination: "/", permanent: false }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
