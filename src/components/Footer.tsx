import { PhoneCall } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS } from '../data/clinicInfo';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 pb-24 pt-12 text-slate-200 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
              {CLINIC_INFO.fullName}
            </p>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-slate-300">
              {CLINIC_INFO.address}
            </p>
            <p className="mt-2 text-sm text-slate-300 tabular-nums">
              Phone / WhatsApp:{' '}
              <a
                href={CLINIC_INFO.phoneHref}
                className="font-medium text-white underline-offset-4 hover:underline"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-slate-400">Navigation</p>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#book"
                  className="text-slate-300 transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-slate-400">Emergency</p>
            <a
              href={`tel:${CLINIC_INFO.emergencyPhone}`}
              className="mt-3 inline-flex items-center gap-2 rounded-lg border border-red-400/40 bg-red-950/60 px-3.5 py-2.5 text-sm font-semibold text-red-100 transition-colors hover:bg-red-900/70"
            >
              <PhoneCall className="h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
              <span>For medical emergencies, call {CLINIC_INFO.emergencyPhone}.</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.fullName}
          </p>
          <p>Doctor names, timings &amp; test prices to be confirmed.</p>
        </div>
      </div>
    </footer>
  );
}
