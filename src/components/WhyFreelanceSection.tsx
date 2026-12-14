import { CheckCircle2 } from 'lucide-react';
import { FREELANCE_BENEFITS } from '../data/siteContent';

/** Highlights the five key advantages of engaging freelance project support. */
export function WhyFreelanceSection() {
  return (
    <section
      id="why-freelance"
      aria-labelledby="why-freelance-heading"
      className="border-y border-stone-200 bg-stone-100/75 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-accent-600 uppercase">
              The Freelance Advantage
            </p>
            <h2
              id="why-freelance-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
            >
              Why Use Freelance Project Support?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
              Get experienced project coordination and reliable follow-through exactly when your
              building, portfolio, or team needs extra capacity.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {FREELANCE_BENEFITS.map((benefit, index) => (
              <div
                key={benefit.id}
                className={`rounded-xl border border-stone-200 bg-white p-5 shadow-2xs ${
                  index === FREELANCE_BENEFITS.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent-600"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy-900">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
