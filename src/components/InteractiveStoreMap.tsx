import React, { useState } from 'react';
import {
  MapPin,
  Navigation,
  Compass,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Footprints,
  Car,
  Layers,
  Sparkles,
  ExternalLink,
  Info,
} from 'lucide-react';

interface InteractiveStoreMapProps {
  locationIndex: number;
  storeName: string;
  storeArea: string;
  address: string;
  googleMapsQuery: string;
}

interface MapLandmark {
  id: string;
  name: string;
  type: 'store' | 'transit' | 'landmark' | 'parking';
  x: number;
  y: number;
  label: string;
  detail: string;
  distance?: string;
}

export const InteractiveStoreMap: React.FC<InteractiveStoreMapProps> = ({
  locationIndex,
  storeName,
  storeArea,
  address,
  googleMapsQuery,
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [activeLayer, setActiveLayer] = useState<'all' | 'walking' | 'valet'>('all');
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string>('store');

  // Landmarks for Chennai Neelankarai coastal flagship
  const landmarks: MapLandmark[] = [
    {
      id: 'store',
      name: 'Cremello Flagship Atelier',
      type: 'store',
      x: 460,
      y: 250,
      label: 'CREMELLO ATELIER · NO. 27',
      detail: '27 Beach Road, Sri Kapaleeswarar Nagar · Valet at Gate',
      distance: 'Destination',
    },
    {
      id: 'transit',
      name: 'ECR Neelankarai Junction',
      type: 'transit',
      x: 170,
      y: 250,
      label: 'ECR Transit Corridor',
      detail: 'East Coast Road main junction & bus connectivity',
      distance: '350m · 4 min walk',
    },
    {
      id: 'beach',
      name: 'Neelankarai Beach Promenade',
      type: 'landmark',
      x: 710,
      y: 250,
      label: 'Bay of Bengal Shoreline',
      detail: 'Golden sandy beach & coastal sea breeze',
      distance: '150m · 2 min stroll',
    },
    {
      id: 'park',
      name: 'Sri Kapaleeswarar Nagar Park',
      type: 'landmark',
      x: 380,
      y: 120,
      label: 'Kapaleeswarar Green Park',
      detail: 'Tranquil coastal tree canopy & resident walking loop',
      distance: '200m · 3 min walk',
    },
    {
      id: 'valet',
      name: 'Cremello Seaside Valet',
      type: 'parking',
      x: 485,
      y: 275,
      label: 'Complimentary Valet Concierge',
      detail: 'Shaded, dedicated private parking for guests at Gate 27',
      distance: 'Right outside gate',
    },
  ];

  const selectedLandmark =
    landmarks.find((l) => l.id === selectedLandmarkId) || landmarks[0];

  const handleZoom = (direction: 'in' | 'out' | 'reset') => {
    if (direction === 'in') setZoomLevel((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))));
    else if (direction === 'out') setZoomLevel((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))));
    else setZoomLevel(1);
  };

  return (
    <div className="w-full h-full flex flex-col bg-[#FFFAF3] rounded-3xl border border-[#E6D2BC] shadow-xs overflow-hidden relative">
      {/* Map Control HUD Header */}
      <div className="p-4 sm:p-5 border-b border-[#E6D2BC] bg-[#FFF3E3]/80 backdrop-blur-md flex flex-wrap items-center justify-between gap-3 z-20">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#7A8B4A] animate-pulse" />
            <h4 className="font-chunky text-base font-bold text-[#4B2414]">
              {storeName}
            </h4>
          </div>
          <p className="text-[11px] text-[#6B5142] mt-0.5">
            27 Beach Road, Sri Kapaleeswarar Nagar, Neelankarai, Chennai 600115
          </p>
        </div>

        {/* Map Layers Filters */}
        <div className="flex items-center gap-1.5 bg-[#FFFAF3] p-1 rounded-full border border-[#E6D2BC]">
          <button
            onClick={() => {
              setActiveLayer('all');
              setSelectedLandmarkId('store');
            }}
            className={`px-3 py-1 text-[11px] font-bold rounded-full transition-colors cursor-pointer ${
              activeLayer === 'all'
                ? 'bg-[#4B2414] text-white shadow-xs'
                : 'text-[#6B5142] hover:text-[#4B2414]'
            }`}
          >
            All Spots
          </button>
          <button
            onClick={() => {
              setActiveLayer('walking');
              setSelectedLandmarkId('transit');
            }}
            className={`px-3 py-1 text-[11px] font-bold rounded-full transition-colors flex items-center gap-1 cursor-pointer ${
              activeLayer === 'walking'
                ? 'bg-[#4B2414] text-white shadow-xs'
                : 'text-[#6B5142] hover:text-[#4B2414]'
            }`}
          >
            <Footprints className="w-3 h-3 text-[#D9923B]" />
            <span>Walking Route</span>
          </button>
          <button
            onClick={() => {
              setActiveLayer('valet');
              setSelectedLandmarkId('valet');
            }}
            className={`px-3 py-1 text-[11px] font-bold rounded-full transition-colors flex items-center gap-1 cursor-pointer ${
              activeLayer === 'valet'
                ? 'bg-[#4B2414] text-white shadow-xs'
                : 'text-[#6B5142] hover:text-[#4B2414]'
            }`}
          >
            <Car className="w-3 h-3 text-[#7A8B4A]" />
            <span>Valet</span>
          </button>
        </div>
      </div>

      {/* Interactive Vector Canvas */}
      <div className="relative flex-1 min-h-[380px] bg-[#F7F0E6] overflow-hidden select-none cursor-grab active:cursor-grabbing">
        <svg
          viewBox="0 0 840 500"
          className="w-full h-full block transition-transform duration-300 ease-out"
          style={{
            transform: `scale(${zoomLevel})`,
            transformOrigin: '460px 250px',
          }}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={`Interactive neighbourhood map for ${storeName}`}
        >
          <defs>
            {/* Grid Pattern for Urban Blocks */}
            <pattern id="urban-block" width="30" height="30" patternUnits="userSpaceOnUse">
              <rect width="30" height="30" fill="#F0E5D4" />
              <rect x="1" y="1" width="28" height="28" fill="#F8EFE2" rx="3" />
            </pattern>

            {/* Coastal Park Greenery */}
            <pattern id="park-greenery" width="20" height="20" patternUnits="userSpaceOnUse">
              <rect width="20" height="20" fill="#E4EFE3" />
              <circle cx="5" cy="5" r="1.5" fill="#C9DDC6" />
              <circle cx="15" cy="15" r="1.5" fill="#C9DDC6" />
            </pattern>

            {/* Bay of Bengal Sea Waves Pattern */}
            <pattern id="water-tint" width="40" height="20" patternUnits="userSpaceOnUse">
              <rect width="40" height="20" fill="#D8E8F5" />
              <path d="M 0 10 Q 10 5 20 10 T 40 10" fill="none" stroke="#B8D5ED" strokeWidth="1.2" />
            </pattern>

            {/* Glowing filter for Cremello pin */}
            <filter id="cremello-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Base Urban Land Background */}
          <rect x="-200" y="-200" width="1200" height="900" fill="url(#urban-block)" />

          {/* Bay of Bengal Shoreline (East / Right side) */}
          <path
            d="M 680 -50 Q 730 180 700 320 T 730 550 L 950 550 L 950 -50 Z"
            fill="url(#water-tint)"
            stroke="#9DC4E6"
            strokeWidth="2"
          />
          {/* Golden Beach Sand Strip */}
          <path
            d="M 660 -50 Q 710 180 680 320 T 710 550"
            fill="none"
            stroke="#ECDAB8"
            strokeWidth="18"
            opacity="0.85"
          />
          <text
            x="760"
            y="260"
            fill="#4F799E"
            fontSize="12"
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
            fontWeight="700"
            letterSpacing="2"
            transform="rotate(90 760 260)"
          >
            BAY OF BENGAL · NEELANKARAI BEACH
          </text>

          {/* Sri Kapaleeswarar Nagar Park Zone */}
          <rect x="300" y="60" width="160" height="110" rx="16" fill="url(#park-greenery)" stroke="#C9DDC6" strokeWidth="1" />
          <text x="380" y="120" textAnchor="middle" fill="#6A8D64" fontSize="10.5" fontFamily="'Plus Jakarta Sans', system-ui, sans-serif" fontWeight="700" letterSpacing="0.8">
            SRI KAPALEESWARAR NAGAR PARK
          </text>

          {/* Major Roads / Boulevards */}
          <g id="roads-primary" stroke="#FAF7F2" strokeLinecap="round" strokeLinejoin="round">
            {/* East Coast Road (ECR - North-South Highway on West) */}
            <path d="M 170 -50 L 170 550" strokeWidth="36" stroke="#E9DDC9" />
            <path d="M 170 -50 L 170 550" strokeWidth="26" stroke="#FAF7F2" />
            <path d="M 170 -50 L 170 550" strokeWidth="2" stroke="#D9923B" strokeDasharray="10 8" opacity="0.7" />

            {/* Beach Road (East-West main artery running straight to beach past Cremello) */}
            <path d="M 170 250 L 720 250" strokeWidth="32" stroke="#E9DDC9" />
            <path d="M 170 250 L 720 250" strokeWidth="22" stroke="#FAF7F2" />

            {/* Sri Kapaleeswarar Nagar 1st Avenue (North-South residential road) */}
            <path d="M 380 -50 L 380 550" strokeWidth="22" stroke="#E9DDC9" />
            <path d="M 380 -50 L 380 550" strokeWidth="15" stroke="#FAF7F2" />

            {/* Sri Kapaleeswarar Nagar 2nd Avenue */}
            <path d="M 540 -50 L 540 550" strokeWidth="20" stroke="#E9DDC9" />
            <path d="M 540 -50 L 540 550" strokeWidth="14" stroke="#FAF7F2" />

            {/* Cross Street connecting to Park */}
            <path d="M 170 120 L 540 120" strokeWidth="18" stroke="#E9DDC9" />
            <path d="M 170 120 L 540 120" strokeWidth="12" stroke="#FAF7F2" />
          </g>

          {/* Road Name Typography */}
          <g fill="#7A685A" fontSize="9.5" fontFamily="'Plus Jakarta Sans', system-ui, sans-serif" fontWeight="700" letterSpacing="0.1em">
            <text x="170" y="80" textAnchor="middle" transform="rotate(-90 170 80)">EAST COAST ROAD (ECR)</text>
            <text x="170" y="420" textAnchor="middle" transform="rotate(-90 170 420)">EAST COAST ROAD (ECR)</text>
            <text x="270" y="244" textAnchor="middle">BEACH ROAD</text>
            <text x="590" y="244" textAnchor="middle">BEACH ROAD</text>
            <text x="380" y="380" textAnchor="middle" transform="rotate(-90 380 380)">1ST AVENUE</text>
            <text x="540" y="380" textAnchor="middle" transform="rotate(-90 540 380)">2ND AVENUE</text>
          </g>

          {/* Walking Path Layer */}
          {(activeLayer === 'all' || activeLayer === 'walking') && (
            <g id="walking-route" opacity={activeLayer === 'walking' ? 1 : 0.85}>
              {/* Animated Dashed Walking Line from ECR Junction -> Cremello No. 27 -> Beach */}
              <path
                d="M 170 250 L 460 250 L 700 250"
                fill="none"
                stroke="#D9923B"
                strokeWidth="4"
                strokeDasharray="6 6"
                strokeLinecap="round"
                className="animate-pulse"
              />
              {/* Walking Time Callout */}
              <g transform="translate(260, 215)">
                <rect width="118" height="22" rx="11" fill="#4B2414" />
                <text x="59" y="14" fill="#FFF3E3" fontSize="9" fontWeight="700" textAnchor="middle">
                  🚶 4 MIN WALK FROM ECR
                </text>
              </g>
              <g transform="translate(530, 215)">
                <rect width="126" height="22" rx="11" fill="#7A8B4A" />
                <text x="63" y="14" fill="#FFF3E3" fontSize="9" fontWeight="700" textAnchor="middle">
                  🌊 2 MIN WALK TO BEACH
                </text>
              </g>
            </g>
          )}

          {/* Valet Drop-Off Layer */}
          {(activeLayer === 'all' || activeLayer === 'valet') && (
            <g id="valet-lane" opacity={activeLayer === 'valet' ? 1 : 0.9}>
              {/* Shaded Valet Zone at Gate 27 */}
              <rect x="445" y="265" width="85" height="40" rx="8" fill="#FDE7CF" stroke="#D9923B" strokeWidth="1.5" strokeDasharray="4 4" />
              <text x="487" y="288" textAnchor="middle" fill="#4B2414" fontSize="8.5" fontWeight="800">
                VALET DROP-OFF
              </text>
            </g>
          )}

          {/* Interactive Landmark Pins */}
          {landmarks.map((l) => {
            const isSelected = selectedLandmarkId === l.id;
            const isStore = l.type === 'store';

            if (isStore) {
              return (
                <g
                  key={l.id}
                  transform={`translate(${l.x}, ${l.y})`}
                  className="cursor-pointer transition-transform duration-200"
                  onClick={() => setSelectedLandmarkId(l.id)}
                  role="button"
                  aria-label={l.name}
                  tabIndex={0}
                >
                  {/* Outer Pulsing Halo */}
                  <circle cx="0" cy="0" r="28" fill="#D9923B" opacity="0.25" className="animate-ping" />
                  <circle cx="0" cy="0" r="22" fill="#D9923B" opacity="0.3" />

                  {/* Main Cocoa Brown Pin Body with Gold Border */}
                  <circle cx="0" cy="0" r="17" fill="#4B2414" stroke="#FFF3E3" strokeWidth="3" filter="url(#cremello-glow)" />

                  {/* 'C' Monogram */}
                  <text
                    x="0"
                    y="5.5"
                    textAnchor="middle"
                    fill="#FFF3E3"
                    fontSize="13"
                    fontFamily="'Fraunces', serif"
                    fontWeight="900"
                  >
                    C
                  </text>

                  {/* Floating Pill Label */}
                  <g transform="translate(-85, -46)">
                    <rect width="170" height="26" rx="13" fill="#4B2414" stroke="#D9923B" strokeWidth="1.5" />
                    <text x="85" y="17" textAnchor="middle" fill="#FFF3E3" fontSize="9.5" fontWeight="800" letterSpacing="0.08em">
                      {l.label}
                    </text>
                  </g>
                </g>
              );
            }

            // Transit / Landmark / Valet Pins
            return (
              <g
                key={l.id}
                transform={`translate(${l.x}, ${l.y})`}
                className="cursor-pointer"
                onClick={() => setSelectedLandmarkId(l.id)}
                role="button"
                aria-label={l.name}
                tabIndex={0}
              >
                <circle
                  cx="0"
                  cy="0"
                  r={isSelected ? 14 : 11}
                  fill={l.type === 'transit' ? '#D9923B' : l.type === 'parking' ? '#7A8B4A' : '#E78DA6'}
                  stroke="#FFF3E3"
                  strokeWidth="2.5"
                  className="transition-all duration-200"
                />
                <text
                  x="0"
                  y="3.5"
                  textAnchor="middle"
                  fill="#FFF3E3"
                  fontSize="9"
                  fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
                  fontWeight="800"
                >
                  {l.type === 'transit' ? 'M' : l.type === 'parking' ? 'P' : '★'}
                </text>
                {isSelected && (
                  <g transform="translate(-60, -32)">
                    <rect width="120" height="22" rx="6" fill="#FFFAF3" stroke="#4B2414" strokeWidth="1" />
                    <text x="60" y="14" textAnchor="middle" fill="#4B2414" fontSize="8.5" fontWeight="700">
                      {l.name}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* Map Floating Zoom Controls */}
        <div className="absolute bottom-4 right-4 flex flex-col gap-1.5 z-20">
          <button
            onClick={() => handleZoom('in')}
            className="w-8 h-8 rounded-full bg-[#FFFAF3] text-[#4B2414] hover:bg-[#FDE7CF] border border-[#E6D2BC] shadow-md flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Zoom in on map"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleZoom('out')}
            className="w-8 h-8 rounded-full bg-[#FFFAF3] text-[#4B2414] hover:bg-[#FDE7CF] border border-[#E6D2BC] shadow-md flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Zoom out on map"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleZoom('reset')}
            className="w-8 h-8 rounded-full bg-[#FFFAF3] text-[#4B2414] hover:bg-[#FDE7CF] border border-[#E6D2BC] shadow-md flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Reset map view"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Selected Landmark Footer Drawer */}
      <div className="p-4 bg-[#FFFAF3] border-t border-[#E6D2BC] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 z-20">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#4B2414] text-[#FFF3E3] flex items-center justify-center font-chunky text-base font-bold shrink-0">
            C
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h5 className="text-xs font-bold text-[#4B2414]">
                {selectedLandmark.name}
              </h5>
              {selectedLandmark.distance && (
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FDE7CF] text-[#4B2414]">
                  {selectedLandmark.distance}
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#6B5142] mt-0.5">
              {selectedLandmark.detail}
            </p>
          </div>
        </div>

        <a
          href={`https://maps.google.com/?q=${googleMapsQuery}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#4B2414] hover:bg-[#37180B] rounded-full transition-colors shrink-0 shadow-xs cursor-pointer"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#D9923B]" />
        </a>
      </div>
    </div>
  );
};
