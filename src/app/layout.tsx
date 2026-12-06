import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const poppins = Poppins({
  subsets: ["latin"],
  // Fewer files = less font CLS; optional avoids late-swap reflow in Lighthouse.
  weight: ["400", "700"],
  display: "optional",
  variable: "--font-poppins",
  preload: true,
  adjustFontFallback: true,
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTopWrapper from "@/components/ScrollToTopWrapper";
import WebVitalsTracker from "@/components/WebVitalsTracker";
import { MobileMenuProvider } from "@/components/MobileMenuProvider";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#12153A",
  viewportFit: "cover",
  interactiveWidget: "resizes-visual",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ludo333.org.pk"),
  title: {
    default: "Ludo333 Game Pakistan v1.1.3 Free Download Official APK 2026",
    template: "%s | Ludo333",
  },
  description:
    "Ludo333 Game 2026 — Android multi-category gaming hub for Pakistan. Download the Ludo333 APK, register, play casino-style entertainment games, and manage JazzCash & EasyPaisa wallet options.",
  keywords: [
    "ludo333",
    "Ludo333",
    "Ludo333 game",
    "Ludo333 download",
    "Ludo333 app",
    "Ludo333 apk",
    "Ludo333 pakistan",
    "Ludo333 online",
    "download Ludo333",
    "Ludo333 real money",
    "how to play Ludo333",
    "Ludo333 2026",
    "Ludo333 JazzCash",
    "Ludo333 EasyPaisa",
    "earning app Pakistan 2026",
    "Android gaming app Pakistan",
    "casino style games Pakistan",
    "best earning game Pakistan",
  ],
  authors: [{ name: "Ludo333 Editorial" }],
  creator: "Ludo333",
  publisher: "Ludo333",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/tab-icon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/tab-icon.ico", type: "image/x-icon", sizes: "48x48" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    shortcut: [{ url: "/tab-icon.png", type: "image/png" }],
  },
  verification: {
    google: "8a7c21f6e90a89ef",
  },
  alternates: {
    canonical: "https://ludo333.org.pk",
  },
  openGraph: {
    title: "Ludo333 Game Pakistan v1.1.3 Free Download Official APK 2026",
    description:
      "Download Ludo333 APK for Android in Pakistan. Multi-category lobby, simple register/login, and JazzCash & EasyPaisa wallet options.",
    url: "https://ludo333.org.pk",
    siteName: "Ludo333",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://ludo333.org.pk/feature/og-image.webp",
        width: 512,
        height: 512,
        alt: "Ludo333 - Android gaming platform for Pakistan",
      },
      {
        url: "https://ludo333.org.pk/feature/og-image-square.webp",
        width: 512,
        height: 512,
        alt: "Ludo333 - Android gaming platform for Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ludo333 Game Pakistan v1.1.3 Free Download Official APK 2026",
    description:
      "Download Ludo333 APK for Android in Pakistan. Multi-category lobby, simple register/login, and JazzCash & EasyPaisa wallet options.",
    creator: "@ludo333",
    images: [
      {
        url: "https://ludo333.org.pk/feature/twitter-card.webp",
        width: 512,
        height: 512,
        alt: "Ludo333 - Android gaming platform for Pakistan",
      },
    ],
  },
  applicationName: "Ludo333",
  category: "Gaming",
  classification: "Mobile Gaming Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black" />
        <link rel="icon" href="/tab-icon.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/tab-icon.ico" type="image/x-icon" sizes="48x48" />
        <link rel="shortcut icon" href="/tab-icon.png" type="image/png" />
        <link
          rel="icon"
          href="/icon-192.png"
          type="image/png"
          sizes="192x192"
        />
        <link
          rel="apple-touch-icon"
          href="/apple-touch-icon.png"
          sizes="180x180"
        />

        <link
          rel="preconnect"
          href="https://www.googletagmanager.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />

        {typeof process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID === "string" &&
          process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID &&
          !/^G-XXXXXXXXXX$/i.test(
            process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
          ) && (
            <>
              <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`}
                strategy="lazyOnload"
              />
              <Script id="google-analytics" strategy="lazyOnload">
                {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}', {
                  page_path: window.location.pathname,
                  send_page_view: false,
                  transport_type: 'beacon'
                });
              `}
              </Script>
            </>
          )}
      </head>
      <body
        className={`${poppins.className} antialiased bg-primary text-white min-h-screen flex flex-col`}
        style={{ minHeight: "100vh" }}
        suppressHydrationWarning
      >
        <div className="stars-bg fixed inset-0 z-0 opacity-10"></div>
        <MobileMenuProvider>
          <Header />
          <main className="relative z-10">{children}</main>
          <Footer />
          <ScrollToTopWrapper />
        </MobileMenuProvider>
        <WebVitalsTracker />

        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Ludo333",
              url: "https://ludo333.org.pk",
              logo: "https://ludo333.org.pk/screens/header-logo.webp",
              description:
                "Ludo333 is an Android gaming platform guide for Pakistani users covering download, registration, wallet options, and responsible play.",
              sameAs: ["https://twitter.com/ludo333"],
            }),
          }}
        />

        <Script
          id="app-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Ludo333",
              operatingSystem: "Android",
              applicationCategory: "GameApplication",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "PKR",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
