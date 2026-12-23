import { Building2, MapPin, MessageCircle } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/clinicInfo';

function BenefitIcon({ icon }: { icon: (typeof WHY_CHOOSE_US)[number]['icon'] }) {
  switch (icon) {
    case 'building':
      return <Building2 className="h-5 w-5 text-[#0F4C81]" aria-hidden="true" />;
    case 'message':
      return <MessageCircle className="h-5 w-5 text-[#0F4C81]" aria-hidden="true" />;
    case 'map-pin':
      return <MapPin className="h-5 w-5 text-[#0F4C81]" aria-hidden="true" />;
  }
}

export function WhyChooseUsSection() {
  return (
    <section className="border-b border-slate-200 bg-[#F8FAFC] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-tight text-slate-900">
              Why choose us
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-600">
              Practical healthcare and blood test access designed for Taleigao residents.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border-t border-slate-200 lg:col-span-8 lg:border-t-0">
            {WHY_CHOOSE_US.map((benefit) => (
              <div
                key={benefit.title}
                className="flex items-start gap-4 py-6 first:lg:pt-0 last:pb-0"
              >
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF]">
                  <BenefitIcon icon={benefit.icon} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
