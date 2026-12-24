import type { ImageLoaderProps } from "next/image";

/**
 * Custom image loader used only when building for static export (GITHUB_PAGES=true).
 * Returns the original asset path so images work directly from GitHub Pages without
 * requiring a Next.js image optimization server.
 */
export default function githubPagesImageLoader({ src }: ImageLoaderProps): string {
  return src;
}
