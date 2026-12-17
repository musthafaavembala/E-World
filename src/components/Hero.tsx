import React from 'react';
import { Calendar, MessageCircle, MapPin, Clock, Phone, Wrench } from 'lucide-react';
import { Reveal } from './Reveal';

const homeImage = new URL('../images-ewold/first image for e-world website.jpeg', import.meta.url).href;

interface HeroProps {
  onOpenBooking?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const handleBookingClick = () => {
    if (onOpenBooking) {
      onOpenBooking();
    } else {
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="bg-[#FFFFFF]">
      {/* Split Hero */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Left Column */}
          <div className="lg:col-span-6">
            <div className="hero-enter hero-delay-1 inline-flex items-center gap-2 rounded-full border border-[#D4E2DA] bg-[#EDF3F0] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#173B30]">
              <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>Parappanangadi &amp; Kondotty</span>
            </div>

            <h1 className="hero-enter hero-delay-2 mt-5 font-display text-3xl font-extrabold tracking-[-0.025em] leading-[1.08] text-[#181816] sm:text-5xl lg:text-[54px]">
              AC &amp; Washing Machine Service
            </h1>

            <p className="hero-enter hero-delay-3 mt-5 max-w-xl text-base leading-[1.65] text-[#62625C] sm:text-lg">
              Home service for AC cleaning, maintenance, and washing machine repair.
            </p>

            {/* Two Side-by-Side CTAs */}
            <div className="hero-enter hero-delay-4 mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleBookingClick}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#181816] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#173B30] active:scale-[0.98]"
              >
                <Calendar className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Booking</span>
              </button>

              <a
                href="https://wa.me/918157001618?text=Hello%20E%20WORLD%2C%20I%20would%20like%20to%20enquire%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E4E4DE] bg-white px-6 py-3.5 text-sm font-semibold text-[#181816] transition-all duration-200 hover:border-[#181816]/35 hover:bg-[#F9F9F6] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4 text-[#173B30]" strokeWidth={1.5} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="hero-enter hero-delay-4 mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#62625C]">
              <a
                href="tel:+918157001618"
                className="inline-flex items-center gap-1.5 font-medium text-[#181816] transition-colors hover:text-[#173B30]"
              >
                <Phone className="h-3.5 w-3.5 text-[#173B30]" strokeWidth={1.5} aria-hidden="true" />
                <span>+91 8157001618</span>
              </a>
              <span className="text-[#E4E4DE]" aria-hidden="true">|</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#173B30]" strokeWidth={1.5} aria-hidden="true" />
                <span>Mon–Sat 8 AM–9 PM · Sun 9 AM–6 PM</span>
              </span>
            </div>
          </div>

          {/* Right Column: Clean Rounded Visual */}
          <div className="hero-enter hero-delay-5 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E4E4DE] bg-[#F9F9F6] p-2 sm:p-2.5">
              <div className="overflow-hidden rounded-xl bg-white">
                <img
                  src={homeImage}
                  alt="E WORLD Cooling & Appliances service"
                  width="1200"
                  height="800"
                  loading="eager"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-3 px-2 pb-1 text-xs">
                <span className="font-semibold text-[#181816]">
                  E WORLD · Cooling &amp; Appliances
                </span>
                <span className="rounded-full border border-[#E4E4DE] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#173B30]">
                  Parappanangadi &amp; Kondotty
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Trust / Metrics Strip Separated by Hairline Rules */}
      <div className="border-y border-[#E4E4DE] bg-[#F9F9F6]">
        <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-[#E4E4DE] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <div className="flex items-center gap-3.5 py-5 sm:px-4 lg:first:pl-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4E2DA] bg-[#EDF3F0] text-[#173B30]">
                <MapPin className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#181816]">Parappanangadi &amp; Kondotty</div>
                <div className="text-xs text-[#62625C]">Malappuram District, Kerala</div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-5 sm:px-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4E2DA] bg-[#EDF3F0] text-[#173B30]">
                <Wrench className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#181816]">AC &amp; Washing Machine</div>
                <div className="text-xs text-[#62625C]">5 Listed Home Services</div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-5 sm:px-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4E2DA] bg-[#EDF3F0] text-[#173B30]">
                <Clock className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#181816]">Mon–Sat 8 AM–9 PM</div>
                <div className="text-xs text-[#62625C]">Sun 9 AM–6 PM</div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-5 sm:px-4 lg:last:pr-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4E2DA] bg-[#EDF3F0] text-[#173B30]">
                <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#181816]">+91 8157001618</div>
                <div className="text-xs text-[#62625C]">Call &amp; WhatsApp Booking</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
