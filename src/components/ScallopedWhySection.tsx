import React from 'react';

const WHY_PILLARS = [
  {
    title: 'Real Artisan Craft',
    body: 'Churned daily in Italian pozzetti wells and laminated with pure Normandy butter.',
  },
  {
    title: 'Sweet & Savory Menu',
    body: 'From croissants, cheesecakes, tiramisu & Japanese soft-serve to smashed brioche burgers.',
  },
  {
    title: 'Balanced & Honest',
    body: 'Zero artificial syrups—real Bronte pistachios, Kyoto matcha & estate espresso.',
  },
  {
    title: 'Built For Your Vibe',
    body: 'Sunlit coastal café in Neelankarai crafted for morning bakes or late-night scoops.',
  },
];

const ScallopWaveSvg: React.FC<{ flipped?: boolean }> = ({ flipped = false }) => (
  <svg
    viewBox="0 0 1440 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
    className={`w-full h-7 sm:h-10 block ${flipped ? 'rotate-180' : ''}`}
    aria-hidden="true"
  >
    <path
      d="M0,22 Q30,2 60,22 T120,22 T180,22 T240,22 T300,22 T360,22 T420,22 T480,22 T540,22 T600,22 T660,22 T720,22 T780,22 T840,22 T900,22 T960,22 T1020,22 T1080,22 T1140,22 T1200,22 T1260,22 T1320,22 T1380,22 T1440,22 L1440,44 L0,44 Z"
      fill="#1C1A19"
    />
  </svg>
);

export const ScallopedWhySection: React.FC = () => {
  return (
    <section
      id="why-cremello"
      aria-label="Why Cremello"
      className="relative -mt-6 sm:-mt-9 z-20"
    >
      <ScallopWaveSvg />

      <div className="bg-[#1C1A19] text-white px-6 sm:px-10 lg:px-14 py-8 sm:py-12">
        <h2 className="font-groovy text-3xl sm:text-5xl uppercase text-center text-[#EA7612]">
          Why Cremello?
        </h2>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-8 text-center">
          {WHY_PILLARS.map((pillar) => (
            <div key={pillar.title} className="space-y-2">
              <h3 className="font-groovy text-base sm:text-lg uppercase tracking-wide text-white [text-wrap:balance]">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-white/75 leading-relaxed max-w-[240px] mx-auto">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      <ScallopWaveSvg flipped={true} />
    </section>
  );
};
