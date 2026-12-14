import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import AppleThemeToggle from './AppleThemeToggle';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Blog', href: '/blog' },
  { name: 'Docs', href: '/Docs' },
];

export const AppleNavbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();

  const isActive = (href: string) => {
    if (href === '/') return router.pathname === '/';
    return router.pathname.toLowerCase().startsWith(href.toLowerCase());
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav border-b border-hairline">
      <div className="container-apple h-14 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <Link
          href="/"
          className="text-[15px] font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 hover:text-primary transition-colors duration-apple"
        >
          Muhammad Fandu
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-apple ${
                  active ? 'text-primary' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.name}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-primary transition-all duration-apple ease-apple ${
                    active ? 'w-full' : 'w-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + primary action + mobile drawer trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <AppleThemeToggle variant="icon" />

          <a
            href="mailto:muhammad.p.widodo@gmail.com"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-white bg-primary hover:bg-primary-hover rounded-lg transition-colors duration-apple whitespace-nowrap shrink-0"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-ink hover:bg-surface transition-colors duration-apple"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div className="md:hidden bg-canvas/95 backdrop-blur-xl border-t border-hairline">
          <nav aria-label="Mobile navigation" className="container-apple py-4 flex flex-col gap-1">
            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-apple ${
                    active ? 'bg-primary-50 dark:bg-primary-900/30 text-primary' : 'text-ink-secondary hover:bg-surface hover:text-ink'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <a
              href="mailto:muhammad.p.widodo@gmail.com"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 px-4 py-2.5 rounded-lg text-sm font-medium text-center text-white bg-primary hover:bg-primary-hover transition-colors duration-apple"
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default AppleNavbar;