import type { Metadata } from "next";
import Link from "next/link";
import PhoneScreenshot from "@/components/PhoneScreenshot";
import { DOWNLOAD_URL } from "@/content/home";
import { imageObjectLicensing } from "@/lib/schemaImageLicensing";

const SITE = "https://ludo333.org.pk";
const PAGE = `${SITE}/ludo333-login`;

export const metadata: Metadata = {
  title: {
    absolute: "Ludo333 Login Pakistan 2026 | Sign In with +92",
  },
  description:
    "Log in to Ludo333 in Pakistan with a +92 mobile number or account password. Fix failed sign-in, password recovery, shared-device risks, and OTP warnings.",
  keywords: [
    "Ludo333 login",
    "Ludo333 sign in",
    "Ludo333 +92 login",
    "Ludo333 password",
    "Ludo333 account login Pakistan",
  ],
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
  alternates: { canonical: PAGE },
  openGraph: {
    title: "Ludo333 Login Pakistan 2026",
    description:
      "Sign in to Ludo333 with +92 mobile or account credentials and recover access safely.",
    url: PAGE,
    siteName: "Ludo333",
    locale: "en_PK",
    type: "article",
    images: [
      {
        url: `${SITE}/screens/login.webp`,
        width: 651,
        height: 1024,
        alt: "Ludo333 login screen with Pakistan +92 mobile login",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ludo333 Login Pakistan 2026",
    description:
      "Step-by-step Ludo333 login and password recovery guide for Pakistan.",
    images: [`${SITE}/screens/login.webp`],
  },
};

const STEPS = [
  {
    name: "Open the current Ludo333 app",
    text: "Launch the installed V1.1.3 APK. If the app is missing, install it from the official download page before you try to sign in.",
  },
  {
    name: "Select the Login tab",
    text: "Stay on Login if you already registered. Use Register only when this phone has never created an account.",
  },
  {
    name: "Choose +92 mobile or account login",
    text: "Pakistani users usually pick Pakistan (+92) and enter the same number used at registration. Account login is for ID-based sign-in.",
  },
  {
    name: "Enter the password carefully",
    text: "Type the password without extra spaces. Use Remember account password only on a phone that belongs to you.",
  },
  {
    name: "Complete any on-screen check",
    text: "If the app asks for a verification step, finish it inside Ludo333. Do not send an OTP to anyone who messages you.",
  },
  {
    name: "Confirm the lobby opens",
    text: "After Login, wait for Home to load. Check Profile if the session looks unfamiliar, then continue to games or wallet tools.",
  },
] as const;

const FAQS = [
  {
    q: "Why is my Ludo333 login failing?",
    a: "The usual causes are a mistyped number, an old password, an outdated APK, or a weak connection. Retry once on the current app before using Forgot Password.",
  },
  {
    q: "Can I log in to Ludo333 with a +92 number?",
    a: "Yes. The login screen supports Pakistan (+92) mobile login when that number was used at registration. Enter the number without inventing a new account.",
  },
  {
    q: "What should I do if I forgot my Ludo333 password?",
    a: "Use Forgot Password on the login screen and follow the in-app recovery path. Do not pay anyone who offers to unlock the account from outside the app.",
  },
] as const;

export default function Ludo333LoginPage() {
  return (
    <article className="min-h-screen bg-primary">
      <section className="border-b border-gray-800 bg-secondary py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
              Account access
            </p>
            <h1 className="mb-6 text-3xl font-bold text-white md:text-5xl">
              Ludo333 Login: Sign In with +92 in Pakistan
            </h1>
            <p className="mb-8 text-lg text-gray-300 md:text-xl">
              Mobile or account login for returning Ludo333 users, plus password
              recovery and session checks.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-accent px-8 py-4 text-lg font-bold text-primary hover:bg-accent/90"
              >
                Open the Official APK
              </a>
              <Link
                href="/ludo333-register"
                className="inline-block rounded-full border border-gray-600 px-8 py-4 text-lg font-semibold text-gray-200 hover:border-accent hover:text-accent"
              >
                Need an account? Register
              </Link>
            </div>
            <PhoneScreenshot
              src="/screens/login.webp"
              alt="Ludo333 login screen with Pakistan +92 mobile login"
              title="Ludo333 login form with +92 mobile option"
              width={651}
              height={1024}
              priority
              className="mt-10"
            />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl space-y-6 text-lg leading-8 text-gray-300">
            <p>
              Ludo333 login is for players who already created an account. The
              screen can offer Pakistan (+92) mobile login, account login,
              Remember account password, Forgot Password, Customer Service,
              Demo, and Google quick login when those options are enabled. This
              page covers returning access only. First-time users should{" "}
              <Link
                href="/ludo333-register"
                className="font-semibold text-accent hover:underline"
              >
                register a Ludo333 account
              </Link>{" "}
              first.
            </p>
            <p>
              Use the same identifier and password from signup. If you installed
              a different APK, the login form can look familiar and still reject
              valid details. Reinstall from the{" "}
              <Link
                href="/download-ludo333"
                className="font-semibold text-accent hover:underline"
              >
                Ludo333 download page
              </Link>{" "}
              when the version label does not match V1.1.3.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-800 bg-secondary py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-10 text-center text-3xl font-bold text-white md:text-4xl">
              How to log in to Ludo333
            </h2>
            <ol className="space-y-6">
              {STEPS.map((step, index) => (
                <li
                  key={step.name}
                  className="rounded-xl bg-[#242B68] p-6 md:p-8"
                >
                  <div className="flex items-start gap-5">
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-secondary text-xl font-bold"
                    >
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="mb-2 text-xl font-bold text-white">
                        {step.name}
                      </h3>
                      <p className="leading-7 text-gray-300">{step.text}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            <div className="rounded-xl bg-secondary p-8">
              <h2 className="mb-4 text-2xl font-bold text-[#FFC933]">
                +92 mobile login
              </h2>
              <p className="leading-8 text-gray-300">
                Select Pakistan (+92), enter the registered mobile number, then
                the password. Extra country codes or a missing leading digit are
                common reasons the form rejects a valid account. If the number
                changed, use in-app Customer Service instead of opening a second
                account with the new SIM.
              </p>
            </div>
            <div className="rounded-xl bg-secondary p-8">
              <h2 className="mb-4 text-2xl font-bold text-[#FFC933]">
                Account, Google, and Demo
              </h2>
              <p className="leading-8 text-gray-300">
                Account login is for users who signed up with an ID rather than
                a phone number. Google quick login appears only when that
                binding exists on the account. Demo mode is not a substitute for
                a real login and does not give wallet access.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-800 bg-secondary py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl space-y-6">
            <h2 className="text-3xl font-bold text-white">
              Failed login, password reset, and OTP safety
            </h2>
            <p className="leading-8 text-gray-300">
              After one failed attempt, check caps lock, extra spaces, and
              whether you are on mobile login or account login. Switch between
              Wi-Fi and mobile data if the button spins without a result. Use
              Forgot Password only after you confirm the identifier is correct.
            </p>
            <p className="leading-8 text-gray-300">
              A legitimate recovery flow stays inside Ludo333. Anyone who asks
              for your password, OTP, or JazzCash PIN on WhatsApp or Telegram is
              not providing official login help. After a successful sign-in on a
              shared phone, log out and turn off Remember account password.
            </p>
            <p className="leading-8 text-gray-300">
              Once the lobby opens, you can review wallet tools. Bind receiving
              accounts only after login is stable, then follow the{" "}
              <Link
                href="/withdraw-money-from-ludo333"
                className="font-semibold text-accent hover:underline"
              >
                withdraw guide
              </Link>{" "}
              when you are ready to cash out.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold text-white">
              Ludo333 login FAQs
            </h2>
            <div className="space-y-5">
              {FAQS.map((faq) => (
                <div key={faq.q} className="rounded-xl bg-secondary p-6">
                  <h3 className="mb-2 text-xl font-bold text-accent">{faq.q}</h3>
                  <p className="leading-7 text-gray-300">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-800 bg-secondary py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">
              After you sign in
            </h2>
            <p className="mb-8 text-lg text-gray-300">
              Confirm the account is yours, keep OTPs private, and treat
              real-money play as entertainment. Adults 18+ only.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/deposit-money-in-ludo333"
                className="rounded-full bg-accent px-8 py-3 font-bold text-primary"
              >
                Deposit Guide
              </Link>
              <Link
                href="/blog/is-ludo333-safe-pakistan"
                className="rounded-full border border-gray-600 px-8 py-3 font-semibold text-gray-200 hover:border-accent hover:text-accent"
              >
                Safety checks
              </Link>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "HowTo",
                name: "How to log in to Ludo333 in Pakistan",
                description:
                  "Sign in to Ludo333 with a +92 mobile number or account password.",
                url: PAGE,
                image: {
                  "@type": "ImageObject",
                  url: `${SITE}/screens/login.webp`,
                  ...imageObjectLicensing,
                },
                step: STEPS.map((step, index) => ({
                  "@type": "HowToStep",
                  position: index + 1,
                  name: step.name,
                  text: step.text,
                })),
              },
              {
                "@type": "FAQPage",
                mainEntity: FAQS.map((faq) => ({
                  "@type": "Question",
                  name: faq.q,
                  acceptedAnswer: { "@type": "Answer", text: faq.a },
                })),
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: SITE },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Ludo333 Login",
                    item: PAGE,
                  },
                ],
              },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
    </article>
  );
}
