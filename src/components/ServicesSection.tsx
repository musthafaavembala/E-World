import React, { useEffect, useRef, useState } from 'react';
import { servicesData, ServiceItem } from '../data/servicesData';
import { Check, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

interface FlipState {
  direction: 'next' | 'prev';
  targetIndex: number;
  leafService: ServiceItem;
}

interface ServiceCardProps {
  service: ServiceItem;
  onSelect: (service: ServiceItem) => void;
  isNotebook?: boolean;
  pageLabel?: string;
  isPeeking?: boolean;
}

const ServiceCardContent: React.FC<ServiceCardProps> = ({
  service,
  onSelect,
  isNotebook = false,
  pageLabel,
  isPeeking = false,
}) => (
  <article
    className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E4E4DE] bg-[#FFFFFF] transition-colors duration-200 ${
      isNotebook
        ? 'shadow-card'
        : 'hover:border-[#C5C5BE] hover:shadow-card'
    }`}
  >
    {/* Subtle Notebook Spine Crease Gradient */}
    {isNotebook && (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-[#181816]/[0.06] via-[#181816]/[0.02] to-transparent"
      />
    )}

    <div>
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F9F9F6]">
        <img
          src={service.image}
          alt={service.title}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <span className="absolute top-3 left-3 z-10 rounded-full border border-[#E4E4DE] bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#181816]">
          {service.category === 'ac' ? 'Air Conditioner' : 'Washing Machine'}
        </span>
        {isNotebook && pageLabel && (
          <span className="absolute top-3 right-3 z-10 rounded-full bg-[#181816]/85 px-2.5 py-1 font-display text-[11px] font-bold tracking-wider text-white">
            {pageLabel}
          </span>
        )}
      </div>

      <div className={`p-5 sm:p-6 ${isNotebook ? 'pl-6' : ''}`}>
        <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#181816] sm:text-xl">
          {service.title}
        </h3>
        <p className="mt-2 text-sm leading-[1.65] text-[#62625C]">
          {service.shortDesc}
        </p>

        <ul className="mt-4 space-y-2 border-t border-[#E4E4DE] pt-4">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-xs text-[#181816]">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#EDF3F0] text-[#173B30]">
                <Check className="h-2.5 w-2.5" strokeWidth={2} aria-hidden="true" />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className={`relative px-5 pb-6 sm:px-6 sm:pb-6 ${isNotebook ? 'pl-6 pr-8' : ''}`}>
      <button
        type="button"
        onClick={() => onSelect(service)}
        aria-label={`Book ${service.title}`}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#181816] px-5 py-3 text-xs font-semibold tracking-wide text-white transition-all duration-200 hover:bg-[#173B30] active:scale-[0.98]"
      >
        <span>Book Service</span>
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </button>

      {/* Physical Folded Paper Dog-Ear Corner Cue */}
      {isNotebook && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute right-0 bottom-0 h-7 w-7 overflow-hidden ${
            isPeeking ? 'notebook-corner-peek' : ''
          }`}
        >
          {/* Under-sheet reveal triangle */}
          <div
            className="absolute inset-0 bg-[#E8E8E2]"
            style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
          />
          {/* Folded-back dog-ear flap with subtle crease shadow */}
          <div
            className="absolute inset-0 bg-gradient-to-tl from-[#F9F9F6] via-[#FFFFFF] to-[#EAEAE4] shadow-[-2px_-2px_4px_rgba(24,24,22,0.08)]"
            style={{ clipPath: 'polygon(100% 0, 0 100%, 0 0)' }}
          />
        </div>
      )}
    </div>
  </article>
);

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [filter, setFilter] = useState<'all' | 'ac' | 'washing-machine'>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const [dragTiltDeg, setDragTiltDeg] = useState(0);
  const [isPeeking, setIsPeeking] = useState(false);

  const notebookDeckRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isHorizontalSwipe = useRef(false);
  const flipTimerRef = useRef<number | null>(null);
  const peekTimerRef = useRef<number | null>(null);

  const filteredServices =
    filter === 'all'
      ? servicesData
      : servicesData.filter((service) => service.category === filter);

  const totalPages = filteredServices.length;
  const safeIndex = activeIndex < totalPages ? activeIndex : 0;

  // Preload all 5 service images on mount so page flips & tab switches never flash blank
  useEffect(() => {
    servicesData.forEach((srv) => {
      const img = new Image();
      img.src = srv.image;
    });
  }, []);

  // One-time subtle auto-peek hint when mobile notebook scrolls into view
  useEffect(() => {
    const deckNode = notebookDeckRef.current;
    if (!deckNode || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    try {
      if (window.sessionStorage.getItem('eworld_notebook_peeked') === '1') return;
    } catch {
      // Ignore storage access errors in private contexts
    }

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            observer.disconnect();
            try {
              window.sessionStorage.setItem('eworld_notebook_peeked', '1');
            } catch {
              // Ignore storage access errors
            }
            setIsPeeking(true);
            peekTimerRef.current = window.setTimeout(() => {
              setIsPeeking(false);
            }, 820);
          }
        });
      },
      { threshold: 0.35 },
    );

    observer.observe(deckNode);
    return () => {
      observer.disconnect();
      if (peekTimerRef.current) window.clearTimeout(peekTimerRef.current);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  const handleFilterChange = (nextFilter: typeof filter) => {
    if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    setFlipState(null);
    setIsPeeking(false);
    setDragTiltDeg(0);
    setActiveIndex(0);
    setFilter(nextFilter);
  };

  const commitFlip = (targetIndex: number) => {
    if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    setActiveIndex(targetIndex);
    setFlipState(null);
  };

  const triggerPageTurn = (direction: 'next' | 'prev', explicitTarget?: number) => {
    if (totalPages <= 1 || flipState) return;
    setIsPeeking(false);

    const targetIndex =
      explicitTarget !== undefined
        ? explicitTarget
        : direction === 'next'
          ? (safeIndex + 1) % totalPages
          : (safeIndex - 1 + totalPages) % totalPages;

    if (targetIndex === safeIndex) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setActiveIndex(targetIndex);
      return;
    }

    const leafService =
      direction === 'next' ? filteredServices[safeIndex] : filteredServices[targetIndex];

    setFlipState({
      direction,
      targetIndex,
      leafService,
    });

    flipTimerRef.current = window.setTimeout(() => {
      commitFlip(targetIndex);
    }, 490);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (flipState) return;
    setIsPeeking(false);
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isHorizontalSwipe.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null || flipState) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;

    if (!isHorizontalSwipe.current && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      isHorizontalSwipe.current = true;
    }

    if (isHorizontalSwipe.current) {
      const clamped = Math.max(-56, Math.min(56, dx));
      setDragTiltDeg(clamped * 0.2);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;

    touchStartX.current = null;
    touchStartY.current = null;
    setDragTiltDeg(0);

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) {
        triggerPageTurn('next');
      } else {
        triggerPageTurn('prev');
      }
    }
    isHorizontalSwipe.current = false;
  };

  const baseServiceIndex =
    flipState?.direction === 'next' ? flipState.targetIndex : safeIndex;
  const baseService = filteredServices[baseServiceIndex];

  const formatPageNumber = (index: number) => String(index + 1).padStart(2, '0');
  const totalLabel = String(totalPages).padStart(2, '0');

  return (
    <section id="services" className="bg-[#FFFFFF] py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Pills (Always Visible Immediately) */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#173B30]">
              AC &amp; Washing Machine
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.025em] text-[#181816] sm:text-4xl">
              Services
            </h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#62625C] sm:text-base">
              Select a service to book.
            </p>
          </div>

          {/* Minimalist Filter Pills */}
          <div
            className="inline-flex w-full rounded-full border border-[#E4E4DE] bg-[#F9F9F6] p-1 sm:w-auto"
            role="tablist"
            aria-label="Filter services by appliance"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => handleFilterChange('all')}
              className={`flex-1 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-200 active:scale-[0.98] sm:flex-initial sm:px-4 ${
                filter === 'all'
                  ? 'bg-[#181816] text-white'
                  : 'bg-transparent text-[#62625C] hover:text-[#181816]'
              }`}
            >
              All ({servicesData.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'ac'}
              onClick={() => handleFilterChange('ac')}
              className={`flex-1 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-200 active:scale-[0.98] sm:flex-initial sm:px-4 ${
                filter === 'ac'
                  ? 'bg-[#181816] text-white'
                  : 'bg-transparent text-[#62625C] hover:text-[#181816]'
              }`}
            >
              Air Conditioner
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'washing-machine'}
              onClick={() => handleFilterChange('washing-machine')}
              className={`flex-1 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-200 active:scale-[0.98] sm:flex-initial sm:px-4 ${
                filter === 'washing-machine'
                  ? 'bg-[#181816] text-white'
                  : 'bg-transparent text-[#62625C] hover:text-[#181816]'
              }`}
            >
              Washing Machine
            </button>
          </div>
        </div>

        {/* Mobile 3D Notebook Page-Flip Deck (< md) */}
        <div ref={notebookDeckRef} className="mt-8 md:hidden">
          <div
            className="notebook-perspective relative pr-[8px] pb-[8px]"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Visible Stacked Paper Edges Peeking Out 3px–6px Behind Active Page */}
            {totalPages > 2 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[6px] left-[6px] right-0 bottom-0 rounded-2xl border border-[#E4E4DE] bg-[#F2F2EC]"
              />
            )}
            {totalPages > 1 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[3px] left-[3px] right-[3px] bottom-[3px] rounded-2xl border border-[#E4E4DE] bg-[#F9F9F6]"
              />
            )}

            {/* 3D Notebook Stage */}
            <div className="notebook-preserve-3d relative">
              <div
                style={{
                  transform:
                    dragTiltDeg !== 0 && !flipState
                      ? `rotateY(${dragTiltDeg}deg)`
                      : undefined,
                  transformOrigin: 'left center',
                }}
                className={`transition-transform duration-150 ${
                  flipState
                    ? 'notebook-under-reveal'
                    : isPeeking
                      ? 'notebook-peek-tilt'
                      : ''
                }`}
              >
                {baseService && (
                  <ServiceCardContent
                    service={baseService}
                    onSelect={onSelectService}
                    isNotebook
                    isPeeking={isPeeking}
                    pageLabel={`${formatPageNumber(baseServiceIndex)} / ${totalLabel}`}
                  />
                )}
              </div>

              {/* Turning Physical Page Leaf */}
              {flipState && (
                <div
                  key={`${flipState.direction}-${flipState.targetIndex}`}
                  onAnimationEnd={() => commitFlip(flipState.targetIndex)}
                  className={`absolute inset-0 z-20 ${
                    flipState.direction === 'next'
                      ? 'notebook-leaf-next'
                      : 'notebook-leaf-prev'
                  }`}
                >
                  <ServiceCardContent
                    service={flipState.leafService}
                    onSelect={onSelectService}
                    isNotebook
                    pageLabel={`${formatPageNumber(
                      flipState.direction === 'next' ? safeIndex : flipState.targetIndex,
                    )} / ${totalLabel}`}
                  />
                  {/* Dynamic Spine/Fold Shadow During Turn */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-[#181816]/[0.08] via-transparent to-[#181816]/[0.12]"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Minimal Indicator Below Deck: <  01 / 05  > */}
          <div className="mt-5 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => triggerPageTurn('prev')}
              disabled={totalPages <= 1 || Boolean(flipState)}
              aria-label="Previous service page"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E4DE] bg-white text-[#181816] transition-colors duration-200 hover:bg-[#F9F9F6] active:scale-[0.96] disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <span
              className="min-w-[4.25rem] text-center font-display text-xs font-semibold tracking-wider text-[#181816]"
              aria-live="polite"
            >
              {formatPageNumber(safeIndex)} / {totalLabel}
            </span>

            <button
              type="button"
              onClick={() => triggerPageTurn('next')}
              disabled={totalPages <= 1 || Boolean(flipState)}
              aria-label="Next service page"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E4DE] bg-white text-[#181816] transition-colors duration-200 hover:bg-[#F9F9F6] active:scale-[0.96] disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Desktop Clean Airy Responsive Grid (>= md) */}
        <div className="mt-10 hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, idx) => (
            <Reveal key={service.id} delayMs={idx * 55}>
              <ServiceCardContent service={service} onSelect={onSelectService} />
            </Reveal>
          ))}
        </div>

        {/* Print-Inspired Minimal Services Comparison Table */}
        <Reveal className="mt-14 sm:mt-20" delayMs={60}>
          <div className="mb-5">
            <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#181816] sm:text-2xl">
              Services Overview
            </h3>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E4E4DE] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E4E4DE] bg-[#F9F9F6]">
                    <th scope="col" className="px-5 py-4 font-display text-xs font-bold uppercase tracking-wider text-[#181816]">
                      Service
                    </th>
                    <th scope="col" className="bg-[#EDF3F0]/80 px-5 py-4 font-display text-xs font-bold uppercase tracking-wider text-[#173B30]">
                      Appliance
                    </th>
                    <th scope="col" className="px-5 py-4 font-display text-xs font-bold uppercase tracking-wider text-[#62625C]">
                      Included Checks
                    </th>
                    <th scope="col" className="px-5 py-4 text-right font-display text-xs font-bold uppercase tracking-wider text-[#62625C]">
                      Booking
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E4DE]">
                  {servicesData.map((service) => (
                    <tr
                      key={service.id}
                      className="transition-colors duration-150 hover:bg-[#F9F9F6]/70"
                    >
                      <td className="px-5 py-4 font-semibold text-[#181816]">
                        {service.title}
                      </td>
                      <td className="bg-[#EDF3F0]/35 px-5 py-4 text-xs font-semibold text-[#173B30]">
                        {service.category === 'ac' ? 'Air Conditioner' : 'Washing Machine'}
                      </td>
                      <td className="px-5 py-4 text-xs leading-relaxed text-[#62625C]">
                        {service.features.join(' · ')}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => onSelectService(service)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#E4E4DE] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#181816] transition-colors duration-200 hover:border-[#181816] hover:bg-[#181816] hover:text-white active:scale-[0.98]"
                        >
                          <span>Select</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
