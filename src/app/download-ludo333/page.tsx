import { Metadata } from 'next';
import Link from 'next/link';
import { DOWNLOAD_URL } from '@/content/home';
import PhoneScreenshot from '@/components/PhoneScreenshot';

const SITE = 'https://ludo333.org.pk';

export const metadata: Metadata = {
  title: 'Download Ludo333 APK v1.1.3 Free for Android Pakistan 2026',
  description:
    'Get the official Ludo333 APK for Android in Pakistan. 26MB file, Android 5.0+, JazzCash & EasyPaisa wallet support, and a Hot, Mini Games, Slot and Poker lobby. Rated 3.6/5 (356 votes).',
  keywords: [
    'Download Ludo333',
    'Ludo333 APK download',
    'Ludo333 Android',
    'Ludo333 Pakistan APK',
    'Ludo333 latest version',
    'Ludo333 v1.1.3',
    'JazzCash EasyPaisa game APK',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: `${SITE}/download-ludo333`,
  },
  openGraph: {
    title: 'Download Ludo333 APK v1.1.3 for Android Pakistan',
    description:
      'Official Ludo333 APK download. Ludo, cards, slots and wallet play with JazzCash & EasyPaisa. 3.6/5 rating from 356 votes.',
    url: `${SITE}/download-ludo333`,
    siteName: 'Ludo333',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE}/ludo333-logo.webp`,
        width: 350,
        height: 350,
        alt: 'Download Ludo333 APK',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Download Ludo333 APK v1.1.3 for Android Pakistan',
    description:
      'Official Ludo333 APK download with JazzCash & EasyPaisa wallet support for Pakistani players.',
    images: [`${SITE}/ludo333-logo.webp`],
  },
};

export default function DownloadPage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Ludo333',
    operatingSystem: 'Android 5.0+',
    applicationCategory: 'GameApplication',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'PKR',
      availability: 'https://schema.org/InStock',
    },
    downloadUrl: DOWNLOAD_URL,
    softwareVersion: 'V1.1.3',
    fileSize: '26MB',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '3.6',
      ratingCount: '356',
      bestRating: '5',
    },
    datePublished: '2026-07-01',
    description:
      'Official Ludo333 APK for Android in Pakistan. JazzCash and EasyPaisa wallet support with Hot, Mini Games, Slot and Poker categories.',
    screenshot: [
      `${SITE}/ludo333-pakistan.webp`,
      `${SITE}/ludo333-apk.webp`,
      `${SITE}/ludo333-account.webp`,
      `${SITE}/ludo333-deposit-money.webp`,
      `${SITE}/ludo333-invite-friends-and-earn.webp`,
    ],
    image: `${SITE}/ludo333-logo.webp`,
    author: {
      '@type': 'Organization',
      name: 'Ludo333',
      url: SITE,
    },
    inLanguage: ['en', 'ur'],
    countriesSupported: 'PK',
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Download Ludo333',
                item: `${SITE}/download-ludo333`,
              },
            ],
          }),
        }}
      />

      <section className="py-8 md:py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Download </span>
            <span className="text-[#FFC933]">Ludo333 APK</span>
            <span className="text-white"> Pakistan 2026</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-300 mb-6">
            Android Pakistan · Version V1.1.3 · 3.6/5 (356 votes)
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto">
            <Link href="/" className="text-accent hover:underline font-semibold">
              Ludo333
            </Link>{' '}
            combines Hot, Mini Games, Slot and Poker categories in one Android APK tuned for Pakistani mobile wallets. Save the current official build from{' '}
            <a href={SITE} className="text-accent hover:underline font-semibold">
              ludo333.org.pk
            </a>{' '}
            instead of renamed copies on random APK mirrors. Real-money play can win or lose PKR—only deposit amounts you can afford to lose.
          </p>
        </div>

        <div className="flex justify-center my-12">
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center px-12 py-6 text-white font-bold text-xl rounded-full border-2 border-[#FF8A45] hover:bg-[#FF8A45]/10 transition-all group shadow-2xl"
          >
            <span className="mr-4">DOWNLOAD NOW</span>
            <div className="bg-[#FF5C2B] rounded-full p-3 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
              </svg>
            </div>
          </a>
        </div>

        <div className="flex justify-center mb-8">
          <span className="bg-[#242B68] text-[#4ade80] px-6 py-2 rounded-full text-sm font-semibold">
            ⚡ Official APK · 26MB
          </span>
        </div>

        <PhoneScreenshot
          src="/ludo333-pakistan.webp"
          alt="Ludo333 home lobby after installing the Android APK in Pakistan"
          title="Ludo333 home lobby after APK installation"
          width={798}
          height={1410}
          priority
          className="mb-12"
        />
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download-info">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#FFC933] text-center">APK File Snapshot</h2>
        <div className="overflow-hidden rounded-2xl shadow-2xl border border-gray-800 max-w-3xl mx-auto">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-800">
              <tbody className="divide-y divide-gray-800">
                <tr className="bg-[#242B68]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">App Name</td>
                  <td className="py-4 px-6 text-left text-white">Ludo333</td>
                </tr>
                <tr className="bg-[#12153A]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">Version</td>
                  <td className="py-4 px-6 text-left text-white">V1.1.3</td>
                </tr>
                <tr className="bg-[#242B68]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">Size</td>
                  <td className="py-4 px-6 text-left text-white">26MB</td>
                </tr>
                <tr className="bg-[#12153A]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">Required OS</td>
                  <td className="py-4 px-6 text-left text-white">Android 5.0+</td>
                </tr>
                <tr className="bg-[#242B68]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">User Rating</td>
                  <td className="py-4 px-6 text-left text-white">3.6/5 (356 votes)</td>
                </tr>
                <tr className="bg-[#12153A]/50">
                  <td className="py-4 px-6 text-left font-medium text-white">Price</td>
                  <td className="py-4 px-6 text-left text-white">Free (0 PKR)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex justify-center mt-8">
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="download-btn bg-transparent hover:bg-[#FF8A45]/10 text-white font-bold py-4 px-8 rounded-full inline-flex items-center transition-all shadow-lg hover:shadow-xl border-2 border-[#FF8A45]"
          >
            <span className="text-lg">DOWNLOAD NOW</span>
            <div className="download-icon ml-2 bg-[#FF5C2B] rounded-full p-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
              </svg>
            </div>
          </a>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download-steps">
        <div className="bg-secondary rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#FFC933] text-center">
            Install Ludo333 on Android in Four Steps
          </h2>

          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="bg-[#242B68] rounded-lg p-6 border-l-4 border-[#FFC933]">
              <h3 className="text-xl font-bold text-[#FFC933] mb-3">Step 1: Save the Official APK</h3>
              <p className="text-gray-300 leading-relaxed">
                Tap Download Now and wait until the Ludo333 package finishes saving. For a walkthrough with screenshots, read our{' '}
                <Link href="/blog/how-to-download-install-ludo333-apk" className="text-accent hover:underline">
                  install guide
                </Link>
                . Stick to ludo333.org.pk to avoid clone builds.
              </p>
            </div>

            <div className="bg-[#242B68] rounded-lg p-6 border-l-4 border-[#4ade80]">
              <h3 className="text-xl font-bold text-[#4ade80] mb-3">Step 2: Allow Browser Installs</h3>
              <p className="text-gray-300 leading-relaxed">
                If Android blocks the file, open Settings → Apps → Install unknown apps and enable your browser. This one-time permission is normal for APK files outside the Play Store.
              </p>
            </div>

            <div className="bg-[#242B68] rounded-lg p-6 border-l-4 border-[#60a5fa]">
              <h3 className="text-xl font-bold text-[#60a5fa] mb-3">Step 3: Run the Installer</h3>
              <p className="text-gray-300 leading-relaxed">
                Open the downloaded APK from your notification shade or Downloads folder, then confirm Install. The 26MB package usually completes within a few minutes on mid-range phones.
              </p>
            </div>

            <div className="bg-[#242B68] rounded-lg p-6 border-l-4 border-[#FF5C2B]">
              <h3 className="text-xl font-bold text-[#FF5C2B] mb-3">Step 4: Register and Explore the Lobby</h3>
              <p className="text-gray-300 leading-relaxed">
                Launch Ludo333, verify your mobile number, and browse Home, Promo and Wallet tabs. Start with lower stakes until you understand table speed. Fund your wallet through JazzCash or EasyPaisa only when you are comfortable with the risks—see our{' '}
                <Link href="/blog/ludo333-jazzcash-easypaisa-guide" className="text-accent hover:underline">
                  JazzCash & EasyPaisa guide
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-[#FFC933] text-center">
          What You Get After Install
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">🎲</div>
            <h3 className="text-xl font-semibold mb-3 text-[#FFC933]">Hot, Mini Games, Slot & Poker</h3>
            <p className="text-gray-300">One lobby covers the current Ludo333 categories, jackpot display, and wallet tools.</p>
          </div>

          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-3 text-[#FFC933]">PKR Wallet</h3>
            <p className="text-gray-300">Real balance that can rise or fall with gameplay—never treat it as guaranteed income.</p>
          </div>

          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-3 text-[#FFC933]">JazzCash & EasyPaisa</h3>
            <p className="text-gray-300">
              Deposit and withdraw using wallets many Pakistani players already use daily. See the{' '}
              <Link href="/deposit-money-in-ludo333" className="text-accent hover:underline">
                deposit guide
              </Link>
              .
            </p>
          </div>

          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">🎁</div>
            <h3 className="text-xl font-semibold mb-3 text-[#FFC933]">Promo Hub</h3>
            <p className="text-gray-300">Recharge rebates and invite tools live in the Promo tab—terms vary and winnings are not promised.</p>
          </div>

          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-3 text-[#FFC933]">Safety Checklist</h3>
            <p className="text-gray-300">
              Review our{' '}
              <Link href="/blog/is-ludo333-safe-pakistan" className="text-accent hover:underline">
                Pakistan safety guide
              </Link>{' '}
              before larger deposits.
            </p>
          </div>

          <div className="bg-secondary px-8 py-8 rounded-lg text-center">
            <div className="text-4xl mb-4">🖥️</div>
            <h3 className="text-xl font-semibold mb-3 text-[#FFC933]">PC via Emulator</h3>
            <p className="text-gray-300">
              Prefer a bigger screen? Follow{' '}
              <Link href="/ludo333-for-pc" className="text-accent hover:underline">
                Ludo333 for PC
              </Link>{' '}
              steps after you download the APK here.
            </p>
          </div>
        </div>
      </section>

      <section className="pt-6 pb-8 px-4 md:px-8 max-w-7xl mx-auto text-center">
        <Link href="/" className="text-[#FF8A45] hover:text-[#FF8A45] font-medium transition-colors">
          ← Back to Home
        </Link>
      </section>
    </article>
  );
}