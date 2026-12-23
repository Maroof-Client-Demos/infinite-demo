import {
  CalendarCheck,
  ClipboardList,
  FileText,
  HeartPulse,
  Stethoscope,
  TestTube2,
} from 'lucide-react';
import { CLINIC_SERVICES, LAB_SERVICES, type ServiceItem } from '../data/clinicInfo';

function ServiceIcon({
  icon,
  variant,
}: {
  icon: ServiceItem['icon'];
  variant: 'clinic' | 'lab';
}) {
  const iconClass =
    variant === 'clinic' ? 'h-5 w-5 text-[#0F4C81]' : 'h-5 w-5 text-[#B42318]';

  switch (icon) {
    case 'stethoscope':
      return <Stethoscope className={iconClass} aria-hidden="true" />;
    case 'heart-pulse':
      return <HeartPulse className={iconClass} aria-hidden="true" />;
    case 'calendar-check':
      return <CalendarCheck className={iconClass} aria-hidden="true" />;
    case 'test-tube':
      return <TestTube2 className={iconClass} aria-hidden="true" />;
    case 'clipboard-list':
      return <ClipboardList className={iconClass} aria-hidden="true" />;
    case 'file-text':
      return <FileText className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-16 border-b border-slate-200 bg-[#F8FAFC] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-tight text-slate-900">
            Services under one roof
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            Services &amp; prices to be confirmed. Contact us on WhatsApp or by phone before your visit.
          </p>
        </div>

        <div className="mt-8 grid items-stretch gap-6 md:grid-cols-2 lg:gap-8">
          {/* Clinic Column (Clinical Blue) */}
          <div className="flex flex-col rounded-2xl border border-[#BFDBFE] bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <p className="text-xs font-semibold text-[#0F4C81]">Infinity Health Clinic</p>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                  Clinic
                </h3>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF]">
                <Stethoscope className="h-5 w-5 text-[#0F4C81]" aria-hidden="true" />
              </div>
            </div>

            <ul className="mt-6 flex flex-1 flex-col divide-y divide-slate-100">
              {CLINIC_SERVICES.map((service) => (
                <li key={service.id} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF]">
                    <ServiceIcon icon={service.icon} variant="clinic" />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-semibold text-slate-900">
                      {service.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
              Doctor names &amp; consultation timings: To be confirmed
            </p>
          </div>

          {/* Blood Collection Column (Soft Lab Red) */}
          <div className="flex flex-col rounded-2xl border border-[#FECDCA] bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <p className="text-xs font-semibold text-[#B42318]">Acclin Pathlabs</p>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                  Blood Collection
                </h3>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FEF3F2]">
                <TestTube2 className="h-5 w-5 text-[#B42318]" aria-hidden="true" />
              </div>
            </div>

            <ul className="mt-6 flex flex-1 flex-col divide-y divide-slate-100">
              {LAB_SERVICES.map((service) => (
                <li key={service.id} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FEF3F2]">
                    <ServiceIcon icon={service.icon} variant="lab" />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-semibold text-slate-900">
                      {service.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
              Test list &amp; prices: To be confirmed
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
