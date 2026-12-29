import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getBlogPost } from "@/content/blog-posts";

const JUNK_PATHS = new Set(["/&", "/$", "/%26", "/%24"]);

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (JUNK_PATHS.has(pathname)) {
    return NextResponse.redirect(new URL("/", request.url), 308);
  }

  const slug = pathname.replace(/^\/blog\//, "").replace(/\/$/, "");

  if (!slug || slug.includes("/") || getBlogPost(slug)) {
    return NextResponse.next();
  }

  // Rewrite unknown blog URLs to an unmatched path so Next.js returns a real
  // HTTP 404 before the root loading UI starts streaming a 200 soft 404.
  return NextResponse.rewrite(new URL("/__missing-blog-post", request.url));
}

export const config = {
  matcher: ["/blog/:slug", "/&", "/$", "/%26", "/%24"],
};
