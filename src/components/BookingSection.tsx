import { CheckCircle2, Copy, MessageCircle } from 'lucide-react';
import { type FormEvent, useMemo, useState } from 'react';
import { buildWhatsAppUrl, CLINIC_INFO } from '../data/clinicInfo';

type ServiceType = 'Consultation' | 'Blood Test';

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState<ServiceType>('Blood Test');
  const [preferredDate, setPreferredDate] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const minDate = useMemo(() => getTodayIsoDate(), []);

  const message = useMemo(() => {
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    return [
      `Hello ${CLINIC_INFO.shortName},`,
      `I would like to request a ${serviceType}.`,
      `Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      `Preferred Date: ${preferredDate}`,
    ].join('\n');
  }, [name, phone, serviceType, preferredDate]);

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(message), [message]);

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!preferredDate) {
      nextErrors.date = 'Please select a preferred date.';
    }
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setCopied(false);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);

    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }

  async function handleCopyMessage() {
    if (!navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="book" className="scroll-mt-16 border-b border-slate-200 bg-[#F8FAFC] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-tight text-slate-900">
              Request a booking on WhatsApp
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Enter your details below to prepare a pre-filled WhatsApp message to{' '}
              <span className="font-semibold text-slate-900 tabular-nums">
                {CLINIC_INFO.phoneDisplay}
              </span>
              . We will confirm availability and timings directly on WhatsApp.
            </p>
            <dl className="mt-6 space-y-3 border-t border-slate-200 pt-6 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Timings</dt>
                <dd className="font-medium text-slate-800">{CLINIC_INFO.timings}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Prices</dt>
                <dd className="font-medium text-slate-800">{CLINIC_INFO.testPrices}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Segmented Service Type Control */}
              <fieldset>
                <legend className="text-sm font-semibold text-slate-900">Service</legend>
                <div className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1">
                  {(['Consultation', 'Blood Test'] as const).map((option) => {
                    const isActive = serviceType === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => {
                          setServiceType(option);
                          setSubmitted(false);
                        }}
                        className={`min-h-[44px] rounded-md px-3 py-2 text-sm font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81] ${
                          isActive
                            ? option === 'Blood Test'
                              ? 'bg-white text-[#B42318] shadow-sm'
                              : 'bg-white text-[#0F4C81] shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label htmlFor="booking-name" className="block text-sm font-semibold text-slate-900">
                  Full name
                </label>
                <input
                  id="booking-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSubmitted(false);
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder="Enter your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'booking-name-error' : undefined}
                  className="mt-1.5 block min-h-[46px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0F4C81] focus:outline-2 focus:outline-offset-0 focus:outline-[#0F4C81]/25"
                />
                {errors.name && (
                  <p id="booking-name-error" className="mt-1.5 text-xs font-medium text-[#B42318]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="booking-phone" className="block text-sm font-semibold text-slate-900">
                    Phone number
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setSubmitted(false);
                      if (errors.phone) {
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }
                    }}
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                    className="mt-1.5 block min-h-[46px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 tabular-nums transition-colors focus:border-[#0F4C81] focus:outline-2 focus:outline-offset-0 focus:outline-[#0F4C81]/25"
                  />
                  {errors.phone && (
                    <p id="booking-phone-error" className="mt-1.5 text-xs font-medium text-[#B42318]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="booking-date" className="block text-sm font-semibold text-slate-900">
                    Preferred date
                  </label>
                  <input
                    id="booking-date"
                    name="preferredDate"
                    type="date"
                    min={minDate}
                    value={preferredDate}
                    onChange={(e) => {
                      setPreferredDate(e.target.value);
                      setSubmitted(false);
                      if (errors.date) {
                        setErrors((prev) => ({ ...prev, date: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? 'booking-date-error' : undefined}
                    className="mt-1.5 block min-h-[46px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums transition-colors focus:border-[#0F4C81] focus:outline-2 focus:outline-offset-0 focus:outline-[#0F4C81]/25"
                  />
                  {errors.date && (
                    <p id="booking-date-error" className="mt-1.5 text-xs font-medium text-[#B42318]">
                      {errors.date}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  serviceType === 'Blood Test'
                    ? 'bg-[#B42318] hover:bg-[#912018] focus-visible:outline-[#B42318]'
                    : 'bg-[#0F4C81] hover:bg-[#0B3C66] focus-visible:outline-[#0F4C81]'
                }`}
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Book {serviceType} on WhatsApp</span>
              </button>
            </form>

            {submitted && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/60 p-4 sm:p-5"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C81]" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-900">
                      WhatsApp message ready
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      If WhatsApp did not open automatically, use the button below to send your request.
                    </p>
                    <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-3 font-sans text-xs leading-relaxed text-slate-700">
                      {message}
                    </pre>
                    <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#0F4C81] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B3C66]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Open WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copied ? 'Message copied' : 'Copy message'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
