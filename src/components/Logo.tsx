import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  variant = 'light',
}) => {
  const iconSizes = {
    sm: 'w-8 h-8 rounded-lg',
    md: 'w-9 h-9 sm:w-10 sm:h-10 rounded-lg',
    lg: 'w-10 h-10 sm:w-12 sm:h-12 rounded-xl',
  };

  const textSizes = {
    sm: 'text-sm sm:text-base',
    md: 'text-base sm:text-lg',
    lg: 'text-lg sm:text-xl',
  };

  const subTextSizes = {
    sm: 'text-[9px] tracking-wider',
    md: 'text-[9.5px] sm:text-[10px] tracking-wider',
    lg: 'text-[10px] sm:text-[11px] tracking-wider',
  };

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 select-none min-w-0 ${className}`}>
      {/* Original Brand Mark */}
      <div
        className={`${iconSizes[size]} flex items-center justify-center shrink-0 transition-colors ${
          variant === 'light'
            ? 'bg-[#173B30] text-white border border-[#173B30]/10'
            : 'bg-white/10 text-white border border-white/15'
        }`}
        aria-hidden="true"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-3/5 h-3/5"
        >
          <path d="m10 20-1.25-2.5L6 18" />
          <path d="M10 4 8.75 6.5 6 6" />
          <path d="m14 20 1.25-2.5L18 18" />
          <path d="m14 4 1.25 2.5L18 6" />
          <path d="m17 21-3-6h-4" />
          <path d="m17 3-3 6 1.5 3" />
          <path d="M2 12h6.5L10 9" />
          <path d="m20 10-1.5 2 1.5 2" />
          <path d="M22 12h-6.5L14 15" />
          <path d="m4 10 1.5 2L4 14" />
          <path d="m7 21 3-6-1.5-3" />
          <path d="m7 3 3 6h4" />
        </svg>
      </div>

      {/* Brand Wordmark */}
      <div className="flex flex-col min-w-0">
        <div className={`font-display font-extrabold tracking-tight leading-none ${textSizes[size]}`}>
          <span className={variant === 'light' ? 'text-[#181816]' : 'text-white'}>
            E{' '}
          </span>
          <span className={variant === 'light' ? 'text-[#173B30]' : 'text-[#9ED1BE]'}>
            WORLD
          </span>
        </div>
        <span
          className={`font-semibold uppercase ${subTextSizes[size]} mt-1 leading-none truncate ${
            variant === 'light' ? 'text-[#62625C]' : 'text-[#A3A39D]'
          }`}
        >
          Cooling &amp; Appliances
        </span>
      </div>
    </div>
  );
};
