import { ArrowUpRight, Briefcase, Building2, Factory, KeyRound } from 'lucide-react';
import { CLIENT_SEGMENTS, type ClientSegment } from '../data/siteContent';

const SEGMENT_ICONS: Record<ClientSegment['iconName'], typeof Building2> = {
  'building-2': Building2,
  briefcase: Briefcase,
  'key-round': KeyRound,
  factory: Factory,
};

interface WhoWeSupportSectionProps {
  onSelectClientType: (clientTitle: string) => void;
}

/** 2x2 grid outlining the four core property and business client groups supported. */
export function WhoWeSupportSection({ onSelectClientType }: WhoWeSupportSectionProps) {
  return (
    <section
      id="who-we-support"
      aria-labelledby="who-we-support-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-accent-600 uppercase">
            Client Partnerships
          </p>
          <h2
            id="who-we-support-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
          >
            Who We Support
          </h2>
          <p className="mt-3 text-base leading-relaxed text-stone-600 sm:text-lg">
            Tailored coordination and practical oversight for property decision-makers across Cape
            Town and the Western Cape.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {CLIENT_SEGMENTS.map((segment) => {
            const Icon = SEGMENT_ICONS[segment.iconName];
            return (
              <article
                key={segment.id}
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-navy-50/45 p-6 transition-colors hover:border-navy-900/30 hover:bg-navy-50/80 sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white shadow-xs">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-navy-900">
                      {segment.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-stone-600">
                      {segment.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex justify-end border-t border-stone-200/80 pt-4">
                  <a
                    href="#contact"
                    onClick={() => onSelectClientType(segment.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors hover:text-accent-600"
                  >
                    <span>Request support for {segment.title}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
