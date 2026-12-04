import React from 'react';

interface CremelloLogoProps {
  className?: string;
  variant?: 'cocoa' | 'cream' | 'caramel';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const EXACT_LOGO_PATH = '/assets/aistudio/Screenshot_2026-11-30_at_2.41.12_AM_d8ea3614.png';

export const CremelloLogo: React.FC<CremelloLogoProps> = ({
  className = '',
  variant = 'cocoa',
  size = 'md',
}) => {
  const heightClasses = {
    sm: 'h-9 sm:h-10',
    md: 'h-11 sm:h-12',
    lg: 'h-14 sm:h-16',
    xl: 'h-20 sm:h-24',
  }[size];

  if (variant === 'cream') {
    return (
      <span
        className={`inline-flex items-center justify-center bg-[#FFF6E5] px-3.5 py-2 rounded-2xl border-2 border-[#37180B] select-none ${className}`}
      >
        <img
          src={EXACT_LOGO_PATH}
          alt="Cremello - Gelato · Food · Good Vibes"
          className={`${heightClasses} w-auto object-contain brightness-[1.03] contrast-[1.08] mix-blend-multiply`}
          referrerPolicy="no-referrer"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center justify-center select-none ${className}`}>
      <img
        src={EXACT_LOGO_PATH}
        alt="Cremello - Gelato · Food · Good Vibes"
        className={`${heightClasses} w-auto object-contain brightness-[1.03] contrast-[1.08] mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.02]`}
        referrerPolicy="no-referrer"
      />
    </span>
  );
};
