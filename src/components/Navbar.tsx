import React, { useState, useEffect, useRef } from 'react';
import { Logo } from './Logo';
import { MessageCircle, Menu, X, Calendar, Home, Wind, BadgeCheck, Phone } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileMenuMounted, setMobileMenuMounted] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const mobileMenuToggleRef = useRef<HTMLButtonElement>(null);
  const mobileNavigationRef = useRef<HTMLDivElement>(null);
  const mobileMenuCloseRef = useRef<HTMLButtonElement>(null);
  const restoreFocusAfterCloseRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'services', 'why-us', 'book', 'contact'];
    const updateActiveSection = () => {
      const currentSection = sectionIds.reduce((active, id) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= 140 ? id : active;
      }, 'home');
      setActiveSection(currentSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('hashchange', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('hashchange', updateActiveSection);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    mobileMenuCloseRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMobileMenu(true);
        return;
      }

      if (event.key !== 'Tab') return;
      const focusableElements = mobileNavigationRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const focusIsOutsideMenu = !mobileNavigationRef.current?.contains(document.activeElement);

      if (event.shiftKey && (document.activeElement === firstElement || focusIsOutsideMenu)) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && (document.activeElement === lastElement || focusIsOutsideMenu)) {
        event.preventDefault();
        firstElement.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const openMobileMenu = () => {
    setMobileMenuMounted(true);
    setMobileMenuOpen(true);
  };

  const closeMobileMenu = (restoreFocus = false) => {
    setMobileMenuOpen(false);
    if (restoreFocus) mobileMenuToggleRef.current?.focus();
  };

  const navLinks = [
    { name: 'Home', href: '#home', section: 'home' },
    { name: 'Services', href: '#services', section: 'services' },
    { name: 'Why Us', href: '#why-us', section: 'why-us' },
    { name: 'Contact', href: '#contact', section: 'contact' },
  ];

  const mobileNavLinks = [
    { name: 'Home', href: '#home', section: 'home', Icon: Home },
    { name: 'Services', href: '#services', section: 'services', Icon: Wind },
    { name: 'Why Us', href: '#why-us', section: 'why-us', Icon: BadgeCheck },
    { name: 'Booking', href: '#book', section: 'book', Icon: Calendar },
    { name: 'Contact', href: '#contact', section: 'contact', Icon: Phone },
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Slim Top Announcement Bar */}
      <div className="bg-[#181816] px-3 py-2 text-center text-[11px] font-medium tracking-wide text-[#F9F9F6] sm:text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span>Parappanangadi &amp; Kondotty, Kerala</span>
          <span className="text-[#62625C]" aria-hidden="true">•</span>
          <span className="hidden sm:inline">Mon–Sat 8 AM–9 PM · Sun 9 AM–6 PM</span>
          <span className="hidden sm:inline text-[#62625C]" aria-hidden="true">•</span>
          <a
            href="tel:+918157001618"
            className="underline decoration-white/30 underline-offset-2 transition-colors hover:text-white"
          >
            +91 8157001618
          </a>
        </div>
      </div>

      {/* Main Minimal Sticky Bar */}
      <div
        className={`w-full border-b transition-all duration-200 ${
          isScrolled
            ? 'border-[#E4E4DE] bg-[#F9F9F6]/92 backdrop-blur-[10px]'
            : 'border-[#E4E4DE]/70 bg-[#FFFFFF]'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-3">
            {/* Brand Logo */}
            <a
              href="#home"
              className="shrink min-w-0 rounded-lg transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173B30]"
              aria-label="E WORLD Home"
            >
              <Logo size="md" variant="light" />
            </a>

            {/* Centered Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              {navLinks.map((link) => {
                const isActive = activeSection === link.section;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    data-active={isActive ? 'true' : 'false'}
                    className={`nav-link-underline text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'font-semibold text-[#181816]'
                        : 'text-[#62625C] hover:text-[#181816]'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            {/* Desktop Action CTAs */}
            <div className="hidden lg:flex items-center gap-2.5 shrink-0">
              <a
                href="https://wa.me/918157001618?text=Hello%20E%20WORLD%2C%20I%20would%20like%20to%20enquire%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4DE] bg-white px-4 py-2 text-xs font-semibold text-[#181816] transition-all duration-200 hover:border-[#181816]/35 hover:bg-[#F9F9F6] active:scale-[0.98]"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#173B30]" strokeWidth={1.5} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#181816] px-5 py-2 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#173B30] active:scale-[0.98]"
              >
                <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>Booking</span>
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 lg:hidden shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="rounded-full bg-[#181816] px-3.5 py-2 text-[11px] font-semibold text-white transition-all duration-200 hover:bg-[#173B30] active:scale-[0.98] whitespace-nowrap"
              >
                Booking
              </button>
              <button
                type="button"
                ref={mobileMenuToggleRef}
                onClick={() => (mobileMenuOpen ? closeMobileMenu() : openMobileMenu())}
                className="rounded-md border border-[#E4E4DE] bg-[#F9F9F6] p-2 text-[#181816] transition-colors hover:bg-[#F2F2EC] active:scale-[0.98]"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" strokeWidth={1.5} />
                ) : (
                  <Menu className="h-5 w-5" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Backdrop */}
        {mobileMenuMounted && (
          <button
            type="button"
            aria-label="Close mobile navigation"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => closeMobileMenu(true)}
            className={`fixed inset-x-0 top-[6.25rem] bottom-0 z-0 bg-black/20 transition-opacity duration-200 lg:hidden ${
              mobileMenuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          />
        )}

        {/* Mobile Drawer */}
        {mobileMenuMounted && (
          <div
            id="mobile-navigation"
            ref={mobileNavigationRef}
            aria-label="Mobile navigation"
            aria-hidden={!mobileMenuOpen}
            onAnimationEnd={(event) => {
              if (!mobileMenuOpen && event.animationName === 'mobile-menu-out') {
                setMobileMenuMounted(false);
                if (restoreFocusAfterCloseRef.current) {
                  restoreFocusAfterCloseRef.current = false;
                  mobileMenuToggleRef.current?.focus({ preventScroll: true });
                }
              }
            }}
            className={`lg:hidden absolute inset-x-0 top-full z-10 max-h-[calc(100vh-6rem)] overflow-y-auto border-b border-[#E4E4DE] bg-[#FFFFFF] px-4 py-4 shadow-card sm:px-6 ${
              mobileMenuOpen ? 'mobile-menu-enter' : 'mobile-menu-exit'
            }`}
          >
            <div className="mb-2 flex items-center justify-between border-b border-[#E4E4DE] pb-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#62625C]">
                Menu
              </span>
              <button
                ref={mobileMenuCloseRef}
                type="button"
                onClick={() => closeMobileMenu(true)}
                tabIndex={mobileMenuOpen ? 0 : -1}
                aria-label="Close menu"
                className="rounded-md border border-[#E4E4DE] bg-[#F9F9F6] p-1.5 text-[#181816] transition hover:bg-[#F2F2EC]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
            <nav className="flex flex-col divide-y divide-[#E4E4DE]">
              {mobileNavLinks.map(({ name, href, section, Icon }) => {
                const isActive = activeSection === section;
                return (
                  <a
                    key={name}
                    href={href}
                    tabIndex={mobileMenuOpen ? 0 : -1}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => {
                      setActiveSection(section);
                      restoreFocusAfterCloseRef.current = true;
                      closeMobileMenu();
                    }}
                    className={`flex min-h-11 items-center gap-3 px-1.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'font-semibold text-[#173B30]'
                        : 'text-[#181816] hover:text-[#173B30]'
                    }`}
                  >
                    <Icon
                      strokeWidth={1.5}
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? 'text-[#173B30]' : 'text-[#62625C]'
                      }`}
                      aria-hidden="true"
                    />
                    {name}
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#E4E4DE] pt-3">
              <a
                href="tel:+918157001618"
                tabIndex={mobileMenuOpen ? 0 : -1}
                className="flex items-center justify-center gap-1.5 rounded-full border border-[#E4E4DE] bg-[#F9F9F6] py-2.5 text-xs font-semibold text-[#181816]"
              >
                <Phone className="h-3.5 w-3.5 text-[#173B30]" strokeWidth={1.5} aria-hidden="true" />
                <span>+91 8157001618</span>
              </a>
              <a
                href="https://wa.me/918157001618?text=Hello%20E%20WORLD%2C%20I%20would%20like%20to%20enquire%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={mobileMenuOpen ? 0 : -1}
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#173B30] py-2.5 text-xs font-semibold text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
