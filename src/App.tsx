import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { CommitmentSection } from './components/CommitmentSection';
import { ServiceDetailsAccordion } from './components/ServiceDetailsAccordion';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ServiceItem } from './data/servicesData';

export const App: React.FC = () => {
  const [prefilledService, setPrefilledService] = useState<ServiceItem | null>(null);

  const scrollToBooking = () => {
    const el = document.getElementById('book');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectService = (service: ServiceItem) => {
    setPrefilledService(service);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen bg-white text-[#181816] flex flex-col w-full overflow-x-clip">
      {/* Announcement Bar + Sticky Minimal Navigation */}
      <Navbar onOpenBooking={scrollToBooking} />

      {/* Main Content Sections */}
      <main className="flex-grow w-full overflow-x-clip">
        <Hero onOpenBooking={scrollToBooking} />
        <ServicesSection onSelectService={handleSelectService} />
        <WhyChooseSection />
        <CommitmentSection />
        <ServiceDetailsAccordion />
        <BookingSection prefilledService={prefilledService} />
        <ContactSection />
      </main>

      {/* Clean Contrast Footer */}
      <Footer />
    </div>
  );
};

export default App;
