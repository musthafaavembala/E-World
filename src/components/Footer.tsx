import React from 'react';
import { MapPin, Phone, Wrench } from 'lucide-react';
import { Logo } from './Logo';
import { servicesData } from '../data/servicesData';

export const Footer: React.FC = () => (
  <footer className="border-t border-[#2A2A27] bg-[#181816] py-12 text-xs text-[#A3A39D] sm:py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo size="sm" variant="dark" />
          <p className="mt-4 leading-[1.65] text-[#A3A39D]">
            AC and washing machine service in Parappanangadi &amp; Kondotty.
          </p>
        </div>

        <div>
          <h2 className="mb-3 inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-white">
            <Wrench className="h-3.5 w-3.5 text-[#9ED1BE]" strokeWidth={1.5} aria-hidden="true" />
            Services
          </h2>
          <ul className="space-y-2 leading-relaxed">
            {servicesData.map((service) => (
              <li key={service.id}>
                <a
                  href="#services"
                  className="transition-colors duration-200 hover:text-white"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-white">
            <MapPin className="h-3.5 w-3.5 text-[#9ED1BE]" strokeWidth={1.5} aria-hidden="true" />
            Location
          </h2>
          <p className="leading-[1.65]">Parappanangadi &amp; Kondotty, Kerala</p>
          <p className="mt-2 text-[11px] text-[#84847E]">
            Mon–Sat 8 AM–9 PM · Sun 9 AM–6 PM
          </p>
        </div>

        <div className="flex flex-col items-start">
          <h2 className="mb-3 inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-white">
            <Phone className="h-3.5 w-3.5 text-[#9ED1BE]" strokeWidth={1.5} aria-hidden="true" />
            Contact
          </h2>
          <div className="flex flex-col items-start gap-2.5">
            <a
              href="tel:+918157001618"
              className="rounded font-medium text-[#F2F2EC] transition-colors hover:text-[#9ED1BE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ED1BE]"
            >
              +91 8157001618
            </a>
            <a
              href="tel:+918157001108"
              className="rounded font-medium text-[#F2F2EC] transition-colors hover:text-[#9ED1BE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ED1BE]"
            >
              +91 8157001108
            </a>
            <a
              href="https://www.instagram.com/e_world_cooling__ac_service?vrfl=MW80MWZvZXVkc3VhdA=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit E WORLD on Instagram"
              className="inline-flex items-center gap-1.5 rounded-lg font-medium text-[#F2F2EC] transition-colors hover:text-[#9ED1BE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ED1BE]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-[#9ED1BE]"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
              </svg>
              Instagram
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#2A2A27] pt-6 sm:flex-row">
        <span>&copy; 2026 E WORLD</span>
        <a
          href="https://byqodx.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ED1BE]"
        >
          @ByqodX
        </a>
      </div>
    </div>
  </footer>
);
