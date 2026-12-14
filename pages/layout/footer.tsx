import Link from 'next/link';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-obsidian text-white border-t border-white/10">
      <div className="container-apple py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Editorial Brand Summary */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="text-lg font-semibold tracking-tight text-white hover:text-primary-soft transition-colors duration-apple"
            >
              Muhammad Fandu
            </Link>
            <p className="mt-4 text-sm text-neutral-400 leading-relaxed max-w-sm">
              Frontend Web Artisan crafting fast, accessible web applications, scalable design systems, and thoughtful digital interfaces from Southeast Asia.
            </p>
            <div className="mt-6">
              <a
                href="mailto:muhammad.p.widodo@gmail.com"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary-soft hover:text-primary-300 transition-colors duration-apple"
              >
                muhammad.p.widodo@gmail.com
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 md:col-start-7">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-neutral-400 mb-4">
              Explore
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="text-neutral-300 hover:text-white transition-colors duration-apple">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-neutral-300 hover:text-white transition-colors duration-apple">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-neutral-300 hover:text-white transition-colors duration-apple">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/Docs" className="text-neutral-300 hover:text-white transition-colors duration-apple">
                  Documentation
                </Link>
              </li>
            </ul>
          </div>

          {/* Social & Connect Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-neutral-400 mb-4">
              Connect
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="https://www.linkedin.com/in/muhammad-widodo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white transition-colors duration-apple"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://medium.com/@muhammadfandu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white transition-colors duration-apple"
                >
                  Medium
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/muhammadfandu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white transition-colors duration-apple"
                >
                  Instagram
                </a>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-neutral-300 hover:text-white transition-colors duration-apple">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Hairline */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© {year} Muhammad Fandu. All rights reserved.</p>
          <p className="font-mono tabular-nums text-neutral-500">
            Crafted in Southeast Asia
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;