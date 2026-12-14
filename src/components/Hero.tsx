import { ArrowRight, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import glynisPortrait from '../assets/glynis-krull.jpg';
import { SITE_INFO } from '../data/siteContent';

/** Hero section featuring brand positioning, direct contact links, and enhanced portrait. */
export function Hero() {
  const pillars = SITE_INFO.tagline.split(' | ');

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-stone-50 pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      {/* Subtle architectural background grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_top_right,_rgba(22,55,80,0.06),_transparent_52%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-navy-900 shadow-xs">
            <MapPin className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
            <span>{SITE_INFO.locationDot}</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
            {SITE_INFO.name}
            <span className="mt-2 block text-2xl font-bold tracking-normal text-accent-600 sm:text-3xl">
              {SITE_INFO.subtitle}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-700 sm:text-xl">
            {SITE_INFO.heroSummary}
          </p>

          <ul
            aria-label="Core service values"
            className="mt-6 flex flex-wrap items-center gap-2.5"
          >
            {pillars.map((pillar) => (
              <li
                key={pillar}
                className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 bg-white px-3 py-1.5 text-sm font-semibold text-navy-900 shadow-2xs"
              >
                <ShieldCheck className="h-4 w-4 text-brass-500" aria-hidden="true" />
                <span>{pillar}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-6 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-navy-800"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-lg border border-navy-900/20 bg-white px-6 py-3.5 text-base font-semibold text-navy-900 transition-colors hover:border-navy-900/40 hover:bg-navy-50"
            >
              Explore Services
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-stone-200 pt-6 text-sm">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 font-semibold text-navy-900 transition-colors hover:text-accent-600"
            >
              <Phone className="h-4 w-4 text-accent-600" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
            <a
              href={SITE_INFO.emailHref}
              className="inline-flex items-center gap-2 font-semibold text-navy-900 transition-colors hover:text-accent-600"
            >
              <Mail className="h-4 w-4 text-accent-600" aria-hidden="true" />
              <span>{SITE_INFO.email}</span>
            </a>
          </div>
        </div>

        {/* Enhanced Portrait Showcase */}
        <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="relative">
            {/* Architectural offset navy frame */}
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 top-5 left-5 rounded-2xl bg-navy-900 shadow-lg sm:-bottom-5 sm:-right-5"
            />
            <div
              aria-hidden="true"
              className="absolute -left-3 -top-3 h-20 w-20 rounded-tl-2xl border-l-2 border-t-2 border-brass-500/60"
            />

            <figure className="relative overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-xl">
              <img
                src={glynisPortrait}
                alt="Portrait of Glynis Krull, Freelance Maintenance and Special Projects Coordinator in Cape Town"
                width={960}
                height={1280}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="aspect-[3/4] w-full object-cover object-top"
              />
              <figcaption className="border-t border-stone-200/80 bg-white/95 px-5 py-3.5 backdrop-blur-xs">
                <p className="font-display text-sm font-bold text-navy-900">
                  {SITE_INFO.name}
                </p>
                <p className="text-xs font-medium text-stone-600">
                  Sectional Title, Maintenance &amp; Property Project Support
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
