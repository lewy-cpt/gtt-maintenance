import { Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_LINKS, SITE_INFO } from '../data/siteContent';

/** Sticky site header with responsive navigation and direct contact access. */
export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/90 bg-stone-50/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-sm font-bold tracking-wider text-stone-50 shadow-sm ring-1 ring-brass-500/30 transition-colors group-hover:bg-navy-800"
          >
            GK
          </span>
          <span className="flex flex-col">
            <span className="whitespace-nowrap font-display text-base font-bold tracking-tight text-navy-900 sm:text-lg">
              {SITE_INFO.name}
            </span>
            <span className="whitespace-nowrap text-[11px] font-medium tracking-wide text-stone-600 uppercase">
              Maintenance &amp; Special Projects
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex xl:gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-stone-700 transition-colors hover:text-navy-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <a
            href={SITE_INFO.phoneHref}
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-50 xl:inline-flex"
          >
            <Phone className="h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />
            <span>{SITE_INFO.phoneDisplay}</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-navy-800"
          >
            Discuss a Project
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-stone-200 bg-white p-2 text-navy-900 shadow-xs transition-colors hover:bg-stone-100 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-stone-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-stone-700 transition-colors hover:bg-stone-100 hover:text-navy-900"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-stone-200 pt-4">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy-900/20 bg-navy-50 px-4 py-2.5 text-sm font-semibold text-navy-900"
            >
              <Phone className="h-4 w-4 text-accent-600" aria-hidden="true" />
              <span>Call {SITE_INFO.phoneDisplay}</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Discuss a Project
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
