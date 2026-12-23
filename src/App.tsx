import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LocationSection } from './components/LocationSection';
import { MobileActionBar } from './components/MobileActionBar';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0F4C81] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <ServicesSection />
        <HowItWorksSection />
        <WhyChooseUsSection />
        <ReviewsSection />
        <BookingSection />
        <LocationSection />
      </main>

      <Footer />
      <MobileActionBar />
    </div>
  );
}
