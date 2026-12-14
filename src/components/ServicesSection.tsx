import {
  CalendarClock,
  CheckSquare,
  ClipboardCheck,
  FileSpreadsheet,
  Hammer,
  HardHat,
  SearchCheck,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from '../data/siteContent';

const SERVICE_ICONS: Record<ServiceItem['iconName'], typeof ClipboardCheck> = {
  'clipboard-check': ClipboardCheck,
  hammer: Hammer,
  'search-check': SearchCheck,
  'hard-hat': HardHat,
  'file-spreadsheet': FileSpreadsheet,
  'calendar-clock': CalendarClock,
  'check-square': CheckSquare,
  users: Users,
};

/** Filterable 8-card grid detailing all maintenance and special project services. */
export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const visibleServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-accent-600 uppercase">
              What We Do
            </p>
            <h2
              id="services-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
            >
              Services
            </h2>
            <p className="mt-3 text-base leading-relaxed text-stone-600 sm:text-lg">
              Comprehensive freelance coordination from initial site inspection and quotation
              comparisons to snag resolution and final project handover.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by focus area"
            className="flex flex-wrap gap-2"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const selected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                    selected
                      ? 'bg-navy-900 text-white shadow-xs'
                      : 'border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 hover:text-navy-900'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleServices.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <article
                key={service.id}
                className="group flex flex-col rounded-xl border border-stone-200 bg-stone-50/70 p-6 transition-all hover:-translate-y-0.5 hover:border-navy-900/30 hover:bg-white hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-900 text-white shadow-xs transition-colors group-hover:bg-accent-600">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-navy-900">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
