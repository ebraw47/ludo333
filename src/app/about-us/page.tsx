import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { DOWNLOAD_URL } from '@/content/home';

export const metadata: Metadata = {
  title: 'About Ludo333 - Independent APK Guide for Pakistan',
  description: 'Learn who runs ludo333.org.pk: download help, JazzCash & EasyPaisa guides, safety notes, and responsible-play reminders for the Ludo333 Android app.',
  keywords: ['Ludo333 about', 'about us', 'gaming guide Pakistan', 'Ludo333 APK', 'Ludo333 download', 'responsible play'],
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
    canonical: "https://ludo333.org.pk/about-us",
  },
  openGraph: {
    title: 'About Ludo333 - Independent APK Guide for Pakistan',
    description: 'Independent ludo333.org.pk guides for download, deposits, withdrawals, and safe play in Pakistan.',
    url: "https://ludo333.org.pk/about-us",
    siteName: "Ludo333",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://ludo333.org.pk/ludo333-logo.webp",
        width: 350,
        height: 350,
        alt: "Ludo333 official logo used by the independent APK guide",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: 'About Ludo333 - Independent APK Guide for Pakistan',
    description: 'Independent ludo333.org.pk guides for download, deposits, withdrawals, and safe play in Pakistan.',
    images: ["https://ludo333.org.pk/ludo333-logo.webp"],
  },
};

export default function AboutPage() {
  return (
    <article className="min-h-screen bg-primary py-12 px-4">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">About Us</h1>
          </div>
          
          {/* Main Content */}
          <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 lg:gap-20 mb-8">
              <div className="w-full md:w-1/3 flex-shrink-0 flex justify-center md:justify-start">
                <Link href="/" className="block">
                  <div className="relative w-[280px] h-[280px] md:w-[320px] md:h-[320px] mx-auto md:mx-0 rounded-lg overflow-hidden bg-[#242B68]">
                    <Image 
                      src="/ludo333-logo.webp" 
                      alt="Ludo333 official logo"
                      title="About the Ludo333 APK guide"
                      width={350}
                      height={350}
                      sizes="(max-width: 768px) 280px, 320px"
                      className="object-contain p-4 w-full h-full"
                      priority
                    />
                  </div>
                </Link>
              </div>
              <div className="md:w-2/3 md:pl-4 lg:pl-6">
                <div className="prose prose-lg max-w-none">
                  <p className="text-lg text-gray-300 leading-relaxed mb-6">
                    <a href="https://www.ludo333.org.pk/" className="text-accent hover:text-accent font-semibold" target="_blank" rel="noopener noreferrer">ludo333.org.pk</a> is an independent guide site for the <Link href="/" className="text-accent hover:underline font-semibold">Ludo333</Link> Android APK used by Pakistani players. We publish download steps, JazzCash and EasyPaisa wallet guides, promo explainers and safety tips—not the app developer itself. <a href={DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-semibold">Download the official APK</a> when you are ready to install on your phone or emulator.
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    Our pages focus on practical how-to content: verified download links, deposit and withdrawal walkthroughs, and responsible-play reminders because real-money balances can go down as well as up.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Our Aim Section */}
          <div className="bg-gradient-to-r from-orange-600 to-orange-500 rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white text-center">What We Publish</h2>
            <p className="text-lg md:text-xl text-white leading-relaxed text-center">
              We keep guides current when APK versions, payment screens or promo tabs change, and we answer common wallet questions in plain English for Pakistani readers. For anything not covered here, reach us through the <Link href="/contact-us" className="underline hover:text-orange-100 font-semibold">contact page</Link>.
            </p>
          </div>
          
          {/* Contact CTA */}
          <div className="bg-secondary rounded-2xl shadow-xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-4 text-white">Have Questions?</h2>
            <p className="text-gray-300 mb-6 text-lg">
              We're here to help! Contact our team for any information or queries about Ludo333.
            </p>
            <Link 
              href="/contact-us" 
              className="inline-block bg-accent hover:bg-accent/90 text-primary font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <Script
        id="about-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "mainEntity": {
              "@type": "Organization",
              "name": "Ludo333",
              "alternateName": "Ludo333 APK",
              "url": "https://ludo333.org.pk",
              "logo": "https://ludo333.org.pk/ludo333-logo.webp",
              "description": "Independent guide site for the Ludo333 Android APK in Pakistan, covering downloads, JazzCash and EasyPaisa wallet guides, and responsible-play information.",
              "foundingDate": "2024",
              "foundingLocation": {
                "@type": "Country",
                "name": "Pakistan"
              },
              "sameAs": [
                "https://www.facebook.com/share/1AmwgkSNUZ/?mibextid=wwXIfr",
                "https://ludo333.org.pk"
              ]
            },
            "about": {
              "@type": "Thing",
              "name": "Ludo333 Android APK",
              "description": "Independent guide for the Ludo333 app in Pakistan—download, JazzCash, EasyPaisa, and responsible-play notes"
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://ludo333.org.pk/about-us"
            }
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://ludo333.org.pk" },
              { "@type": "ListItem", "position": 2, "name": "About Us", "item": "https://ludo333.org.pk/about-us" }
            ]
          })
        }}
      />
    </article>
  );
} 