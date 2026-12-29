import type { NextConfig } from "next";
import { BLOG_POSTS } from "./src/content/blog-posts";

const CANONICAL_PAGE_SLUGS = [
  "download-ludo333",
  "deposit-money-in-ludo333",
  "withdraw-money-from-ludo333",
  "ludo333-for-pc",
  "ludo333-login",
  "ludo333-register",
  "about-us",
  "contact-us",
  "privacy",
  "disclaimer",
  "blog",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    unoptimized: true,
    formats: ["image/webp"],
    qualities: [75, 80, 85, 90, 100],
  },
  async redirects() {
    return [
      // React Flight keys previously looked like /download-ludo333-80.
      // Google crawled those strings as URLs; send them to the real page.
      ...CANONICAL_PAGE_SLUGS.map((slug) => ({
        source: `/${slug}-:n(\\d+)`,
        destination: `/${slug}`,
        permanent: true,
      })),
      ...BLOG_POSTS.map((post) => ({
        source: `/blog/${post.slug}-:n(\\d+)`,
        destination: `/blog/${post.slug}`,
        permanent: true,
      })),
      // Next.js/React stream markers that Google extracted as paths.
      { source: "/&", destination: "/", permanent: true },
      { source: "/\\$", destination: "/", permanent: true },
      { source: "/%26", destination: "/", permanent: true },
      { source: "/%24", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
