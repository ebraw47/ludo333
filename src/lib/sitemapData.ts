import { BLOG_POSTS } from "@/content/blog-posts";

export const SITE_URL = "https://ludo333.org.pk";
const LAST_MODIFIED = "2026-12-23";

export type SitemapImage = {
  path: string;
  title: string;
  caption: string;
};

export type SitemapPage = {
  path: string;
  lastModified: string;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
  images?: SitemapImage[];
};

const corePages: SitemapPage[] = [
  {
    path: "/",
    lastModified: LAST_MODIFIED,
    changeFrequency: "daily",
    priority: 1,
    images: [
      {
        path: "/ludo333.webp",
        title: "Ludo333 official app icon",
        caption: "Official Ludo333 app icon for the Pakistan Android APK guide",
      },
      {
        path: "/ludo333-logo.webp",
        title: "Ludo333 official logo",
        caption: "Official Ludo333 logo",
      },
      {
        path: "/screens/home.webp",
        title: "Ludo333 home lobby",
        caption: "Hot Mini Games Slot Poker lobby with jackpot and deposit",
      },
      {
        path: "/screens/deposit-online.webp",
        title: "Ludo333 online deposit",
        caption: "Online deposit with JazzCash EasyPaisa and Raast QR",
      },
      {
        path: "/screens/deposit-transfer.webp",
        title: "Ludo333 transfer deposit",
        caption: "Transfer deposit crypto channel with bonus tags",
      },
      {
        path: "/screens/deposit-crypto.webp",
        title: "Ludo333 crypto USDT deposit",
        caption: "Crypto deposit screen with USDT limits and exchange rate",
      },
      {
        path: "/screens/register.webp",
        title: "Ludo333 register",
        caption: "Register with phone email account and 18+ agreement",
      },
      {
        path: "/screens/login.webp",
        title: "Ludo333 login",
        caption: "Pakistan +92 mobile login and Google quick login",
      },
      {
        path: "/screens/withdraw-receiving.webp",
        title: "Ludo333 receiving accounts",
        caption: "JazzCash Easypaisa Bank Transfer and Crypto cashout methods",
      },
      {
        path: "/screens/withdraw-request.webp",
        title: "Ludo333 request withdrawal",
        caption: "Normal withdrawal and withdraw to deposit options",
      },
      {
        path: "/screens/ludo333-game-homepage-logo.webp",
        title: "ludo333-game-homepage-logo",
        caption: "Ludo333 game homepage logo artwork",
      },
      {
        path: "/screens/header-logo.webp",
        title: "Ludo333 header logo",
        caption: "Ludo333 header logo on black background",
      },
    ],
  },
  {
    path: "/download-ludo333",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      {
        path: "/ludo333-pakistan.webp",
        title: "Download Ludo333 APK",
        caption: "Ludo333 home lobby after installing the Android APK",
      },
    ],
  },
  {
    path: "/ludo333-register",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      {
        path: "/screens/register.webp",
        title: "Ludo333 register",
        caption: "Ludo333 registration screen for Pakistani account signup",
      },
    ],
  },
  {
    path: "/ludo333-login",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      {
        path: "/screens/login.webp",
        title: "Ludo333 login",
        caption: "Ludo333 login screen with Pakistan +92 mobile sign-in",
      },
    ],
  },
  {
    path: "/deposit-money-in-ludo333",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      {
        path: "/ludo333-deposit-money.webp",
        title: "Deposit money in Ludo333",
        caption: "Ludo333 deposit methods and PKR amount selection screen",
      },
    ],
  },
  {
    path: "/withdraw-money-from-ludo333",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [
      {
        path: "/ludo333-account.webp",
        title: "Withdraw money from Ludo333",
        caption: "Ludo333 account wallet with withdrawal and balance controls",
      },
    ],
  },
  {
    path: "/ludo333-for-pc",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.8,
    images: [
      {
        path: "/ludo333-pakistan.webp",
        title: "Ludo333 for PC",
        caption: "Ludo333 Android lobby displayed through a Windows emulator",
      },
    ],
  },
  {
    path: "/about-us",
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.7,
    images: [
      {
        path: "/ludo333-logo.webp",
        title: "About the Ludo333 APK guide",
        caption: "Official Ludo333 logo used by the independent APK guide",
      },
    ],
  },
  {
    path: "/blog",
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    path: "/contact-us",
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/privacy",
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.5,
  },
  {
    path: "/disclaimer",
    lastModified: LAST_MODIFIED,
    changeFrequency: "yearly",
    priority: 0.5,
  },
];

const blogImages: Record<string, SitemapImage[]> = {
  "ludo333-registration-login-guide": [
    {
      path: "/ludo333-account.webp",
      title: "Ludo333 registration and login",
      caption: "Ludo333 account profile used for login and security settings",
    },
  ],
  "how-to-download-install-ludo333-apk": [
    {
      path: "/ludo333-apk.webp",
      title: "Download and install Ludo333 APK",
      caption: "Ludo333 APK download and install walkthrough",
    },
  ],
  "is-ludo333-safe-pakistan": [
    {
      path: "/ludo333-apk.webp",
      title: "Ludo333 safety checks",
      caption: "Ludo333 events screen used when reviewing offers and activity",
    },
  ],
  "ludo333-jazzcash-easypaisa-guide": [
    {
      path: "/ludo333-deposit-money.webp",
      title: "Ludo333 JazzCash EasyPaisa guide",
      caption: "Ludo333 deposit screen with Pakistani mobile wallet options",
    },
  ],
};

const blogPages: SitemapPage[] = BLOG_POSTS.map((post) => ({
  path: `/blog/${post.slug}`,
  lastModified: post.modified,
  changeFrequency: "monthly",
  priority: 0.7,
  images: blogImages[post.slug],
}));

export const SITEMAP_PAGES = [...corePages, ...blogPages];

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

export function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}