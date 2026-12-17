import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { brandsData } from '../data/brandsData';
import { locationsData } from '../data/locationsData';
import { Reveal } from './Reveal';

export const ServiceDetailsAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(servicesData[0].id);

  const items = [
    ...servicesData.map((service) => ({
      id: service.id,
      label: service.category === 'ac' ? 'Air Conditioner' : 'Washing Machine',
      question: service.title,
      answer: service.fullDesc,
    })),
    {
      id: 'brands-supported',
      label: 'Brand Support',
      question: 'Brands We Service',
      answer: `${brandsData[0].title}: ${brandsData[0].brands.join(', ')}. ${brandsData[1].title}: ${brandsData[1].brands.join(', ')}. These are the brands listed for AC and washing machine service. Contact us to confirm support for your make and model.`,
    },
    {
      id: 'service-areas',
      label: 'Locations & Hours',
      question: 'Parappanangadi & Kondotty',
      answer: `${locationsData.map((loc) => `${loc.name} (${loc.district}): ${loc.coverage}`).join(' ')} Mon–Sat 8 AM–9 PM · Sun 9 AM–6 PM.`,
    },
  ];

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="border-y border-[#E4E4DE] bg-[#F9F9F6] py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#173B30]">
            Details &amp; Coverage
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.025em] text-[#181816] sm:text-4xl">
            Service Scope &amp; Supported Brands
          </h2>
        </Reveal>

        <div className="mt-8 border-t border-[#E4E4DE] sm:mt-10">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="border-b border-[#E4E4DE]">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`accordion-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-200 hover:text-[#173B30] active:scale-[0.995]"
                >
                  <div className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#62625C]">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block font-display text-base font-bold tracking-[-0.01em] text-[#181816] sm:text-lg">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    strokeWidth={1.5}
                    className={`h-5 w-5 shrink-0 text-[#62625C] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#181816]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={`accordion-panel-${item.id}`}
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm leading-[1.65] text-[#62625C]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
