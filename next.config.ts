import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: process.cwd(),
  // Архивная статическая вёрстка: не должна попадать в trace/production-вывод.
  outputFileTracingExcludes: {
    "*": ["./legacy/**/*"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
