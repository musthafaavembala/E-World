import React from 'react';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Reveal } from './Reveal';

export const ContactSection: React.FC = () => (
  <section id="contact" className="border-t border-[#E4E4DE] bg-[#F9F9F6] py-14 sm:py-20">
    <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#173B30]">
            E WORLD
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold tracking-[-0.025em] text-[#181816] sm:text-3xl">
            Contact
          </h2>
          <div className="mt-3 flex flex-col gap-2 text-xs text-[#62625C] sm:flex-row sm:items-center sm:gap-6">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#173B30]" strokeWidth={1.5} aria-hidden="true" />
              Parappanangadi &amp; Kondotty, Kerala
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#173B30]" strokeWidth={1.5} aria-hidden="true" />
              Mon–Sat 8 AM–9 PM · Sun 9 AM–6 PM
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="tel:+918157001618"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#E4E4DE] bg-white px-6 text-sm font-semibold text-[#181816] transition-all duration-200 hover:border-[#181816]/35 hover:bg-[#F2F2EC] active:scale-[0.98]"
          >
            <Phone className="h-4 w-4 text-[#173B30]" strokeWidth={1.5} aria-hidden="true" />
            <span>+91 8157001618</span>
          </a>
          <a
            href="tel:+918157001108"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#E4E4DE] bg-white px-6 text-sm font-semibold text-[#181816] transition-all duration-200 hover:border-[#181816]/35 hover:bg-[#F2F2EC] active:scale-[0.98]"
          >
            <Phone className="h-4 w-4 text-[#173B30]" strokeWidth={1.5} aria-hidden="true" />
            <span>+91 8157001108</span>
          </a>
          <a
            href="https://wa.me/918157001618?text=Hello%20E%20WORLD%2C%20I%20would%20like%20to%20enquire%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#181816] px-6 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#173B30] active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </Reveal>
  </section>
);
