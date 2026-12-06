import React from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';

interface GoogleMapThumbnailProps {
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
  themeColor?: string;
  className?: string;
}

export const GoogleMapThumbnail: React.FC<GoogleMapThumbnailProps> = ({
  venueName,
  venueAddress,
  mapsUrl,
  themeColor = '#48283A',
  className = '',
}) => {
  const isGurumandir =
    venueAddress.toLowerCase().includes('gurumandir') ||
    venueName.toLowerCase().includes('katchi');
  const isSoldierBazar =
    venueAddress.toLowerCase().includes('soldier') ||
    venueName.toLowerCase().includes('najafi');

  const mainStreetName = isGurumandir
    ? 'M.A. Jinnah Rd (Gurumandir)'
    : isSoldierBazar
    ? 'Soldier Bazar Main Rd'
    : 'Shahra-e-Faisal (N-5)';

  const secondaryStreetName = isGurumandir
    ? 'Business Recorder Rd'
    : isSoldierBazar
    ? 'Nishtar Rd / Garden'
    : 'Shahra-e-Faisal';

  const linkRoadName = isGurumandir
    ? 'Jehangir Rd'
    : isSoldierBazar
    ? 'Britto Rd'
    : 'Karsaz Rd';

  const areaSubtitle = isGurumandir
    ? 'Gurumandir, Karachi'
    : isSoldierBazar
    ? 'Soldier Bazar, Karachi'
    : 'Shahra-e-Faisal, Karachi';

  return (
    <a
      href={mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative block w-full max-w-[320px] sm:max-w-[360px] mx-auto rounded-2xl overflow-hidden border border-[#D8C6CF] shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] select-none text-left cursor-pointer ${className}`}
      style={{
        aspectRatio: '16/9',
        backgroundColor: '#F3F2EE',
      }}
      title={`Open ${venueName} in Google Maps`}
    >
      {/* 1. Realistic Google Maps Cartographic Background Vector */}
      <svg
        className="absolute inset-0 w-full h-full object-cover pointer-events-none transition-transform duration-500 group-hover:scale-105"
        viewBox="0 0 400 225"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Base Map Land Color */}
        <rect width="400" height="225" fill="#F4F3F0" />

        {/* Greenery / Parks along Shahra-e-Faisal */}
        <path
          d="M 0 0 L 140 0 L 110 55 L 40 70 L 0 50 Z"
          fill="#E6F2DE"
          stroke="#D4E6CA"
          strokeWidth="1"
        />
        <path
          d="M 280 155 L 400 130 L 400 225 L 290 225 Z"
          fill="#E6F2DE"
          stroke="#D4E6CA"
          strokeWidth="1"
        />
        <path
          d="M 310 0 L 400 0 L 400 65 L 340 50 Z"
          fill="#E8F4E0"
          stroke="#D4E6CA"
          strokeWidth="1"
        />

        {/* Secondary Neighborhood Streets */}
        <path d="M 0 110 L 400 95" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
        <path d="M 0 110 L 400 95" stroke="#E1DFDA" strokeWidth="1" />

        <path d="M 50 0 L 90 225" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M 170 0 L 160 225" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M 270 0 L 260 225" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M 350 0 L 330 225" stroke="#FFFFFF" strokeWidth="5" />

        <path d="M 0 175 L 400 170" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M 0 45 L 400 35" stroke="#FFFFFF" strokeWidth="5" />

        {/* Minor connecting streets */}
        <path d="M 80 50 L 200 45" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M 120 120 L 220 180" stroke="#FFFFFF" strokeWidth="3.5" />
        <path d="M 230 70 L 360 120" stroke="#FFFFFF" strokeWidth="3.5" />

        {/* MAIN HIGHWAY: SHAHRA-E-FAISAL (N-5 Expressway) */}
        {/* Highway Casing */}
        <path
          d="M -10 145 C 90 135, 180 125, 230 110 C 280 95, 340 75, 410 60"
          stroke="#FFE382"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M -10 145 C 90 135, 180 125, 230 110 C 280 95, 340 75, 410 60"
          stroke="#F8BA44"
          strokeWidth="14"
          opacity="0.4"
        />
        <path
          d="M -10 145 C 90 135, 180 125, 230 110 C 280 95, 340 75, 410 60"
          stroke="#FFF2A8"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* Arterial Flyover / Interchange (Karsaz Link) */}
        <path
          d="M 195 225 C 198 170, 205 135, 215 118 C 225 100, 245 40, 255 -5"
          stroke="#FFE694"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M 195 225 C 198 170, 205 135, 215 118 C 225 100, 245 40, 255 -5"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Street Name Labels */}
        <text
          x="65"
          y="152"
          fill="#786B5A"
          fontSize="8"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="600"
          letterSpacing="0.03em"
          transform="rotate(-5, 65, 152)"
        >
          {mainStreetName}
        </text>

        <text
          x="270"
          y="88"
          fill="#786B5A"
          fontSize="8"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="600"
          letterSpacing="0.03em"
          transform="rotate(-12, 270, 88)"
        >
          {secondaryStreetName}
        </text>

        <text
          x="208"
          y="185"
          fill="#8A8275"
          fontSize="7"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="500"
          transform="rotate(78, 208, 185)"
        >
          {linkRoadName}
        </text>

        {/* Watermark Building Outlines */}
        <rect x="235" y="65" width="22" height="18" fill="#ECE9E2" stroke="#DFDBD2" strokeWidth="0.8" rx="2" />
        <rect x="165" y="80" width="28" height="15" fill="#ECE9E2" stroke="#DFDBD2" strokeWidth="0.8" rx="2" />
        <rect x="135" y="145" width="25" height="18" fill="#ECE9E2" stroke="#DFDBD2" strokeWidth="0.8" rx="2" />
      </svg>

      {/* 2. Top-Left Google Maps Badge */}
      <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5 bg-white/95 px-2.5 py-1 rounded-md shadow-xs border border-black/10 backdrop-blur-xs">
        {/* Google G Logo colors */}
        <div className="flex items-center text-[11px] font-bold tracking-tight">
          <span className="text-[#4285F4]">G</span>
          <span className="text-[#EA4335]">o</span>
          <span className="text-[#FBBC05]">o</span>
          <span className="text-[#4285F4]">g</span>
          <span className="text-[#34A853]">l</span>
          <span className="text-[#EA4335]">e</span>
          <span className="text-gray-600 font-medium ml-1 text-[10px]">Maps</span>
        </div>
      </div>

      {/* 3. Top-Right "Map" layer tag */}
      <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1 bg-white/90 px-2 py-0.5 rounded text-[9.5px] font-semibold text-gray-700 shadow-xs border border-black/10">
        <Navigation className="w-2.5 h-2.5 text-[#4285F4]" />
        <span>Karachi</span>
      </div>

      {/* 4. Center Pinned Venue Marker (Pulsing Red Google Maps Pin) */}
      <div className="absolute left-[54%] top-[48%] -translate-x-1/2 -translate-y-full z-20 flex flex-col items-center pointer-events-none">
        {/* Floating Venue Callout Pill */}
        <div className="relative mb-1 bg-white px-2.5 py-1 rounded-lg shadow-md border border-gray-200 flex items-center gap-1.5 whitespace-nowrap animate-bounce duration-1000">
          <span className="w-2 h-2 rounded-full bg-[#EA4335]" />
          <div className="text-left">
            <span className="block text-[11px] font-bold text-gray-900 leading-none">
              {venueName}
            </span>
            <span className="block text-[8.5px] text-gray-500 font-medium leading-tight mt-0.5">
              {areaSubtitle}
            </span>
          </div>
          {/* Callout triangle tip */}
          <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 bg-white border-r border-b border-gray-200 rotate-45" />
        </div>

        {/* Teardrop Pin */}
        <div className="relative flex items-center justify-center">
          {/* Animated ping ring */}
          <span className="absolute -bottom-1 w-6 h-3 bg-[#EA4335]/35 rounded-full animate-ping pointer-events-none" />
          <span className="absolute -bottom-1 w-4 h-2 bg-black/25 rounded-full pointer-events-none blur-[0.5px]" />
          <MapPin className="w-8 h-8 text-[#EA4335] fill-[#EA4335] drop-shadow-md -mb-1" />
          <div className="absolute top-2 w-2.5 h-2.5 rounded-full bg-white shadow-xs" />
        </div>
      </div>

      {/* 5. Bottom Overlay: "Tap to open directions" banner */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/75 via-black/40 to-transparent pt-4 pb-2 px-3 flex items-center justify-between text-white">
        <div className="flex items-center gap-1.5 min-w-0">
          <Navigation className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          <span className="text-[11px] font-medium truncate tracking-wide text-white drop-shadow-sm">
            {venueAddress || `${venueName}, ${areaSubtitle}`}
          </span>
        </div>
        <div className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-300 shrink-0 pl-2 group-hover:underline">
          <span>View Map</span>
          <ExternalLink className="w-3 h-3" />
        </div>
      </div>
    </a>
  );
};
