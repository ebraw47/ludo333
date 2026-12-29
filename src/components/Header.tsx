'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import MobileNavigation from './MobileNavigation';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/download-ludo333', label: 'Download' },
  { href: '/ludo333-register', label: 'Register' },
  { href: '/ludo333-login', label: 'Login' },
  { href: '/deposit-money-in-ludo333', label: 'Deposit' },
  { href: '/withdraw-money-from-ludo333', label: 'Withdraw' },
  { href: '/ludo333-for-pc', label: 'PC' },
  { href: '/blog', label: 'Blog' },
];

export default function Header() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <header className="bg-primary py-3 px-4 md:px-8 sticky top-0 z-30 border-b border-gray-800">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2" aria-label="Ludo333 Home">
          <div className="relative h-12 w-12 md:h-14 md:w-14 flex-shrink-0 overflow-hidden rounded-xl">
            <Image
              src="/screens/header-try-mark.webp"
              alt="Ludo333 Logo"
              fill
              sizes="56px"
              className="object-cover"
              priority={true}
              fetchPriority="high"
              unoptimized
            />
          </div>
          <span className="text-accent text-xl md:text-2xl font-bold">
            Ludo333
          </span>
        </Link>

        <nav className="hidden md:flex space-x-4 lg:space-x-6">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`relative font-medium transition-colors pb-1 group ${
                isActive(href)
                  ? 'text-accent'
                  : 'text-white hover:text-accent'
              }`}
            >
              {label}
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-accent rounded-full transition-all duration-300 ${
                  isActive(href) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          ))}
        </nav>

        <MobileNavigation />
      </div>
    </header>
  );
}