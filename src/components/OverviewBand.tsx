import { OVERVIEW_COPY } from '../data/siteContent';

/** Deep Cape Navy overview band mirroring the PDF cover authority and intro narrative. */
export function OverviewBand() {
  return (
    <section aria-labelledby="overview-heading" className="bg-navy-900 py-14 text-white sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-widest text-brass-500 uppercase">
              Practical Property Support
            </p>
            <h2
              id="overview-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              {OVERVIEW_COPY.heading}
            </h2>
          </div>

          <div className="space-y-4 text-base leading-relaxed text-navy-100 sm:text-lg lg:col-span-8">
            {OVERVIEW_COPY.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 28)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
