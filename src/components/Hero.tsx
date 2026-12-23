import { MessageCircle, Phone, Star } from 'lucide-react';
import { CLINIC_INFO, DEFAULT_TEST_WHATSAPP_URL } from '../data/clinicInfo';

function ClinicalEmblemPanel() {
  return (
    <div
      className="relative flex h-full min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8"
      aria-hidden="true"
    >
      {/* Subtle architectural grid background */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full text-slate-200/70"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="clinical-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#clinical-grid)" />
      </svg>

      {/* Center geometric dual-service symbol (Clinic Blue + Lab Soft Red) */}
      <div className="relative z-10 flex flex-1 items-center justify-center py-6">
        <svg
          viewBox="0 0 320 220"
          className="h-auto w-full max-w-[300px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Connecting baseline arc */}
          <path
            d="M 88 110 C 88 64, 232 64, 232 110"
            stroke="#CBD5E1"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M 88 110 C 88 156, 232 156, 232 110"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />

          {/* Clinic node (Clinical Blue) */}
          <rect x="28" y="54" width="112" height="112" rx="20" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.5" />
          <rect x="74" y="84" width="20" height="52" rx="4" fill="#0F4C81" />
          <rect x="58" y="100" width="52" height="20" rx="4" fill="#0F4C81" />

          {/* Lab node (Soft Lab Red) */}
          <rect x="180" y="54" width="112" height="112" rx="20" fill="#FFFFFF" stroke="#FECDCA" strokeWidth="1.5" />
          <path
            d="M 225 82 H 247 V 89 H 244 V 126 C 244 130.418 240.418 134 236 134 C 231.582 134 228 130.418 228 126 V 89 H 225 V 82 Z"
            fill="#FEF3F2"
            stroke="#B42318"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M 229.5 110 H 242.5 V 125.5 C 242.5 129.09 239.59 132 236 132 C 232.41 132 229.5 129.09 229.5 125.5 V 110 Z"
            fill="#B42318"
          />
          <circle cx="234" cy="119" r="1.7" fill="#FFFFFF" />
          <circle cx="238" cy="124" r="1.3" fill="#FFFFFF" />

          {/* Center intersection mark */}
          <circle cx="160" cy="110" r="15" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <path
            d="M 153.5 110 H 166.5 M 160 103.5 V 116.5"
            stroke="#0F172A"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Grounded label strip inside graphic */}
      <div className="relative z-10 grid grid-cols-2 gap-4 border-t border-slate-200 pt-4 text-xs">
        <div>
          <p className="font-semibold text-[#0F4C81]">Health Clinic</p>
          <p className="mt-0.5 text-slate-600">Consultations &amp; follow-ups</p>
        </div>
        <div className="border-l border-slate-200 pl-4">
          <p className="font-semibold text-[#B42318]">Acclin Pathlabs</p>
          <p className="mt-0.5 text-slate-600">Blood sample collection</p>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12 lg:pb-16 lg:pt-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-slate-600">
              <span className="inline-flex items-center gap-1 font-semibold text-slate-900 tabular-nums">
                <Star className="h-4 w-4 fill-amber-500 text-amber-500" aria-hidden="true" />
                <span>{CLINIC_INFO.rating}★ on Google</span>
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Taleigao</span>
            </p>

            <h1 className="mt-4 font-display text-[clamp(1.9rem,4vw,3.1rem)] font-bold leading-[1.12] tracking-tight text-slate-900">
              {CLINIC_INFO.fullName}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {CLINIC_INFO.tagline}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={DEFAULT_TEST_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0F4C81] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0B3C66] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Book a Test on WhatsApp</span>
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:border-[#0F4C81]/40 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#0F4C81]" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ClinicalEmblemPanel />
          </div>
        </div>

        {/* Full-width factual summary row below hero split */}
        <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-7 sm:grid-cols-3 lg:mt-12">
          <div>
            <dt className="text-xs font-medium text-slate-500">Location</dt>
            <dd className="mt-1 text-sm font-medium text-slate-900">{CLINIC_INFO.address}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Phone / WhatsApp</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
              <a href={CLINIC_INFO.phoneHref} className="transition-colors hover:text-[#0F4C81]">
                {CLINIC_INFO.phoneDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Doctors, Timings &amp; Prices</dt>
            <dd className="mt-1 text-sm font-medium text-slate-700">To be confirmed</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
