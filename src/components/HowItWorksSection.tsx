import { ArrowRight } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/clinicInfo';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-mt-16 border-b border-slate-200 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-tight text-slate-900">
            How a test works
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            Three simple steps from booking to collecting your report.
          </p>
        </div>

        <ol className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
          {HOW_IT_WORKS_STEPS.map((item, index) => (
            <li
              key={item.step}
              className="relative flex flex-col border-t-2 border-slate-200 pt-6 md:border-t md:pt-7"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-2xl font-bold tracking-tight text-[#0F4C81] tabular-nums">
                  {item.step}
                </span>
                {index < HOW_IT_WORKS_STEPS.length - 1 && (
                  <ArrowRight
                    className="hidden h-4 w-4 text-slate-300 md:block"
                    aria-hidden="true"
                  />
                )}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
