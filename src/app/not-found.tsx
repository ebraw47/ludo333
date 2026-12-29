import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    absolute: 'Page Not Found | Ludo333',
  },
  description: 'The page you are looking for does not exist. Return to the Ludo333 homepage at ludo333.org.pk.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <p className="text-4xl md:text-6xl font-bold mb-6 text-accent">404</p>
      <h1 className="text-2xl md:text-3xl font-bold mb-4 text-white">Ludo333 Page Not Found</h1>
      <p className="text-lg mb-8 text-gray-300 max-w-lg mx-auto">
        This URL is not on ludo333.org.pk anymore. Try the homepage or one of our guides for download, deposit, withdraw, and PC setup.
      </p>
      <div className="flex flex-wrap justify-center gap-4 mb-8 text-sm">
        <Link href="/download-ludo333" className="text-accent hover:underline">
          Download Ludo333
        </Link>
        <Link href="/ludo333-register" className="text-accent hover:underline">
          Register Guide
        </Link>
        <Link href="/ludo333-login" className="text-accent hover:underline">
          Login Guide
        </Link>
        <Link href="/deposit-money-in-ludo333" className="text-accent hover:underline">
          Deposit Guide
        </Link>
        <Link href="/withdraw-money-from-ludo333" className="text-accent hover:underline">
          Withdraw Guide
        </Link>
        <Link href="/blog" className="text-accent hover:underline">
          Blog
        </Link>
      </div>
      <Link
        href="/"
        className="bg-accent hover:bg-accent-hover text-[#12153A] font-bold py-3 px-8 rounded-full inline-flex items-center transition-all shadow-lg hover:shadow-xl"
      >
        Return to Homepage
      </Link>
    </div>
  );
}