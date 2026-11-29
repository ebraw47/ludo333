import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/content/blog-posts";

export const metadata: Metadata = {
  title: "Ludo333 Blog: Pakistan Account, Download & Safety Guides",
  description:
    "Read original Ludo333 guides covering registration and login, APK download and install, JazzCash & EasyPaisa wallets, and safety checks for Pakistan.",
  keywords: [
    "Ludo333 blog",
    "Ludo333 registration",
    "Ludo333 login",
    "Ludo333 deposit",
    "Ludo333 withdrawal",
    "Ludo333 download",
    "Ludo333 safety Pakistan",
  ],
  alternates: {
    canonical: "https://ludo333.org.pk/blog",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "https://ludo333.org.pk/blog",
    title: "Ludo333 Blog: Original Guides for Pakistan",
    description:
      "Original account, download, payment, and safety guides researched for Ludo333 users in Pakistan.",
    images: [
      {
        url: "https://ludo333.org.pk/feature/og-image.webp",
        width: 512,
        height: 512,
        alt: "Ludo333 blog guides for Pakistan",
      },
    ],
  },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function BlogPage() {
  return (
    <main className="container mx-auto px-4 py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-400">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-accent">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-gray-300" aria-current="page">
            Blog
          </li>
        </ol>
      </nav>

      <header className="mx-auto mb-10 max-w-4xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
          Original Ludo333 research
        </p>
        <h1 className="mb-4 text-3xl font-bold text-accent md:text-5xl">
          Ludo333 Blog
        </h1>
        <p className="max-w-3xl text-lg leading-8 text-gray-300">
          Focused guides answer the questions Pakistani users search most:
          account setup, APK install, JazzCash &amp; EasyPaisa wallets, and
          safety. Every article was written specifically for Ludo333 from
          current search intent.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        {BLOG_POSTS.map((post, index) => (
          <article
            key={post.slug}
            className={`rounded-2xl bg-[#242B68] p-7 transition hover:-translate-y-1 hover:shadow-xl ${
              index === 0
                ? "border-2 border-[#FFC933]"
                : "border-2 border-gray-700 hover:border-accent"
            }`}
          >
            <div className="mb-4 flex flex-wrap items-center gap-3">
              {index === 0 && (
                <span className="rounded-full bg-[#FFC933] px-3 py-1 text-xs font-bold text-[#12153A]">
                  FEATURED
                </span>
              )}
              <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                {post.category}
              </span>
            </div>
            <h2 className="mb-4 text-2xl font-bold leading-tight text-white">
              {post.title}
            </h2>
            <p className="mb-5 leading-7 text-gray-300">{post.summary}</p>
            <div className="mb-5 flex flex-wrap gap-2 text-sm text-gray-400">
              <time dateTime={post.published}>{formatDate(post.published)}</time>
              <span aria-hidden="true">•</span>
              <span>{post.readTime}</span>
            </div>
            <Link
              href={`/blog/${post.slug}`}
              className="font-semibold text-accent hover:underline"
            >
              Read guide →
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
