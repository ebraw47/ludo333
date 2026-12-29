import type { Metadata } from "next";
import Link from "next/link";
import PhoneScreenshot from "@/components/PhoneScreenshot";
import { DOWNLOAD_URL } from "@/content/home";
import { imageObjectLicensing } from "@/lib/schemaImageLicensing";

const SITE = "https://ludo333.org.pk";
const PAGE = `${SITE}/ludo333-register`;

export const metadata: Metadata = {
  title: {
    absolute: "Ludo333 Register Pakistan 2026 | Create Your Account",
  },
  description:
    "Register a Ludo333 account in Pakistan with phone, email, or account ID. Follow the V1.1.3 signup steps, 18+ checks, password tips, and common registration errors.",
  keywords: [
    "Ludo333 register",
    "Ludo333 registration",
    "Ludo333 sign up",
    "Ludo333 account Pakistan",
    "create Ludo333 account",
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
    title: "Ludo333 Register Pakistan 2026",
    description:
      "Create a Ludo333 account with phone, email, or account ID and complete the 18+ signup checks.",
    url: PAGE,
    siteName: "Ludo333",
    locale: "en_PK",
    type: "article",
    images: [
      {
        url: `${SITE}/screens/register.webp`,
        width: 651,
        height: 1024,
        alt: "Ludo333 register screen with phone email and account signup",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ludo333 Register Pakistan 2026",
    description:
      "Step-by-step Ludo333 registration guide for Pakistani Android users.",
    images: [`${SITE}/screens/register.webp`],
  },
};

const STEPS = [
  {
    name: "Install the current Ludo333 APK",
    text: "Download V1.1.3 from ludo333.org.pk and open the app only after the install finishes. An old or renamed package can show a different register form.",
  },
  {
    name: "Open Register",
    text: "On the welcome screen, tap Register. Keep Login selected only if you already created an account.",
  },
  {
    name: "Choose phone, email, or account ID",
    text: "Enter one identifier you control. A Pakistani mobile number is the most useful choice because later recovery and wallet alerts often use that number.",
  },
  {
    name: "Create and confirm a unique password",
    text: "Use a password you do not reuse on JazzCash, EasyPaisa, or email. Confirm it carefully so a typing error does not lock you out on first login.",
  },
  {
    name: "Accept the 18+ agreement",
    text: "Tick the over-18 checkbox and the User Agreement. Ludo333 real-money features are for adults only.",
  },
  {
    name: "Submit and continue to login",
    text: "Tap Register, wait for the confirmation, then sign in with the same identifier and password before opening Deposit or games.",
  },
] as const;

const FAQS = [
  {
    q: "Do I need a Pakistani mobile number to register on Ludo333?",
    a: "The register screen can accept phone, email, or account ID. A +92 number is still the most practical option for later login, OTP checks, and wallet notices.",
  },
  {
    q: "Can I register more than one Ludo333 account?",
    a: "Use one account tied to a number you control. Extra accounts make recovery and withdrawal reviews harder if payment details do not match.",
  },
  {
    q: "What if Register fails or the form does not submit?",
    a: "Check the identifier format, password match, 18+ checkbox, and network. Update to the current APK, then try again before creating a second account.",
  },
] as const;

export default function Ludo333RegisterPage() {
  return (
    <article className="min-h-screen bg-primary">
      <section className="border-b border-gray-800 bg-secondary py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
              Account setup
            </p>
            <h1 className="mb-6 text-3xl font-bold text-white md:text-5xl">
              Ludo333 Register: Create Your Account in Pakistan
            </h1>
            <p className="mb-8 text-lg text-gray-300 md:text-xl">
              Phone, email, or account ID signup for Ludo333 V1.1.3, with 18+
              checks and first-login preparation.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-accent px-8 py-4 text-lg font-bold text-primary hover:bg-accent/90"
              >
                Download APK, Then Register
              </a>
              <Link
                href="/ludo333-login"
                className="inline-block rounded-full border border-gray-600 px-8 py-4 text-lg font-semibold text-gray-200 hover:border-accent hover:text-accent"
              >
                Already registered? Log in
              </Link>
            </div>
            <PhoneScreenshot
              src="/screens/register.webp"
              alt="Ludo333 register screen with phone email account signup"
              title="Ludo333 registration form for Pakistani users"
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
              Ludo333 registration is the first account step after you install
              the Android APK. The form is short, but a wrong number, reused
              password, or skipped 18+ box can block login and later wallet
              checks. This page covers only signup. If you already have an
              account, use the{" "}
              <Link
                href="/ludo333-login"
                className="font-semibold text-accent hover:underline"
              >
                Ludo333 login guide
              </Link>
              .
            </p>
            <p>
              Install from the{" "}
              <Link
                href="/download-ludo333"
                className="font-semibold text-accent hover:underline"
              >
                official download page
              </Link>{" "}
              before you open Register. Keep an active mobile number nearby,
              choose a password you do not use on JazzCash or EasyPaisa, and
              stay on a stable connection until the form submits.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-800 bg-secondary py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold text-white">
              What you need before Ludo333 registration
            </h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {[
                "Ludo333 V1.1.3 installed from a source you trust",
                "A phone number, email, or account ID you control",
                "A unique password that is not used on wallet apps",
                "Confirmation that you are 18 or older",
                "A stable 4G, 5G, or Wi-Fi connection",
                "No borrowed identity or shared OTP access",
              ].map((item) => (
                <li
                  key={item}
                  className="rounded-xl bg-[#242B68] p-5 text-gray-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-10 text-center text-3xl font-bold text-white md:text-4xl">
              How to register on Ludo333
            </h2>
            <ol className="space-y-6">
              {STEPS.map((step, index) => (
                <li
                  key={step.name}
                  className="rounded-xl bg-secondary p-6 md:p-8"
                >
                  <div className="flex items-start gap-5">
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#242B68] text-xl font-bold"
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

      <section className="border-y border-gray-800 bg-secondary py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            <div>
              <h2 className="mb-4 text-2xl font-bold text-[#FFC933]">
                Phone, email, or account ID
              </h2>
              <p className="leading-8 text-gray-300">
                The register screen can offer more than one identifier. Phone
                signup is the easiest path for Pakistani users because the same
                +92 number can later be used on the login screen. Email or
                account ID is fine if that is what the live form requests, but
                write the exact value down. A single wrong character is enough
                to make the next login fail.
              </p>
            </div>
            <div>
              <h2 className="mb-4 text-2xl font-bold text-[#FFC933]">
                Invitation codes and promo tags
              </h2>
              <p className="leading-8 text-gray-300">
                Some builds show an optional invitation field or a promo tag on
                the Register button. Enter a code only when it belongs to a
                person you know. A bonus banner is not proof that reward funds
                can be withdrawn. Read the live promo terms after you sign in.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-3xl font-bold text-white">
              Common Ludo333 registration problems
            </h2>
            <div className="space-y-5 text-gray-300">
              <p>
                If Register stays disabled, confirm the 18+ box is ticked and
                both password fields match. If the form submits and then returns
                to the welcome screen, open Login with the same identifier
                instead of creating a second account.
              </p>
              <p>
                A cloned APK can show a look-alike form and still fail later.
                Reinstall from the download page if the register layout does not
                match the current V1.1.3 screens. After the first successful
                login, review account security before you{" "}
                <Link
                  href="/deposit-money-in-ludo333"
                  className="font-semibold text-accent hover:underline"
                >
                  deposit money in Ludo333
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-800 bg-secondary py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold text-white">
              Ludo333 register FAQs
            </h2>
            <div className="space-y-5">
              {FAQS.map((faq) => (
                <div key={faq.q} className="rounded-xl bg-[#242B68] p-6">
                  <h3 className="mb-2 text-xl font-bold text-accent">{faq.q}</h3>
                  <p className="leading-7 text-gray-300">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-white">
              Next step after registration
            </h2>
            <p className="mb-8 text-lg text-gray-300">
              Sign in with the new account, confirm the lobby opens, and only
              then review wallet options. Adults 18+ only. Real-money play can
              lose PKR.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/ludo333-login"
                className="rounded-full bg-accent px-8 py-3 font-bold text-primary"
              >
                Ludo333 Login Guide
              </Link>
              <Link
                href="/blog/ludo333-registration-login-guide"
                className="rounded-full border border-gray-600 px-8 py-3 font-semibold text-gray-200 hover:border-accent hover:text-accent"
              >
                Full account security guide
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
                name: "How to register a Ludo333 account in Pakistan",
                description:
                  "Create a Ludo333 account with phone, email, or account ID on Android.",
                url: PAGE,
                image: {
                  "@type": "ImageObject",
                  url: `${SITE}/screens/register.webp`,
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
                    name: "Ludo333 Register",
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
