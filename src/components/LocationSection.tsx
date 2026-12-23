import { Clock, MapPin, Navigation, Phone, UserCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicInfo';

export function LocationSection() {
  return (
    <section id="location" className="scroll-mt-16 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-tight text-slate-900">
            Location &amp; directions
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            Visit us in Taleigao for consultations and Acclin Pathlabs blood collection.
          </p>
        </div>

        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:col-span-7">
            <iframe
              title="Map showing Infinity Health Clinic & Acclin Pathlabs Blood Collection Centre in Taleigao, Goa"
              src={CLINIC_INFO.googleMapsEmbedUrl}
              className="h-[300px] w-full border-0 sm:h-[360px] lg:h-full lg:min-h-[360px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen={false}
            />
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C81]" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-semibold text-slate-500">Address</h3>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-slate-900 sm:text-base">
                    {CLINIC_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C81]" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-semibold text-slate-500">Timings</h3>
                  <p className="mt-1 text-sm font-medium text-slate-800">{CLINIC_INFO.timings}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C81]" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-semibold text-slate-500">Doctors</h3>
                  <p className="mt-1 text-sm font-medium text-slate-800">{CLINIC_INFO.doctorNames}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-6">
              <a
                href={CLINIC_INFO.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F4C81] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0B3C66] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81]"
              >
                <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:border-[#0F4C81]/40 hover:bg-slate-50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#0F4C81]" aria-hidden="true" />
                <span>Call for timings</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
