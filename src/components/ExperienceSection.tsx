import { Award } from 'lucide-react';
import { EXPERIENCE_COPY } from '../data/siteContent';

/** Section highlighting sectional title and portfolio management perspective. */
export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-stone-200 bg-stone-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-2xl border border-stone-200 bg-white p-7 shadow-sm sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-widest text-accent-600 uppercase">
              Industry Perspective
            </p>
            <h2
              id="experience-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
            >
              {EXPERIENCE_COPY.heading}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-stone-700 sm:text-lg">
              {EXPERIENCE_COPY.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-navy-900/15 bg-navy-50/70 p-6">
              <div className="flex items-center gap-2.5 text-navy-900">
                <Award className="h-5 w-5 text-accent-600" aria-hidden="true" />
                <h3 className="font-display text-base font-bold">
                  Wider Property Environment Focus
                </h3>
              </div>
              <ul className="mt-4 space-y-3">
                {EXPERIENCE_COPY.pillars.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-center gap-3 rounded-lg border border-stone-200/80 bg-white px-4 py-3 text-sm font-semibold text-navy-900"
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full bg-accent-600"
                    />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
