import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface CountdownTimerProps {
  targetDate: string; // ISO string or YYYY-MM-DD
  className?: string;
  themePrimaryColor?: string;
  isDarkTheme?: boolean;
  isFirefly?: boolean;
  isSage?: boolean;
  templateId?: string;
  cardBg?: string;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

// Compute theme-specific countdown styling based on template
function getCountdownPalette(templateId: string = '', primaryColor: string = '#864e3c', isSage: boolean = false) {
  const id = templateId.toLowerCase();
  const p = primaryColor.toLowerCase();

  // 00. Midnight Navy & Moonlight Heirloom
  if (id === 'midnight-moonlight-heirloom' || id.includes('midnight')) {
    return {
      atmosphereGradient: 'linear-gradient(175deg, rgba(20, 48, 86, 0.92) 0%, rgba(11, 30, 56, 0.94) 55%, rgba(6, 17, 34, 0.96) 100%)',
      headerColor: '#FFF6E5',
      seeYouColor: '#F6D68A',
      plaqueFill: '#FDF8F0',
      plaqueBorder: '#E8C98B',
      innerStroke: '#E6D3B3',
      cornerDot: '#B88E4A',
      numColor: '#0B2240',
      labelColor: '#23446E',
      dividerColor: 'rgba(184, 142, 74, 0.35)',
    };
  }

  // 0a. Maroon Velvet & Moonlight Heirloom
  if (id === 'maroon-moonlight-heirloom' || id.includes('maroon') || id.includes('moonlight')) {
    return {
      atmosphereGradient: 'linear-gradient(175deg, rgba(84, 24, 38, 0.92) 0%, rgba(54, 14, 24, 0.94) 55%, rgba(32, 7, 13, 0.96) 100%)',
      headerColor: '#FFF6E5',
      seeYouColor: '#F6D68A',
      plaqueFill: '#FDF8F0',
      plaqueBorder: '#E8C98B',
      innerStroke: '#E6D3B3',
      cornerDot: '#B88E4A',
      numColor: '#4A1522',
      labelColor: '#7A2D3E',
      dividerColor: 'rgba(184, 142, 74, 0.35)',
    };
  }

  // 0. Pearl & Organza Ribbon Heirloom
  if (
    id === 'firefly-classic-pearl' ||
    id.includes('pearl') ||
    id.includes('organza') ||
    p === '#45283a' ||
    p === '#361a29'
  ) {
    return {
      atmosphereGradient: 'linear-gradient(175deg, #4A283A 0%, #361A29 50%, #24101B 100%)',
      headerColor: '#FFE6F0',
      seeYouColor: '#FFF0F5',
      plaqueFill: '#FCF8FA',
      plaqueBorder: '#D6C6CF',
      innerStroke: '#EBDDE4',
      cornerDot: '#9E7D8F',
      numColor: '#45283A',
      labelColor: '#6E455D',
      dividerColor: 'rgba(214, 198, 207, 0.45)',
    };
  }

  // 1. Emerald / Mehndi / Nikah
  if (
    id.includes('mehendi') ||
    id.includes('mehndi') ||
    id.includes('nikah') ||
    id.includes('emerald') ||
    id.includes('heritage') ||
    p === '#143821' ||
    p === '#072418' ||
    p === '#0b3322'
  ) {
    return {
      atmosphereGradient: 'linear-gradient(175deg, #1C4D2E 0%, #133A22 50%, #0B2515 100%)',
      headerColor: '#FFF5D6',
      seeYouColor: '#FFE9B5',
      plaqueFill: '#FAF7EE',
      plaqueBorder: '#C5A059',
      innerStroke: '#EBDCB9',
      cornerDot: '#B8860B',
      numColor: '#0E331A',
      labelColor: '#7A5C1E',
      dividerColor: 'rgba(197, 160, 89, 0.35)',
    };
  }

  // 2. Palace Gold / Amber / Golden Gate
  if (id.includes('palace') || id.includes('gate') || id.includes('gold') || id.includes('amber')) {
    return {
      atmosphereGradient: 'linear-gradient(175deg, #4A2F11 0%, #36200A 50%, #231304 100%)',
      headerColor: '#FFE6A3',
      seeYouColor: '#FFF0C2',
      plaqueFill: '#FFFDF8',
      plaqueBorder: '#D4AF37',
      innerStroke: '#F4E3B5',
      cornerDot: '#C59A27',
      numColor: '#3A2006',
      labelColor: '#8C5F18',
      dividerColor: 'rgba(212, 175, 55, 0.35)',
    };
  }

  // 3. Burgundy Velvet / Royal Crimson
  if (id.includes('burgundy') || id.includes('velvet') || id.includes('ruby') || id.includes('crimson')) {
    return {
      atmosphereGradient: 'linear-gradient(175deg, #5C1520 0%, #430C15 50%, #2A050B 100%)',
      headerColor: '#FFE8EC',
      seeYouColor: '#FFF0F3',
      plaqueFill: '#FFF8F9',
      plaqueBorder: '#C27581',
      innerStroke: '#ECC5CC',
      cornerDot: '#A84353',
      numColor: '#420913',
      labelColor: '#8A2536',
      dividerColor: 'rgba(194, 117, 129, 0.35)',
    };
  }

  // 4. Royal Sapphire / Midnight Blue
  if (id.includes('royal-wedding') || id.includes('navy') || id.includes('blue') || id.includes('sapphire')) {
    return {
      atmosphereGradient: 'linear-gradient(175deg, #122B4D 0%, #0C1E36 50%, #061120 100%)',
      headerColor: '#E6F0FA',
      seeYouColor: '#F0F6FC',
      plaqueFill: '#F8FAFD',
      plaqueBorder: '#C8A850',
      innerStroke: '#D8E4F2',
      cornerDot: '#3A6296',
      numColor: '#0C203B',
      labelColor: '#2D5585',
      dividerColor: 'rgba(200, 168, 80, 0.35)',
    };
  }

  // 5. Sage Ginkgo / Botanical Olive
  if (isSage || id.includes('sage') || id.includes('ginkgo') || id.includes('olive')) {
    return {
      atmosphereGradient: 'linear-gradient(175deg, #5A6D4F 0%, #45573C 50%, #32402A 100%)',
      headerColor: '#F2F6ED',
      seeYouColor: '#FAFCF7',
      plaqueFill: '#FAFBF7',
      plaqueBorder: '#A2A888',
      innerStroke: '#D4DAC2',
      cornerDot: '#7E8A68',
      numColor: '#222E1A',
      labelColor: '#4A5E3C',
      dividerColor: 'rgba(162, 168, 136, 0.4)',
    };
  }

  // 6. Rose Gold Blush
  if (id.includes('rose-gold') || id.includes('blush')) {
    return {
      atmosphereGradient: 'linear-gradient(175deg, #6E3B46 0%, #542B34 50%, #3B1B22 100%)',
      headerColor: '#FFEAEF',
      seeYouColor: '#FFF2F5',
      plaqueFill: '#FFF8F6',
      plaqueBorder: '#DCA4B0',
      innerStroke: '#ECCFD5',
      cornerDot: '#B86C7D',
      numColor: '#3D1B22',
      labelColor: '#7E414F',
      dividerColor: 'rgba(220, 164, 176, 0.4)',
    };
  }

  // 7. Warm Heirloom Mocha / Pearl Bronze (warm elegant default, no grey!)
  return {
    atmosphereGradient: 'linear-gradient(175deg, #4A3A35 0%, #382B27 50%, #261B18 100%)',
    headerColor: '#FAF2EC',
    seeYouColor: '#FFF7F2',
    plaqueFill: '#FBF8F5',
    plaqueBorder: '#D4AF37',
    innerStroke: '#E8D2C5',
    cornerDot: '#94786E',
    numColor: '#382620',
    labelColor: '#705248',
    dividerColor: 'rgba(212, 175, 55, 0.35)',
  };
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  targetDate,
  className = '',
  themePrimaryColor = '#864e3c',
  isDarkTheme = false,
  isFirefly = false,
  isSage = false,
  templateId = '',
}) => {
  const calculateTimeRemaining = (): TimeRemaining => {
    const dateStr = targetDate.includes('T') ? targetDate : `${targetDate}T10:00:00`;
    const target = new Date(dateStr).getTime();
    const now = new Date().getTime();
    const difference = target - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isPast: false,
    };
  };

  const [time, setTime] = useState<TimeRemaining>(calculateTimeRemaining());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  // Dynamic luxury countdown cartouche with theme-matched colors (no grey fallback!)
  if (isFirefly) {
    const palette = getCountdownPalette(templateId, themePrimaryColor, isSage);

    return (
      <div className={`w-full flex flex-col items-center ${className}`}>
        {/* Atmosphere section matching reference image with theme-matched gradient */}
        <div
          className="relative z-10 w-full max-w-[325px] sm:max-w-md mx-auto rounded-2xl sm:rounded-3xl overflow-hidden py-5 sm:py-7 px-3 sm:px-6 flex flex-col items-center justify-center shadow-lg border backdrop-blur-md select-none"
          style={{
            background: palette.atmosphereGradient,
            borderColor: palette.plaqueBorder,
          }}
        >
          {/* Top Header: "Countdown" in Cormorant Garamond */}
          <h3
            className="font-cormorant text-2xl sm:text-3xl font-bold tracking-[0.08em] text-center mb-3 drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]"
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              color: palette.headerColor,
              textShadow: '0 1px 4px rgba(0,0,0,0.4)',
            }}
          >
            Countdown
          </h3>

          {/* Die-cut Scalloped Cartouche Plaque */}
          <div className="relative w-full max-w-[280px] sm:max-w-[350px] min-h-[72px] sm:min-h-[82px] flex items-center justify-center px-1.5 py-2 drop-shadow-[0_8px_20px_rgba(10,5,10,0.35)]">
            {/* Authentic SVG Die-Cut Scalloped Ticket Cartouche */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 340 80"
              preserveAspectRatio="none"
              fill="none"
            >
              {/* Outer Plaque Body with 4 scalloped lobes and ornamental corner notches */}
              <path
                d="M 22 8 
                   C 38 3, 68 3, 85 8 
                   C 102 3, 132 3, 150 8 
                   C 168 3, 198 3, 215 8 
                   C 232 3, 262 3, 278 8 
                   C 292 8, 312 8, 318 16 
                   C 324 24, 324 32, 328 40 
                   C 324 48, 324 56, 318 64 
                   C 312 72, 292 72, 278 72 
                   C 262 77, 232 77, 215 72 
                   C 198 77, 168 77, 150 72 
                   C 132 77, 102 77, 85 72 
                   C 68 77, 38 77, 22 72 
                   C 8 72, 6 64, 4 56 
                   C 0 48, 0 32, 4 24 
                   C 6 16, 8 8, 22 8 Z"
                fill={palette.plaqueFill}
                stroke={palette.plaqueBorder}
                strokeWidth="1.2"
              />
              {/* Inner debossed hairline */}
              <path
                d="M 24 11 
                   C 39 7, 67 7, 85 11 
                   C 103 7, 131 7, 150 11 
                   C 169 7, 197 7, 215 11 
                   C 233 7, 261 7, 276 11 
                   C 288 11, 306 11, 312 18 
                   C 317 25, 317 32, 321 40 
                   C 317 48, 317 55, 312 62 
                   C 306 69, 288 69, 276 69 
                   C 261 73, 233 73, 215 69 
                   C 197 73, 169 73, 150 69 
                   C 131 73, 103 73, 85 69 
                   C 67 73, 39 73, 24 69 
                   C 12 69, 10 62, 8 55 
                   C 4 48, 4 32, 8 25 
                   C 10 18, 12 11, 24 11 Z"
                fill="none"
                stroke={palette.innerStroke}
                strokeWidth="0.8"
              />
              {/* Subtle ornamental corner dots */}
              <circle cx="16" cy="16" r="1.5" fill={palette.cornerDot} />
              <circle cx="324" cy="16" r="1.5" fill={palette.cornerDot} />
              <circle cx="16" cy="64" r="1.5" fill={palette.cornerDot} />
              <circle cx="324" cy="64" r="1.5" fill={palette.cornerDot} />
            </svg>

            {/* 4 Columns Inside Plaque */}
            <div className="relative z-10 w-full grid grid-cols-4 px-2 py-0.5">
              {/* DAYS */}
              <div
                className="flex flex-col items-center justify-center py-0.5 border-r"
                style={{ borderColor: palette.dividerColor }}
              >
                <span
                  className="font-cormorant text-2xl sm:text-3xl font-semibold tabular-nums leading-none"
                  style={{ color: palette.numColor }}
                >
                  {time.days}
                </span>
                <span
                  className="font-jost text-[8.5px] sm:text-[10px] tracking-[0.2em] uppercase font-bold mt-1.5 leading-none"
                  style={{ color: palette.labelColor }}
                >
                  DAYS
                </span>
              </div>

              {/* HOURS */}
              <div
                className="flex flex-col items-center justify-center py-0.5 border-r"
                style={{ borderColor: palette.dividerColor }}
              >
                <span
                  className="font-cormorant text-2xl sm:text-3xl font-semibold tabular-nums leading-none"
                  style={{ color: palette.numColor }}
                >
                  {String(time.hours).padStart(2, '0')}
                </span>
                <span
                  className="font-jost text-[8.5px] sm:text-[10px] tracking-[0.2em] uppercase font-bold mt-1.5 leading-none"
                  style={{ color: palette.labelColor }}
                >
                  HOURS
                </span>
              </div>

              {/* MINUTES */}
              <div
                className="flex flex-col items-center justify-center py-0.5 border-r"
                style={{ borderColor: palette.dividerColor }}
              >
                <span
                  className="font-cormorant text-2xl sm:text-3xl font-semibold tabular-nums leading-none"
                  style={{ color: palette.numColor }}
                >
                  {String(time.minutes).padStart(2, '0')}
                </span>
                <span
                  className="font-jost text-[8.5px] sm:text-[10px] tracking-[0.2em] uppercase font-bold mt-1.5 leading-none"
                  style={{ color: palette.labelColor }}
                >
                  MINUTES
                </span>
              </div>

              {/* SECONDS */}
              <div className="flex flex-col items-center justify-center py-0.5">
                <span
                  className="font-cormorant text-2xl sm:text-3xl font-semibold tabular-nums leading-none"
                  style={{ color: palette.numColor }}
                >
                  {String(time.seconds).padStart(2, '0')}
                </span>
                <span
                  className="font-jost text-[8.5px] sm:text-[10px] tracking-[0.2em] uppercase font-bold mt-1.5 leading-none"
                  style={{ color: palette.labelColor }}
                >
                  SECONDS
                </span>
              </div>
            </div>
          </div>

          {/* Subtitle: "See you soon!" in Pinyon Script cursive calligraphy */}
          <p
            className="font-pinyon text-2xl sm:text-[30px] text-center mt-3 tracking-wide italic select-none"
            style={{
              fontFamily: '"Pinyon Script", "Alex Brush", cursive',
              color: palette.seeYouColor,
              textShadow: '0 1px 3px rgba(0,0,0,0.45), 0 0 14px rgba(255,245,230,0.25)',
            }}
          >
            See you soon!
          </p>
        </div>
      </div>
    );
  }

  // Classic fallback for other templates with theme-matched colors
  const palette = getCountdownPalette(templateId, themePrimaryColor, isSage);

  return (
    <div className={`flex flex-col items-center my-6 ${className}`}>
      {/* Decorative heart divider */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <span
          className="w-8 h-[1px]"
          style={{ backgroundColor: palette.plaqueBorder, opacity: 0.6 }}
        />
        <Heart
          className="w-2.5 h-2.5 fill-current"
          style={{ color: palette.plaqueBorder }}
        />
        <span
          className="w-8 h-[1px]"
          style={{ backgroundColor: palette.plaqueBorder, opacity: 0.6 }}
        />
      </div>

      {/* 4-Box Row with responsive theme colors */}
      <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-sm w-full px-2">
        {/* DAYS */}
        <div
          className="flex flex-col items-center justify-center rounded-xl p-2.5 sm:p-3.5 shadow-sm border transition-colors"
          style={{
            backgroundColor: isDarkTheme ? 'rgba(0,0,0,0.4)' : palette.plaqueFill,
            borderColor: palette.plaqueBorder,
          }}
        >
          <span
            className="font-playfair text-2xl sm:text-3xl font-bold tabular-nums"
            style={{ color: isDarkTheme ? '#ffd700' : palette.numColor }}
          >
            {String(time.days).padStart(2, '0')}
          </span>
          <span
            className="text-[10px] sm:text-xs tracking-wider font-semibold mt-0.5"
            style={{ color: isDarkTheme ? '#fbe8da' : palette.labelColor }}
          >
            DAYS
          </span>
        </div>

        {/* HOURS */}
        <div
          className="flex flex-col items-center justify-center rounded-xl p-2.5 sm:p-3.5 shadow-sm border transition-colors"
          style={{
            backgroundColor: isDarkTheme ? 'rgba(0,0,0,0.4)' : palette.plaqueFill,
            borderColor: palette.plaqueBorder,
          }}
        >
          <span
            className="font-playfair text-2xl sm:text-3xl font-bold tabular-nums"
            style={{ color: isDarkTheme ? '#ffd700' : palette.numColor }}
          >
            {String(time.hours).padStart(2, '0')}
          </span>
          <span
            className="text-[10px] sm:text-xs tracking-wider font-semibold mt-0.5"
            style={{ color: isDarkTheme ? '#fbe8da' : palette.labelColor }}
          >
            HOURS
          </span>
        </div>

        {/* MINUTES */}
        <div
          className="flex flex-col items-center justify-center rounded-xl p-2.5 sm:p-3.5 shadow-sm border transition-colors"
          style={{
            backgroundColor: isDarkTheme ? 'rgba(0,0,0,0.4)' : palette.plaqueFill,
            borderColor: palette.plaqueBorder,
          }}
        >
          <span
            className="font-playfair text-2xl sm:text-3xl font-bold tabular-nums"
            style={{ color: isDarkTheme ? '#ffd700' : palette.numColor }}
          >
            {String(time.minutes).padStart(2, '0')}
          </span>
          <span
            className="text-[10px] sm:text-xs tracking-wider font-semibold mt-0.5"
            style={{ color: isDarkTheme ? '#fbe8da' : palette.labelColor }}
          >
            MINUTES
          </span>
        </div>

        {/* SECONDS */}
        <div
          className="flex flex-col items-center justify-center rounded-xl p-2.5 sm:p-3.5 shadow-sm border transition-colors"
          style={{
            backgroundColor: isDarkTheme ? 'rgba(0,0,0,0.4)' : palette.plaqueFill,
            borderColor: palette.plaqueBorder,
          }}
        >
          <span
            className="font-playfair text-2xl sm:text-3xl font-bold tabular-nums"
            style={{ color: isDarkTheme ? '#ffd700' : palette.numColor }}
          >
            {String(time.seconds).padStart(2, '0')}
          </span>
          <span
            className="text-[10px] sm:text-xs tracking-wider font-semibold mt-0.5"
            style={{ color: isDarkTheme ? '#fbe8da' : palette.labelColor }}
          >
            SECONDS
          </span>
        </div>
      </div>
    </div>
  );
};
