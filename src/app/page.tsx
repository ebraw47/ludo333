import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import type { Metadata } from "next";
import { imageObjectLicensing } from "@/lib/schemaImageLicensing";
import ScreenshotGallery from "@/components/ScreenshotGallery";
import {
  APK_DETAILS,
  APP_SCREENSHOTS,
  AUTH_SCREENSHOTS,
  BONUSES,
  CONS,
  DEPOSIT_SCREENSHOTS,
  DEPOSIT_STEPS,
  DOWNLOAD_STEPS,
  DOWNLOAD_URL,
  FAQS,
  FEATURES,
  GAME_GROUPS,
  HOME_META,
  INSTALL_NOTES,
  LOGIN_STEPS,
  PAYMENT_METHODS,
  PROS,
  REGISTER_STEPS,
  SYSTEM_REQUIREMENTS,
  TIPS,
  WHATS_NEW,
  WITHDRAW_SCREENSHOTS,
  WITHDRAW_STEPS,
} from "@/content/home";

export const metadata: Metadata = {
  title: {
    default: HOME_META.title,
    template: "%s | Ludo333",
  },
  description: HOME_META.description,
  alternates: {
    canonical: "https://ludo333.org.pk",
  },
  keywords: [
    "ludo333",
    "Ludo333 game",
    "Ludo333 download",
    "Ludo333 apk",
    "Ludo333 pakistan",
    "Ludo333 app",
    "download Ludo333",
    "Ludo333 JazzCash",
    "Ludo333 EasyPaisa",
    "Ludo333 real money",
    "earning app pakistan 2026",
    "Ludo333 V1.1.3",
  ],
  openGraph: {
    title: HOME_META.title,
    description: HOME_META.description,
    images: [
      {
        url: "https://ludo333.org.pk/ludo333.webp",
        width: 512,
        height: 512,
        alt: "Ludo333 official app icon for Pakistan Android download",
      },
      {
        url: "https://ludo333.org.pk/feature/og-image.webp",
        width: 512,
        height: 512,
        alt: "Ludo333 APK guide for Pakistani players",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_META.title,
    description: HOME_META.description,
    images: [
      "https://ludo333.org.pk/ludo333.webp",
      "https://ludo333.org.pk/feature/og-image.webp",
    ],
  },
};

function DownloadButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={DOWNLOAD_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`relative flex items-center px-8 py-4 text-white font-semibold text-lg rounded-full border-2 border-[#FF8A45] hover:bg-[#FF8A45]/10 transition-all group ${className}`}
    >
      <span>DOWNLOAD NOW</span>
      <div className="ml-3 bg-[#FF5C2B] rounded-full p-2 group-hover:scale-110 transition-transform">
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
          />
        </svg>
      </div>
    </a>
  );
}

export default function Home() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://ludo333.org.pk/#website",
        url: "https://ludo333.org.pk/",
        name: "Ludo333",
        description: HOME_META.description,
        inLanguage: "en-US",
      },
      {
        "@type": "WebPage",
        "@id": "https://ludo333.org.pk/#webpage",
        url: "https://ludo333.org.pk/",
        name: HOME_META.title,
        description: HOME_META.description,
        isPartOf: { "@id": "https://ludo333.org.pk/#website" },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [
            "#overview",
            "#what-is-ludo333",
            "#why-trending",
            "#download",
            "#features",
            "#games",
            "#bonuses",
            "#register-login",
            "#deposit-withdraw",
            "#safety",
            "#faq",
          ],
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://ludo333.org.pk/screens/ludo333-game-homepage-logo.webp",
          width: 1024,
          height: 1024,
          name: "Ludo333",
          description:
            "Ludo333 game homepage logo used across the Pakistan APK guide.",
          ...imageObjectLicensing,
        },
      },
      {
        "@type": "Organization",
        "@id": "https://ludo333.org.pk/#organization",
        name: "Ludo333",
        url: "https://ludo333.org.pk/",
        logo: {
          "@type": "ImageObject",
          url: "https://ludo333.org.pk/screens/header-logo.webp",
          width: 1024,
          height: 1024,
          ...imageObjectLicensing,
          creditText: "Ludo333 logo",
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: "support@ludo333.org.pk",
          contactType: "Customer Support",
          areaServed: "PK",
        },
      },
      {
        "@type": "SoftwareApplication",
        name: "Ludo333",
        operatingSystem: "Android",
        applicationCategory: "GameApplication",
        image: "https://ludo333.org.pk/screens/ludo333-game-homepage-logo.webp",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "PKR",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "3.6",
          bestRating: "5",
          ratingCount: "356",
        },
        downloadUrl: DOWNLOAD_URL,
        softwareVersion: "V1.1.3",
        fileSize: "26MB",
        description: HOME_META.description,
        screenshot: APP_SCREENSHOTS.map(
          (shot) => `https://ludo333.org.pk${shot.src}`,
        ),
        author: {
          "@type": "Organization",
          name: "Ludo333",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      {
        "@type": "HowTo",
        name: "How to download and install Ludo333 APK on Android",
        description:
          "Step-by-step guide to download the Ludo333 APK in Pakistan and install it safely.",
        step: DOWNLOAD_STEPS.map((text, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          text,
        })),
      },
    ],
  };

  return (
    <>
      <Script
        id="homepage-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <section
        className="py-8 md:py-16 px-4 md:px-8 max-w-7xl mx-auto"
        style={{ minHeight: "400px" }}
      >
        <div className="md:flex md:items-start md:justify-between md:space-x-12 lg:space-x-20">
          <div className="md:w-1/2 space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                <span className="text-white">Ludo333 APK Download </span>
                <span className="text-[#FFC933]">Pakistan 2026</span>
              </h1>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                <span className="text-[#FFC933]">
                  Official V1.1.3 for Android
                </span>{" "}
                <span className="text-white">— Register, Login, and Play</span>
              </h2>
            </div>

            <p
              className="text-lg text-gray-300 leading-relaxed"
              style={{
                contain: "layout style",
                minHeight: "120px",
                display: "block",
              }}
            >
              <Link href="/" className="text-accent underline underline-offset-2 decoration-[#FFC933]/70 hover:decoration-[#FFC933]">
                Ludo333
              </Link>{" "}
              Game APK is an Android gaming platform with Hot, Mini Games, Slot
              and Poker categories in one lobby. Pakistani players can register
              or log in with +92, deposit via JazzCash, EasyPaisa, Raast QR or
              USDT crypto, and cash out to JazzCash, Easypaisa, Bank Transfer or
              Crypto. This guide covers download, install, account setup,
              payments, safety, and FAQs for version V1.1.3 (26MB).
            </p>

            <div className="flex justify-center my-8">
              <DownloadButton />
            </div>

            <div
              className="flex flex-row gap-4 justify-center mt-8 mb-4"
              style={{ minHeight: "120px" }}
            >
              <div
                className="bg-[#242B68] p-6 rounded-2xl text-center flex-1 max-w-[180px]"
                style={{ minHeight: "120px" }}
              >
                <div className="text-white text-2xl font-bold mb-1">456+</div>
                <div className="text-gray-400 text-sm">Downloads</div>
              </div>
              <div
                className="bg-[#242B68] p-6 rounded-2xl text-center flex-1 max-w-[180px]"
                style={{ minHeight: "120px" }}
              >
                <div className="text-[#FFC933] text-2xl font-bold mb-1">
                  3.6★
                </div>
                <div className="text-gray-400 text-sm">356 Votes</div>
              </div>
              <div
                className="bg-[#242B68] p-6 rounded-2xl text-center flex-1 max-w-[180px]"
                style={{ minHeight: "120px" }}
              >
                <div className="text-white text-2xl font-bold mb-1">26MB</div>
                <div className="text-gray-400 text-sm">App Size</div>
              </div>
            </div>

            <p className="text-gray-400 text-sm text-center italic">
              Free · Android 5+ · Game · Updated for 2026
            </p>
          </div>

          <figure
            className="mt-8 md:mt-0 md:w-1/2 flex justify-center md:justify-end"
            itemScope
            itemType="https://schema.org/ImageObject"
          >
            <meta itemProp="name" content="Ludo333" />
            <meta
              itemProp="description"
              content="Ludo333 official icon for the Pakistan Android APK download guide."
            />
            <meta
              itemProp="url"
              content="https://ludo333.org.pk/screens/ludo333-game-homepage-logo.webp"
            />
            <div className="relative h-[280px] w-[280px] shrink-0 md:h-[360px] md:w-[360px]">
              <Image
                src="/screens/ludo333-game-homepage-logo.webp"
                alt="Ludo333 game homepage logo"
                title="ludo333-game-homepage-logo"
                width={1024}
                height={1024}
                className="h-full w-full rounded-2xl object-contain drop-shadow-2xl"
                priority
                fetchPriority="high"
                quality={90}
                sizes="(max-width: 768px) 280px, 360px"
                itemProp="image"
              />
            </div>
            <figcaption className="sr-only">
              Ludo333 game homepage logo used on ludo333.org.pk
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#FFC933]">
          Ludo333 Game APK Details
        </h2>
        <div className="overflow-hidden rounded-2xl shadow-2xl border border-gray-800">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-800">
              <tbody className="divide-y divide-gray-800">
                {APK_DETAILS.map((row, index) => (
                  <tr
                    key={row.label}
                    className={
                      index % 2 === 0
                        ? "bg-[#242B68]/50"
                        : "bg-[#12153A]/50"
                    }
                  >
                    <td className="py-4 px-6 text-left font-medium text-white">
                      {row.label}
                    </td>
                    <td className="py-4 px-6 text-left text-white">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="overview" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#FFC933]">
            Ludo333 Overview for Pakistani Players
          </h2>
          <div className="space-y-6">
            <p className="text-gray-300 leading-relaxed">
              Online gaming platforms are popular among users who prefer several
              entertainment choices in one application. Ludo333 follows that
              approach by bringing casino-style categories, account tools, and
              wallet screens together under a single Android APK. Beginners can
              create an account, open the dashboard, explore games, and manage
              balance-related options without switching between multiple apps.
            </p>
            <p className="text-gray-300 leading-relaxed">
              For Pakistani users, convenience also depends on familiar payment
              services when those services are officially supported. Always
              confirm current deposit and withdrawal methods, limits, and terms
              inside your own account before moving money. If you want deeper
              wallet steps, use the dedicated deposit and withdraw guides linked
              below.
            </p>
          </div>
        </div>
      </section>

      <section
        id="what-is-ludo333"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#FFC933]">
            What Is the Ludo333 Game?
          </h2>
          <div className="space-y-6">
            <p className="text-gray-300 leading-relaxed">
              Ludo333 Game is an Android gaming application that brings multiple
              casino-style games and entertainment options under one platform.
              Instead of installing separate applications for every category,
              users explore the options available inside one lobby and one
              account.
            </p>
            <p className="text-gray-300 leading-relaxed">
              The interface is designed so both new and experienced users can
              find major sections without unnecessary steps. Its lightweight APK
              structure may suit phones with limited storage or moderate
              hardware, although actual performance varies by device. Exact
              games, bonuses, payment methods, and features can change with the
              current version.
            </p>
          </div>
        </div>
      </section>

      <section
        id="why-trending"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#FFC933]">
            Why Everyone Wants to Play Ludo333
          </h2>
          <div className="space-y-6">
            <p className="text-gray-300 leading-relaxed">
              Search interest around Ludo333 keeps rising because the app
              packages multiple entertainment categories with a simple user
              experience. A new player can register, reach the dashboard,
              explore games, and manage account tools from the same application.
              That all-in-one flow is a common gap on thin competitor pages that
              only list a download button.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Locally familiar payment services can also make an application
              more convenient when they are officially supported. Still, users
              should verify availability and transaction requirements before
              depositing or withdrawing. Treat promotional earning claims
              carefully — no casino-style platform guarantees profit.
            </p>
          </div>
        </div>
      </section>

      <section id="how-to-start" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#FFC933]">
            How Can I Enter the Ludo333 Game?
          </h2>
          <div className="space-y-4">
            <p className="text-gray-300 leading-relaxed">
              New users generally need to register before accessing
              account-based features. Follow the instructions displayed in the
              current application version, then use the deeper guides on this
              site when you are ready to deposit.
            </p>
            <ol className="list-decimal pl-5 space-y-3 text-gray-300">
              <li>
                Download the APK from{" "}
                <a
                  href={DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-2 decoration-[#FFC933]/70 hover:decoration-[#FFC933] font-semibold"
                >
                  the official download button
                </a>{" "}
                on this site.
              </li>
              <li>
                Install the file after allowing the required Android source
                permission.
              </li>
              <li>Open Ludo333 and complete registration.</li>
              <li>Log in and review the dashboard and promo tabs.</li>
              <li>
                Add a small JazzCash or EasyPaisa amount only after reading
                wallet terms.
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="rounded-2xl border border-[#FFC933]/15 bg-[#12153A] p-5 md:p-8">
          <h2 className="mb-4 text-center text-3xl font-bold text-[#FFC933] md:text-4xl">
            Ludo333 Game Screenshots
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-gray-300">
            Every app screen provided for this guide—home lobby, register,
            login, deposits, and withdrawals—collected in one
            place.
          </p>
          <ScreenshotGallery shots={APP_SCREENSHOTS} />
        </div>
      </section>

      <section id="features" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent">
            What Makes Ludo333 Different
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, index) => (
              <div
                key={feature.title}
                className="bg-secondary px-8 py-8 rounded-lg card-glow"
              >
                <h3 className="text-xl font-semibold mb-3 text-accent">
                  {index + 1}. {feature.title}
                </h3>
                <p className="text-gray-300">{feature.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="games" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Popular Game Categories Inside Ludo333
          </h2>
          <div className="space-y-8">
            {GAME_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-2xl font-semibold mb-4 text-[#FFC933]">
                  {group.title}
                </h3>
                <p className="text-gray-300 mb-4">{group.intro}</p>
                <ul className="list-disc pl-5 space-y-2 text-gray-300">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="bonuses" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Promotions and Rewards on Ludo333
          </h2>
          <div className="space-y-6">
            {BONUSES.map((bonus, index) => (
              <div key={bonus.title} className="bg-[#242B68] p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4 text-[#FFC933]">
                  {index + 1}. {bonus.title}
                </h3>
                <p className="text-gray-300">{bonus.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            How to Download and Install Ludo333
          </h2>
          <ol className="list-decimal pl-5 space-y-3 text-gray-300 mb-8">
            {DOWNLOAD_STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <div className="flex justify-center">
            <DownloadButton />
          </div>
          <p className="text-gray-300 mt-6">
            Need a longer walkthrough? Visit the{" "}
            <Link
              href="/download-ludo333"
              className="text-accent underline underline-offset-2 decoration-[#FFC933]/70 hover:decoration-[#FFC933]"
            >
              dedicated download page
            </Link>{" "}
            or read{" "}
            <Link
              href="/blog/how-to-download-install-ludo333-apk"
              className="text-accent underline underline-offset-2 decoration-[#FFC933]/70 hover:decoration-[#FFC933]"
            >
              how to download and install Ludo333 APK
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Install Ludo333 on Android Safely
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            {INSTALL_NOTES.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Device Requirements for Ludo333
          </h2>
          <div className="overflow-hidden rounded-2xl border border-gray-800">
            <table className="min-w-full divide-y divide-gray-800">
              <tbody className="divide-y divide-gray-800">
                {SYSTEM_REQUIREMENTS.map((row, index) => (
                  <tr
                    key={row.label}
                    className={
                      index % 2 === 0
                        ? "bg-[#242B68]/50"
                        : "bg-[#12153A]/50"
                    }
                  >
                    <td className="py-4 px-6 font-medium text-white">
                      {row.label}
                    </td>
                    <td className="py-4 px-6 text-white">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        id="register-login"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Ludo333 Registration and Login Steps
          </h2>
          <ScreenshotGallery shots={AUTH_SCREENSHOTS} className="mb-10" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#242B68] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-[#FFC933]">
                Registration Steps
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-gray-300">
                {REGISTER_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
            <div className="bg-[#242B68] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-[#FFC933]">
                Login Steps
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-gray-300">
                {LOGIN_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
          <p className="text-gray-300 mt-6">
            Use the dedicated{" "}
            <Link
              href="/ludo333-register"
              className="text-accent underline underline-offset-2 decoration-[#FFC933]/70 hover:decoration-[#FFC933]"
            >
              Ludo333 register
            </Link>{" "}
            and{" "}
            <Link
              href="/ludo333-login"
              className="text-accent underline underline-offset-2 decoration-[#FFC933]/70 hover:decoration-[#FFC933]"
            >
              Ludo333 login
            </Link>{" "}
            pages for full steps, or read the{" "}
            <Link
              href="/blog/ludo333-registration-login-guide"
              className="text-accent underline underline-offset-2 decoration-[#FFC933]/70 hover:decoration-[#FFC933]"
            >
              account security guide
            </Link>
            .
          </p>
        </div>
      </section>

      <section
        id="deposit-withdraw"
        className="py-12 px-4 md:px-8 max-w-7xl mx-auto"
      >
        <div className="bg-secondary rounded-xl p-8 space-y-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
              Payment Methods for Pakistani Users
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PAYMENT_METHODS.map((method) => (
                <div key={method.title} className="bg-[#242B68] p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-3 text-[#FFC933]">
                    {method.title}
                  </h3>
                  <p className="text-gray-300">{method.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
              How to Add Money to Your Ludo333 Wallet
            </h2>
            <ScreenshotGallery shots={DEPOSIT_SCREENSHOTS} className="mb-8" />
            <ol className="list-decimal pl-5 space-y-2 text-gray-300 mb-4">
              {DEPOSIT_STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="text-gray-300">
              Full deposit details live on the{" "}
              <Link
                href="/deposit-money-in-ludo333"
                className="text-accent underline underline-offset-2 decoration-[#FFC933]/70 hover:decoration-[#FFC933]"
              >
                deposit money guide
              </Link>{" "}
              and the{" "}
              <Link
                href="/blog/ludo333-jazzcash-easypaisa-guide"
                className="text-accent underline underline-offset-2 decoration-[#FFC933]/70 hover:decoration-[#FFC933]"
              >
                JazzCash &amp; EasyPaisa guide
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
              How to Withdraw from Ludo333
            </h2>
            <ScreenshotGallery shots={WITHDRAW_SCREENSHOTS} className="mb-8" />
            <ol className="list-decimal pl-5 space-y-2 text-gray-300 mb-4">
              {WITHDRAW_STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="text-gray-300">
              See limits, binding tips and cash-out checks on the{" "}
              <Link
                href="/withdraw-money-from-ludo333"
                className="text-accent underline underline-offset-2 decoration-[#FFC933]/70 hover:decoration-[#FFC933]"
              >
                withdrawal guide
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Tips for Using Ludo333 Responsibly
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            {TIPS.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            What Changed in Ludo333 V1.1.3
          </h2>
          <ul className="list-disc pl-5 space-y-3 text-gray-300">
            {WHATS_NEW.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Advantages and Limitations of Ludo333
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#242B68] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#FFC933]">
                Advantages
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-300">
                {PROS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="bg-[#242B68] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#FFC933]">
                Limitations
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-300">
                {CONS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="safety" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Is Ludo333 Game Safe and Legal in Pakistan?
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            From a security perspective, obtain the APK only from a source you
            trust. An unofficial or modified package can contain unwanted
            software or request unnecessary permissions. Keep Android security
            features active and avoid modified versions.
          </p>
          <p className="text-gray-300 leading-relaxed mb-4">
            The legal position of online casino-style or real-money gaming
            services depends on applicable laws, regulations, and circumstances
            in Pakistan. Do not assume an APK is legal simply because it is
            available online. Verify current rules and the platform’s
            authorization status before depositing or playing for real money.
          </p>
          <p className="text-gray-300 leading-relaxed">
            For a fuller checklist, read{" "}
            <Link
              href="/blog/is-ludo333-safe-pakistan"
              className="text-accent underline underline-offset-2 decoration-[#FFC933]/70 hover:decoration-[#FFC933]"
            >
              Is Ludo333 safe in Pakistan?
            </Link>
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            How to Contact Ludo333 Support
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#242B68] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#FFC933]">
                In-App Support
              </h3>
              <p className="text-gray-300">
                Use the Support section inside the app for deposit, login, and
                withdrawal questions tied to your account.
              </p>
            </div>
            <div className="bg-[#242B68] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#FFC933]">
                Site Contact
              </h3>
              <p className="text-gray-300">
                For guide feedback on ludo333.org.pk, open the{" "}
                <Link href="/contact-us" className="text-accent underline underline-offset-2 decoration-[#FFC933]/70 hover:decoration-[#FFC933]">
                  contact page
                </Link>
                .
              </p>
            </div>
            <div className="bg-[#242B68] p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-[#FFC933]">
                FAQ First
              </h3>
              <p className="text-gray-300">
                Many wallet and install answers are already covered in the FAQ
                section below and inside the app help center.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-[#FFC933]">
            Frequently Asked Questions about Ludo333
          </h2>
          <div className="space-y-4">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group bg-[#242B68]/50 rounded-xl border border-gray-700 hover:border-[#FFC933]/50 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <summary className="flex items-center justify-between p-4 cursor-pointer text-white font-medium hover:text-[#FFC933] transition-colors">
                  {item.q}
                  <span className="transition group-open:rotate-180">
                    <svg
                      fill="none"
                      height="24"
                      shapeRendering="geometricPrecision"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                      width="24"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </span>
                </summary>
                <div className="p-4 pt-0 text-gray-300 border-t border-gray-700/50">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-12 pb-4 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-accent">
            Ending Notes on Ludo333 for Pakistan
          </h2>
          <div className="space-y-4">
            <p className="text-gray-300">
              Ludo333 provides an Android-focused platform where users can
              explore multiple casino-style and entertainment games through a
              single application. Its simple interface, account system,
              mobile-oriented design, and accessible navigation suit players who
              want a straightforward gaming environment.
            </p>
            <p className="text-gray-300">
              For Pakistani Android users, the most important considerations are
              APK security, payment conditions, withdrawal requirements, and the
              legal status of real-money gaming services. Verify these details
              with current information before registering or making financial
              transactions. Download carefully, understand the applicable terms,
              and use any real-money features responsibly.
            </p>
            <div className="flex justify-center pt-4">
              <DownloadButton />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
