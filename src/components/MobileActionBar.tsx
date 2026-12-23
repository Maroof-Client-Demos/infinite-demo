import { MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, DEFAULT_TEST_WHATSAPP_URL } from '../data/clinicInfo';

export function MobileActionBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-2 backdrop-blur-md md:hidden"
      aria-label="Quick contact actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={CLINIC_INFO.phoneHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 active:scale-[0.98] transition-transform whitespace-nowrap"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#0F4C81]" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={DEFAULT_TEST_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0F4C81] px-3 py-2 text-sm font-semibold text-white active:scale-[0.98] transition-transform whitespace-nowrap"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
