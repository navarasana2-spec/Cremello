import React from 'react';

interface CremelloLogoProps {
  className?: string;
  variant?: 'cocoa' | 'cream' | 'caramel';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  customImageSrc?: string;
}

export const CremelloLogo: React.FC<CremelloLogoProps> = ({
  className = '',
  variant = 'cocoa',
  showTagline = true,
  size = 'md',
  customImageSrc,
}) => {
  const mainColor =
    variant === 'cream' ? '#FFF3E3' : variant === 'caramel' ? '#D9923B' : '#4B2414';

  const taglineColor =
    variant === 'cream' ? '#FFF3E3' : variant === 'caramel' ? '#4B2414' : '#4B2414';

  const dotColor =
    variant === 'cream' ? '#D9923B' : variant === 'caramel' ? '#E78DA6' : '#4B2414';

  const heightClasses = {
    sm: showTagline ? 'h-9 sm:h-10' : 'h-7 sm:h-8',
    md: showTagline ? 'h-11 sm:h-13' : 'h-8 sm:h-9',
    lg: showTagline ? 'h-16 sm:h-20' : 'h-12 sm:h-14',
    xl: showTagline ? 'h-24 sm:h-28' : 'h-16 sm:h-20',
  }[size];

  if (customImageSrc) {
    return (
      <div className={`inline-flex items-center justify-center select-none ${className}`}>
        <img
          src={customImageSrc}
          alt="Cremello - Gelato · Food · Good Vibes"
          className={`${heightClasses} w-auto object-contain`}
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex flex-col items-center justify-center select-none ${className}`}>
      <svg
        viewBox={showTagline ? '0 0 1000 345' : '0 0 1000 265'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${heightClasses} w-auto transition-transform duration-200 group-hover:scale-[1.02]`}
        role="img"
        aria-label="Cremello - Gelato · Food · Good Vibes"
      >
        {/* Faithful bubbly retro-script lettering for Cremello® matching the official brand logo */}
        <g fill={mainColor}>
          {/* C (x: 34..228) - Sweeping bold tilted C with generous open mouth */}
          <path d="M198 110 C208 92 204 66 176 58 C144 48 98 62 66 98 C34 134 26 184 48 220 C68 254 114 264 162 246 C198 232 222 202 222 174 C222 156 206 144 188 148 C174 150 166 164 154 178 C140 194 120 202 102 198 C82 194 74 174 78 150 C82 124 104 104 130 104 C146 104 158 112 168 118 C178 124 190 124 198 110 Z" />

          {/* r (x: 230..332) - Drooping rounded stem with plump upper-right bulb */}
          <path d="M232 148 C228 130 238 114 256 114 C272 114 282 124 282 138 C290 120 304 112 318 114 C330 116 336 128 332 142 C328 156 314 164 298 162 C282 160 274 172 276 192 C278 206 286 218 282 232 C278 244 262 250 248 244 C234 238 230 220 232 198 L232 148 Z" />

          {/* e (x: 336..442) - Plump rounded lowercase e with bean eye */}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M394 110 C424 110 442 130 440 154 C438 172 418 182 396 184 L382 185 C386 196 398 200 412 194 C424 188 436 188 442 198 C448 210 436 226 414 234 C382 246 346 230 338 194 C330 152 356 110 394 110 Z M390 134 C378 134 370 144 370 156 L406 154 C406 142 400 134 390 134 Z"
          />

          {/* m (x: 446..600) - Bouncy twin-arch m with rounded droplet legs */}
          <path d="M448 138 C448 118 462 106 478 106 C494 106 502 118 504 130 C514 114 528 106 544 106 C560 106 570 116 574 130 C584 112 596 104 606 106 C618 108 624 122 622 146 L618 206 C618 224 604 238 588 236 C572 234 566 220 568 200 L570 162 C572 148 566 140 556 140 C546 140 540 150 538 166 L536 192 C536 206 524 216 512 214 C500 212 494 200 496 184 L498 160 C500 148 494 140 484 140 C474 140 470 150 470 164 L472 204 C474 220 462 232 448 228 C436 224 434 208 438 186 L448 138 Z" />

          {/* e (x: 626..726) - Balanced second e rising gently along curve */}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M680 98 C710 98 726 118 724 142 C722 160 702 170 680 172 L668 173 C672 184 684 188 698 182 C710 176 722 176 726 186 C732 198 720 214 698 222 C666 234 632 218 624 182 C616 140 642 98 680 98 Z M676 122 C664 122 656 132 656 144 L692 142 C692 130 686 122 676 122 Z"
          />

          {/* l (first, x: 724..796) - Tall curved bulbous teardrop ascender */}
          <path d="M770 42 C788 44 798 62 790 88 C780 120 764 156 768 188 C770 206 780 216 786 224 C792 232 786 242 772 242 C754 242 736 222 728 190 C718 148 730 92 746 60 C754 44 762 40 770 42 Z" />

          {/* l (second, x: 792..866) - Parallel tall curved teardrop ascender */}
          <path d="M842 36 C860 38 870 56 862 82 C852 114 834 154 838 188 C840 206 850 216 856 224 C862 232 856 242 842 242 C824 242 806 222 798 190 C788 148 802 88 818 54 C826 38 834 34 842 36 Z" />

          {/* o (x: 856..968) - Plump donut with signature upper-left offset circular eye */}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M912 108 C946 108 970 136 968 176 C966 216 942 244 908 244 C874 244 850 216 852 176 C854 136 878 108 912 108 Z M904 134 C894 134 886 142 886 152 C886 162 894 170 904 170 C914 170 922 162 922 152 C922 142 914 134 904 134 Z"
          />

          {/* Registered ® Mark cleanly positioned above the right shoulder of 'o' */}
          <g transform="translate(932, 52)">
            <circle cx="20" cy="20" r="18" stroke={mainColor} strokeWidth="4.2" fill="none" />
            <text
              x="20"
              y="28"
              textAnchor="middle"
              fontSize="22"
              fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
              fontWeight="800"
              fill={mainColor}
            >
              R
            </text>
          </g>
        </g>

        {/* Subline: GELATO · FOOD · GOOD VIBES */}
        {showTagline && (
          <g transform="translate(0, 312)">
            <text
              x="265"
              y="0"
              textAnchor="middle"
              fill={taglineColor}
              fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
              fontSize="24"
              fontWeight="800"
              letterSpacing="0.34em"
            >
              GELATO
            </text>
            <circle cx="408" cy="-8" r="5" fill={dotColor} />
            <text
              x="505"
              y="0"
              textAnchor="middle"
              fill={taglineColor}
              fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
              fontSize="24"
              fontWeight="800"
              letterSpacing="0.34em"
            >
              FOOD
            </text>
            <circle cx="595" cy="-8" r="5" fill={dotColor} />
            <text
              x="768"
              y="0"
              textAnchor="middle"
              fill={taglineColor}
              fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
              fontSize="24"
              fontWeight="800"
              letterSpacing="0.34em"
            >
              GOOD VIBES
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

export const CremelloBrandWave: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full overflow-hidden leading-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
        preserveAspectRatio="none"
      >
        {/* Pistachio Green Wave (#7A8B4A) */}
        <path
          d="M0,45 C280,10 520,70 820,35 C1120,0 1340,60 1440,30 L1440,80 L0,80 Z"
          fill="#7A8B4A"
        />
        {/* Gelato Pink Wave (#E78DA6) */}
        <path
          d="M0,55 C240,25 480,75 780,45 C1080,15 1320,65 1440,40 L1440,80 L0,80 Z"
          fill="#E78DA6"
        />
        {/* Caramel Wave (#D9923B) */}
        <path
          d="M0,65 C320,40 640,80 960,50 C1200,30 1380,70 1440,55 L1440,80 L0,80 Z"
          fill="#D9923B"
        />
      </svg>
    </div>
  );
};
