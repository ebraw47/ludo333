import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: { absolute: 'Ludo333 Privacy Policy' },
  description:
    'Read how ludo333.org.pk handles contact details, cookies, and analytics on this independent Ludo333 guide for Pakistan.',
  keywords: ['Ludo333 privacy policy', 'ludo333.org.pk privacy', 'data protection', 'cookies'],
  openGraph: {
    title: 'Ludo333 Privacy Policy',
    description: 'How the independent Ludo333 guide at ludo333.org.pk handles contact messages, cookies, and analytics.',
    url: 'https://ludo333.org.pk/privacy',
    siteName: 'Ludo333',
    type: 'website',
  },
  alternates: {
    canonical: 'https://ludo333.org.pk/privacy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-primary py-12 px-4">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Ludo333 Privacy Policy</h1>
            <p className="text-lg text-gray-400">Last Updated: December 23, 2026</p>
          </div>

          <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              <div className="bg-[#242B68] border-l-4 border-accent rounded-r-lg p-6 mb-8">
                <h2 className="text-2xl font-bold mb-4 text-white">Introduction</h2>
                <p className="text-gray-300 mb-4">
                  This policy covers <Link href="/" className="text-accent hover:underline font-semibold">ludo333.org.pk</Link>, an independent informational guide about the Ludo333 Android app for readers in Pakistan. The site explains download, registration, login, deposit, and withdrawal steps. It does not operate the Ludo333 mobile application, hold player wallets, or process JazzCash or EasyPaisa payments.
                </p>
                <p className="text-gray-300">
                  Please read this policy before you email us or use the contact form. App-account data, wallet balances, OTPs, and payment records stay inside the Ludo333 app and its own operators. Questions about those records must go through in-app support, not this website.
                </p>
              </div>

              <h2 className="text-3xl font-bold mt-12 mb-6 text-white">Information this website may receive</h2>

              <div className="bg-[#242B68] rounded-xl p-6 mb-6">
                <h3 className="text-2xl font-semibold mb-4 text-accent">Messages you send us</h3>
                <p className="text-gray-300 mb-4">
                  If you email <a href="mailto:support@ludo333.org.pk" className="text-accent hover:underline">support@ludo333.org.pk</a> or use the contact page, we receive the details you choose to include, such as:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-300">
                  <li>Your name</li>
                  <li>Your email address</li>
                  <li>The subject and message text</li>
                  <li>Any extra details you add about a guide, page error, or content question</li>
                </ul>
                <p className="text-gray-300 mt-4">
                  Do not send passwords, OTPs, JazzCash or EasyPaisa PINs, CNIC images, or full payment screenshots. This guide cannot reset an app account or reverse a wallet transaction.
                </p>
              </div>

              <div className="bg-[#242B68] rounded-xl p-6 mb-8">
                <h3 className="text-2xl font-semibold mb-4 text-accent">Technical and usage data</h3>
                <p className="text-gray-300 mb-4">
                  Like most websites, the host and browser may process technical data needed to load pages, including:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-300">
                  <li>IP address, browser type, and device or viewport information</li>
                  <li>Pages requested, referring URL, and approximate date and time</li>
                  <li>Performance measurements such as page-load timing</li>
                </ul>
                <p className="text-gray-300 mt-4">
                  If Google Analytics is enabled on this site, it may set cookies or similar identifiers to count visits and show which guides are used. You can block cookies in your browser. Blocking them should not stop you from reading the guides.
                </p>
              </div>

              <h2 className="text-3xl font-bold mt-12 mb-6 text-white">How we use this information</h2>
              <div className="bg-[#242B68] rounded-xl p-6 mb-8">
                <ul className="list-disc pl-6 space-y-2 text-gray-300">
                  <li>To reply to guide, correction, or website questions</li>
                  <li>To keep pages available and fix broken links or outdated steps</li>
                  <li>To understand which help pages readers actually open</li>
                  <li>To protect the site against abuse, spam, or automated scraping</li>
                  <li>To meet legal duties that apply to this website</li>
                </ul>
                <p className="text-gray-300 mt-4">
                  We do not use contact messages to open Ludo333 game accounts, approve deposits, or decide withdrawals.
                </p>
              </div>

              <h2 className="text-3xl font-bold mt-12 mb-6 text-white">App, wallet, and payment data</h2>
              <div className="bg-[#242B68] rounded-xl p-6 mb-8">
                <p className="text-gray-300 mb-4">
                  Registering in the Ludo333 APK, depositing with JazzCash, EasyPaisa, Raast QR or USDT, and withdrawing to a receiving account all happen outside this website. Those flows can collect phone numbers, passwords, device identifiers, and payment details under the app operator’s own rules.
                </p>
                <p className="text-gray-300">
                  Use only deposit details generated inside the app. This website does not store wallet PINs, does not see your in-app balance, and cannot confirm whether a transfer succeeded.
                </p>
              </div>

              <h2 className="text-3xl font-bold mt-12 mb-6 text-white">Sharing</h2>
              <div className="bg-[#242B68] rounded-xl p-6 mb-6">
                <h3 className="text-2xl font-semibold mb-4 text-accent">Service providers</h3>
                <p className="text-gray-300">
                  Hosting, email, and optional analytics providers may process technical logs or messages so the site can run. They should use that data only to provide the service.
                </p>
              </div>
              <div className="bg-[#242B68] rounded-xl p-6 mb-8">
                <h3 className="text-2xl font-semibold mb-4 text-accent">Legal requests</h3>
                <p className="text-gray-300">
                  We may disclose information if Pakistani law or a valid authority request requires it, or if disclosure is needed to protect the site, readers, or others from harm.
                </p>
              </div>

              <h2 className="text-3xl font-bold mt-12 mb-6 text-white">Retention and security</h2>
              <div className="bg-[#242B68] rounded-xl p-6 mb-8">
                <p className="text-gray-300 mb-4">
                  Contact emails are kept only as long as needed to answer the question and maintain a short support record. Server logs follow the host’s normal retention. Pages are served over HTTPS. No website control is perfect, so avoid sending sensitive account secrets through email or the contact form.
                </p>
              </div>

              <h2 className="text-3xl font-bold mt-12 mb-6 text-white">Your choices</h2>
              <div className="bg-[#242B68] rounded-xl p-6 mb-8">
                <p className="text-gray-300 mb-4">
                  You can ask what contact information we hold about a message you sent, request a correction, or ask us to delete that correspondence when we no longer need it. Browser settings can limit cookies. For data held inside the Ludo333 app, use the in-app support or account tools provided by the app operator.
                </p>
                <p className="text-gray-300">
                  To make a website privacy request, email <a href="mailto:support@ludo333.org.pk" className="text-accent hover:underline">support@ludo333.org.pk</a>.
                </p>
              </div>

              <h2 className="text-3xl font-bold mt-12 mb-6 text-white">Age restriction</h2>
              <div className="bg-red-900/20 border-l-4 border-red-500 rounded-r-lg p-6 mb-8">
                <p className="text-gray-300 mb-4">
                  <strong className="text-white">Important:</strong> Ludo333 real-money features are for adults 18 or older. This guide is written for adult readers. We do not knowingly collect personal information from anyone under 18 through the contact form or email.
                </p>
                <p className="text-gray-300">
                  If you believe a minor sent us personal information, contact us and we will delete the message where we can identify it.
                </p>
              </div>

              <h2 className="text-3xl font-bold mt-12 mb-6 text-white">Third-party links</h2>
              <div className="bg-[#242B68] rounded-xl p-6 mb-8">
                <p className="text-gray-300">
                  Download buttons and some guide links leave ludo333.org.pk. Those destinations have their own privacy practices. Review them before you install an APK or submit payment details.
                </p>
              </div>

              <h2 className="text-3xl font-bold mt-12 mb-6 text-white">Changes to this policy</h2>
              <div className="bg-[#242B68] rounded-xl p-6 mb-8">
                <p className="text-gray-300">
                  We may update this page when the website’s contact, hosting, or analytics setup changes. The “Last Updated” date at the top shows the current version. Continued use of the site after a change means you have read the revised policy.
                </p>
              </div>

              <h2 className="text-3xl font-bold mt-12 mb-6 text-white">Contact Us</h2>
              <div className="bg-accent/10 border-l-4 border-accent rounded-r-lg p-6 mb-4">
                <p className="text-gray-300 mb-4">
                  Questions about this website privacy policy can be sent here:
                </p>
                <ul className="space-y-3 text-gray-300">
                  <li>
                    <strong className="text-white mr-2">Email:</strong>
                    <a href="mailto:support@ludo333.org.pk" className="text-accent hover:underline">support@ludo333.org.pk</a>
                  </li>
                  <li>
                    <strong className="text-white mr-2">Website:</strong>
                    <Link href="/" className="text-accent hover:underline">ludo333.org.pk</Link>
                  </li>
                  <li>
                    <strong className="text-white mr-2">Support:</strong>
                    <Link href="/contact-us" className="text-accent hover:underline">Visit the Contact Us page</Link>
                  </li>
                </ul>
              </div>

              <div className="bg-[#242B68] rounded-xl p-6 mt-8 text-center">
                <p className="text-gray-400 text-sm mb-4">
                  This policy applies to ludo333.org.pk only. It is not the privacy policy of the Ludo333 mobile application.
                </p>
                <p className="text-gray-400 text-sm">
                  © 2026 Ludo333 guide. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
