import React from 'react';

interface PixelCheckerStampProps {
  colorClass?: string;
  className?: string;
}

/**
 * 2-row alternating 8-square pastel pixel checker accent seen in the boutique neo-retro aesthetic.
 */
export const PixelCheckerStamp: React.FC<PixelCheckerStampProps> = ({
  colorClass = 'bg-[#F6E27F]',
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`grid grid-cols-6 gap-0 w-32 sm:w-40 pointer-events-none select-none ${className}`}
    >
      {/* Row 1: alternating */}
      <span className={`aspect-square ${colorClass}`} />
      <span className="aspect-square bg-transparent" />
      <span className={`aspect-square ${colorClass}`} />
      <span className="aspect-square bg-transparent" />
      <span className={`aspect-square ${colorClass}`} />
      <span className="aspect-square bg-transparent" />
      {/* Row 2: shifted */}
      <span className="aspect-square bg-transparent" />
      <span className={`aspect-square ${colorClass}`} />
      <span className="aspect-square bg-transparent" />
      <span className={`aspect-square ${colorClass}`} />
      <span className="aspect-square bg-transparent" />
      <span className={`aspect-square ${colorClass}`} />
    </div>
  );
};

interface RetroMarqueeProps {
  items: string[];
  bgClass?: string;
  textClass?: string;
  tilted?: boolean;
}

/**
 * Crisp neo-retro tilted or straight scrolling marquee ribbon with 10-point cocoa bursts.
 */
export const RetroMarquee: React.FC<RetroMarqueeProps> = ({
  items,
  bgClass = 'bg-[#F48FB1]',
  textClass = 'text-[#4B2414]',
  tilted = false,
}) => {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className={`w-full overflow-hidden border-y-2 border-[#4B2414] py-2 select-none ${bgClass} ${textClass} ${
        tilted ? '-rotate-1 scale-[1.02]' : ''
      }`}
    >
      <div className="animate-marquee items-center">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="inline-flex items-center shrink-0">
            <span className="font-retro text-lg sm:text-2xl uppercase tracking-wider px-4 whitespace-nowrap">
              {label}
            </span>
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 sm:w-5 sm:h-5 fill-current shrink-0"
              aria-hidden="true"
            >
              <path d="M12 1l2.4 4.1 4.6-1.5-1.5 4.6L21.6 10.6 17.5 13l1.5 4.6-4.6-1.5L12 20.2l-2.4-4.1-4-1.5 1.5-4.6L2.9 10.6 7 8.2 5.5 3.6l4.6 1.5z" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
};
