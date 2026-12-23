export const CLINIC_INFO = {
  shortName: 'Infinity Health Clinic',
  fullName: 'Infinity Health Clinic & Acclin Pathlabs Blood Collection Centre',
  tagline: 'Consultations and blood tests under one roof',
  trustLine: '5.0★ on Google · Taleigao',
  rating: '5.0',
  reviewCount: 14,
  address: 'Kolwalkar Plaza, Block A, Cardoz Waddo, Taleigao, Goa 403002',
  locality: 'Taleigao, Goa',
  phoneDisplay: '+91 82628 52303',
  phoneHref: 'tel:+918262852303',
  whatsappNumber: '918262852303',
  googleMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Infinity+Health+Clinic+Taleigao',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Kolwalkar+Plaza,+Cardoz+Waddo,+Taleigao,+Goa+403002&t=&z=16&ie=UTF8&iwloc=&output=embed',
  emergencyPhone: '108',
  doctorNames: 'To be confirmed',
  timings: 'To be confirmed',
  testPrices: 'To be confirmed',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_TEST_WHATSAPP_URL = buildWhatsAppUrl(
  `Hello ${CLINIC_INFO.shortName}, I would like to book a blood test. Please share the available timings and details.`
);

export const DEFAULT_CONSULT_WHATSAPP_URL = buildWhatsAppUrl(
  `Hello ${CLINIC_INFO.shortName}, I would like to book an appointment or enquire about services and timings.`
);

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
] as const;

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'stethoscope' | 'heart-pulse' | 'calendar-check' | 'test-tube' | 'clipboard-list' | 'file-text';
}

export const CLINIC_SERVICES: readonly ServiceItem[] = [
  {
    id: 'general-consultation',
    title: 'General Consultation',
    description: 'In-person consultation for everyday health concerns and medical advice.',
    icon: 'stethoscope',
  },
  {
    id: 'health-checkups',
    title: 'Health Check-ups',
    description: 'Routine clinical check-ups to review your overall health status.',
    icon: 'heart-pulse',
  },
  {
    id: 'follow-ups',
    title: 'Follow-ups',
    description: 'Scheduled follow-up visits to review reports and ongoing care.',
    icon: 'calendar-check',
  },
];

export const LAB_SERVICES: readonly ServiceItem[] = [
  {
    id: 'routine-blood-tests',
    title: 'Routine Blood Tests',
    description: 'Sample collection for standard diagnostic and doctor-prescribed blood tests.',
    icon: 'test-tube',
  },
  {
    id: 'health-packages',
    title: 'Health Packages',
    description: 'Combined test panels available through Acclin Pathlabs. Details to be confirmed.',
    icon: 'clipboard-list',
  },
  {
    id: 'report-collection',
    title: 'Report Collection',
    description: 'Convenient report pickup at the Taleigao centre once results are ready.',
    icon: 'file-text',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Book on WhatsApp',
    description:
      'Send your name, service type, and preferred date on WhatsApp to +91 82628 52303 to confirm availability.',
  },
  {
    step: '02',
    title: 'Visit for sample collection',
    description:
      'Head to Kolwalkar Plaza, Block A, Cardoz Waddo, Taleigao at your confirmed time.',
  },
  {
    step: '03',
    title: 'Get your report',
    description:
      'Receive and review your test report directly at the centre once it is prepared.',
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: 'One place for consult + tests',
    description:
      'See a doctor and arrange Acclin Pathlabs blood sample collection under the same roof without travelling between centres.',
    icon: 'building',
  },
  {
    title: 'Easy WhatsApp booking',
    description:
      'Message +91 82628 52303 directly to request a consultation or blood test slot and confirm timings before visiting.',
    icon: 'message',
  },
  {
    title: 'Convenient Taleigao location',
    description:
      'Located at Kolwalkar Plaza, Block A, Cardoz Waddo, Taleigao, Goa 403002 for easy neighbourhood access.',
    icon: 'map-pin',
  },
] as const;
