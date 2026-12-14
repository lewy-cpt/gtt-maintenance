import { NAV_LINKS, SITE_INFO } from '../data/siteContent';

const CURRENT_YEAR = new Date().getFullYear();

/** Minimal accessible site footer with quick navigation and direct contact details. */
export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-navy-950 py-10 text-navy-100">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="font-display text-lg font-bold text-white">
            {SITE_INFO.name} | {SITE_INFO.subtitle}
          </p>
          <p className="mt-1 text-sm text-navy-100/80">
            {SITE_INFO.location} &bull; {SITE_INFO.tagline}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-navy-100/90 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-8 flex max-w-6xl flex-col justify-between gap-3 border-t border-white/10 px-4 pt-6 text-xs text-navy-100/70 sm:flex-row sm:px-6 lg:px-8">
        <p>
          &copy; {CURRENT_YEAR} {SITE_INFO.name}. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a href={SITE_INFO.phoneHref} className="hover:text-white">
            {SITE_INFO.phoneDisplay}
          </a>
          <span aria-hidden="true">&bull;</span>
          <a href={SITE_INFO.emailHref} className="hover:text-white">
            {SITE_INFO.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
