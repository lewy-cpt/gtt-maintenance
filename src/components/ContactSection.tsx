import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { CLIENT_SEGMENTS, SERVICES, SITE_INFO } from '../data/siteContent';

interface ContactSectionProps {
  selectedClientType: string;
  onSelectClientType: (clientType: string) => void;
}

interface FormState {
  name: string;
  contact: string;
  service: string;
  details: string;
}

/** Contact section with direct click/copy channels and a client-side inquiry composer. */
export function ContactSection({
  selectedClientType,
  onSelectClientType,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    contact: '',
    service: SERVICES[0].title,
    details: '',
  });
  const [error, setError] = useState<string>('');
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | 'summary' | null>(null);
  const [preparedMailto, setPreparedMailto] = useState<string>('');

  const activeClientType = selectedClientType || CLIENT_SEGMENTS[0].title;

  const copyText = async (text: string, field: 'phone' | 'email' | 'summary') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2400);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; fail quietly without breaking UI.
    }
  };

  const buildInquirySummary = () =>
    [
      `Name: ${form.name.trim()}`,
      `Reply Contact: ${form.contact.trim()}`,
      `Client Type: ${activeClientType}`,
      `Service Area: ${form.service}`,
      '',
      'Project Details:',
      form.details.trim(),
    ].join('\n');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.details.trim()) {
      setError('Please complete your name, phone or email, and a brief project description.');
      return;
    }

    setError('');
    const subject = encodeURIComponent(`Project Support Inquiry — ${form.service}`);
    const body = encodeURIComponent(buildInquirySummary());
    const mailtoUrl = `${SITE_INFO.emailHref}?subject=${subject}&body=${body}`;
    setPreparedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Direct Contact Card */}
          <div className="flex flex-col justify-between rounded-2xl bg-navy-900 p-7 text-white shadow-lg sm:p-9 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-widest text-brass-500 uppercase">
                Get In Touch
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                Need Support With a Maintenance or Special Project?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-navy-100">
                Let&apos;s discuss how freelance project support can assist your team — whether for
                a single project, a defined period, or ongoing maintenance coordination.
              </p>

              <dl className="mt-8 space-y-5 border-t border-white/15 pt-7">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-brass-500" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold tracking-wide text-navy-100 uppercase">
                        Phone
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={SITE_INFO.phoneHref}
                          className="text-lg font-bold text-white hover:underline"
                        >
                          {SITE_INFO.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(SITE_INFO.phoneDisplay, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1 rounded-md border border-white/20 px-2.5 py-1.5 text-xs font-medium text-navy-100 transition-colors hover:bg-white/10"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-1 h-5 w-5 shrink-0 text-brass-500" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold tracking-wide text-navy-100 uppercase">
                        Email
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={SITE_INFO.emailHref}
                          className="break-all text-lg font-bold text-white hover:underline"
                        >
                          {SITE_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(SITE_INFO.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 rounded-md border border-white/20 px-2.5 py-1.5 text-xs font-medium text-navy-100 transition-colors hover:bg-white/10"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-brass-500" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold tracking-wide text-navy-100 uppercase">
                      Service Area
                    </dt>
                    <dd className="mt-0.5 text-base font-semibold text-white">
                      {SITE_INFO.locationDot}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <p className="mt-8 border-t border-white/15 pt-5 text-xs font-medium tracking-wide text-navy-100 uppercase">
              {SITE_INFO.tagline}
            </p>
          </div>

          {/* Right Inquiry Form */}
          <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-7 sm:p-9 lg:col-span-7">
            <h3 className="font-display text-2xl font-bold text-navy-900">
              Prepare a Project Inquiry
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Share your property or project requirements below to draft an email directly to
              Glynis, or copy the formatted summary to send via your preferred channel.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-sm font-semibold text-navy-900"
                  >
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    required
                    maxLength={120}
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    placeholder="e.g. Sarah van der Merwe"
                    className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 shadow-2xs focus:border-navy-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-contact"
                    className="block text-sm font-semibold text-navy-900"
                  >
                    Phone or Email
                  </label>
                  <input
                    id="inquiry-contact"
                    name="contact"
                    type="text"
                    required
                    maxLength={160}
                    value={form.contact}
                    onChange={(event) => setForm({ ...form, contact: event.target.value })}
                    placeholder="e.g. 082 000 0000 or name@company.co.za"
                    className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 shadow-2xs focus:border-navy-800 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-client-type"
                    className="block text-sm font-semibold text-navy-900"
                  >
                    Who We Are Supporting
                  </label>
                  <select
                    id="inquiry-client-type"
                    name="clientType"
                    value={activeClientType}
                    onChange={(event) => onSelectClientType(event.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 shadow-2xs focus:border-navy-800 focus:outline-none"
                  >
                    {CLIENT_SEGMENTS.map((segment) => (
                      <option key={segment.id} value={segment.title}>
                        {segment.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-service"
                    className="block text-sm font-semibold text-navy-900"
                  >
                    Primary Service Needed
                  </label>
                  <select
                    id="inquiry-service"
                    name="service"
                    value={form.service}
                    onChange={(event) => setForm({ ...form, service: event.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 shadow-2xs focus:border-navy-800 focus:outline-none"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-details"
                  className="block text-sm font-semibold text-navy-900"
                >
                  Brief Project or Maintenance Description
                </label>
                <textarea
                  id="inquiry-details"
                  name="details"
                  rows={4}
                  required
                  maxLength={2000}
                  value={form.details}
                  onChange={(event) => setForm({ ...form, details: event.target.value })}
                  placeholder="Outline the property location, scope of work, or coordination support required..."
                  className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 shadow-2xs focus:border-navy-800 focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-accent-700">
                  {error}
                </p>
              )}

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-navy-800"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>
                <button
                  type="button"
                  onClick={() => copyText(buildInquirySummary(), 'summary')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-stone-100"
                >
                  {copiedField === 'summary' ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      <span>Summary Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Inquiry Summary</span>
                    </>
                  )}
                </button>
              </div>

              {preparedMailto && (
                <p className="text-xs text-stone-600">
                  Your email client should open automatically. If it did not,{' '}
                  <a href={preparedMailto} className="font-semibold text-navy-900 underline">
                    click here to launch your email draft
                  </a>{' '}
                  or email{' '}
                  <a href={SITE_INFO.emailHref} className="font-semibold text-navy-900 underline">
                    {SITE_INFO.email}
                  </a>
                  .
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
