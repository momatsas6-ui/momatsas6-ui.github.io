import type { NextConfig } from "next";

// دو حالت بیلد:
// 1) پیش‌فرض (سرور): output standalone + SQLite برای فرم مشاوره و صفحهٔ /admin
// 2) STATIC_MODE=1: خروجی کاملاً استاتیک (پوشهٔ out/) برای GitHub Pages و هر هاست استاتیک
//    (app/api و app/admin موقتاً از بیلد خارج می‌شوند — scripts/build-static.sh)
const isStatic = process.env.STATIC_MODE === "1";

const nextConfig: NextConfig = isStatic
  ? {
      output: "export",
      trailingSlash: true,
    }
  : {
      output: "standalone",
      cacheComponents: true,
      partialPrefetching: true,
    };

// Tailwind v4 از طریق Turbopack (در هر دو حالت)
nextConfig.turbopack = {
  rules: {
    "*.css": {
      loaders: ["@tailwindcss/turbopack"],
      as: "*.css",
    },
  },
};

export default nextConfig;
