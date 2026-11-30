import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tek klasörlük, sunucuya kolay taşınan üretim çıktısı (Dockerfile bunu kullanır).
  output: "standalone",
  poweredByHeader: false,
  // SQLite istemcisi yerel (native) modül kullandığı için paketlenmeden bırakılır.
  serverExternalPackages: ["@libsql/client", "libsql"],
  outputFileTracingIncludes: {
    "/**": ["./node_modules/@libsql/**/*", "./node_modules/libsql/**/*"],
  },
  experimental: {
    serverActions: {
      // Talep formundaki dosya yüklemeleri için (toplam 25 MB + pay).
      bodySizeLimit: "30mb",
    },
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
