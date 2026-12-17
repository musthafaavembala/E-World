import React from 'react';
import { Home, Wind, Wrench, MapPin, Phone, MessageSquare } from 'lucide-react';
import { Reveal } from './Reveal';

export const WhyChooseSection: React.FC = () => {
  const highlights = [
    {
      number: '01',
      icon: Home,
      title: 'Convenient Doorstep Visits',
      description: 'Request AC or washing machine service at your home in Parappanangadi or Kondotty.',
    },
    {
      number: '02',
      icon: Wind,
      title: 'AC & Washing Machine Care',
      description: 'Choose from the listed AC cleaning, inspection, and maintenance services or washing machine repairs.',
    },
    {
      number: '03',
      icon: Wrench,
      title: 'Service Options Explained',
      description: 'Describe the issue and ask about diagnosis, repair options, and any parts needed before confirming service.',
    },
    {
      number: '04',
      icon: MapPin,
      title: 'Local Service Areas',
      description: 'Doorstep service is listed for Parappanangadi and Kondotty. Contact the team to check nearby areas.',
    },
    {
      number: '05',
      icon: Phone,
      title: 'Call to Confirm Availability',
      description: 'Speak with the team about visit timing and service costs for your appliance and location.',
    },
    {
      number: '06',
      icon: MessageSquare,
      title: 'Direct WhatsApp Booking',
      description: 'No complicated registration or confusing apps. Chat directly with our local team for quick confirmations and updates.',
    },
  ];

  return (
    <section id="why-us" className="border-y border-[#E4E4DE] bg-[#F9F9F6] py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Left Header */}
          <Reveal className="lg:col-span-4">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#173B30]">
              E WORLD
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.025em] text-[#181816] sm:text-4xl">
              Why Us
            </h2>
          </Reveal>

          {/* Clean Numbered Rows Separated by Hairline Rules (No Card Soup) */}
          <div className="border-t border-[#E4E4DE] lg:col-span-8">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.number} delayMs={idx * 45}>
                  <div className="grid grid-cols-1 gap-3 border-b border-[#E4E4DE] py-6 sm:grid-cols-12 sm:items-start sm:gap-6 sm:py-7">
                    <div className="flex items-center gap-3 sm:col-span-2">
                      <span className="font-display text-xs font-bold tracking-wider text-[#173B30]">
                        {item.number}
                      </span>
                      <Icon
                        className="h-4 w-4 text-[#62625C]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display text-base font-bold tracking-[-0.015em] text-[#181816] sm:col-span-4 sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-[1.65] text-[#62625C] sm:col-span-6">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
