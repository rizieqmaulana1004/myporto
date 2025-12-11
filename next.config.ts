import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export sebagai static HTML buat cPanel hosting
  output: 'export',

  // Biar gambar bisa di-export juga
  images: {
    unoptimized: true,
  },

  // Trailing slash biar routing di cPanel bener
  trailingSlash: true,
};

export default nextConfig;
