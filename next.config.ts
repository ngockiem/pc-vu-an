import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        trailingSlash: true,
      }
    : {}),
  images: {
    ...(isGithubPages
      ? {
          loader: "custom",
          loaderFile: "./lib/image-loader.ts",
        }
      : {
          formats: ["image/avif", "image/webp"],
          minimumCacheTTL: 60 * 60 * 24 * 30,
          deviceSizes: [640, 750, 828, 1080, 1200, 1600],
          imageSizes: [32, 48, 64, 96, 128, 256, 384],
        }),
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
