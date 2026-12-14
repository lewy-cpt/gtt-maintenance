import { useState } from 'react';
import { APPROACH_STEPS } from '../data/siteContent';

/** Interactive 5-stage project workflow from Assess through Close Out. */
export function ApproachSection() {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="bg-navy-950 py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-brass-500 uppercase">
            Structured Delivery
          </p>
          <h2
            id="approach-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Our Approach
          </h2>
          <p className="mt-3 text-base leading-relaxed text-navy-100 sm:text-lg">
            Every maintenance requirement and special project follows a clear five-step progression
            to keep stakeholders informed and work moving through to completion.
          </p>
        </div>

        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {APPROACH_STEPS.map((item) => {
            const isSelected = activeStep === item.step;
            return (
              <li key={item.step} className="flex">
                <button
                  type="button"
                  onClick={() => setActiveStep(item.step)}
                  aria-pressed={isSelected}
                  className={`flex w-full flex-col rounded-xl border p-5 text-left transition-all ${
                    isSelected
                      ? 'border-brass-500 bg-navy-800 shadow-lg ring-1 ring-brass-500/40'
                      : 'border-white/15 bg-navy-900/70 hover:border-white/30 hover:bg-navy-900'
                  }`}
                >
                  <span className="font-mono text-xs font-bold tracking-widest text-brass-500">
                    STEP {item.code}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy-100">
                    {item.summary}
                  </p>
                  <p className="mt-auto border-t border-white/10 pt-3 text-xs font-medium leading-relaxed text-stone-300">
                    {item.focus}
                  </p>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
