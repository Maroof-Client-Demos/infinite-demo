import { ExternalLink, Star } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicInfo';

export function ReviewsSection() {
  return (
    <section id="reviews" className="scroll-mt-16 border-b border-slate-200 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-10 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="h-5 w-5 fill-amber-500 text-amber-500"
                  aria-hidden="true"
                />
              ))}
            </div>
            <h2 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-bold tracking-tight text-slate-900 tabular-nums">
              {CLINIC_INFO.rating}★ on Google
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 tabular-nums sm:text-base">
              Based on {CLINIC_INFO.reviewCount} Google reviews for {CLINIC_INFO.shortName}, Taleigao.
            </p>
          </div>

          <a
            href={CLINIC_INFO.googleMapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:border-[#0F4C81]/40 hover:bg-slate-50 whitespace-nowrap shrink-0 md:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81]"
          >
            <span>View Google Reviews</span>
            <ExternalLink className="h-4 w-4 text-slate-500" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
