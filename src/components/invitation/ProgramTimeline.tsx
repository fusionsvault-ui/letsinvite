import React from 'react';
import { Clock } from 'lucide-react';
import { TimelineEvent } from '../../types';

interface ProgramTimelineProps {
  date: string;
  timeline: TimelineEvent[];
  className?: string;
  themePrimaryColor?: string;
  isDarkTheme?: boolean;
  isFirefly?: boolean;
  templateId?: string;
  cardBg?: string;
}

/**
 * Checks if a hex color is dark using standard perceived luminance formula
 */
function isHexColorDark(hex?: string): boolean {
  if (!hex) return false;
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) < 145;
  }
  if (clean.length >= 6) {
    const r = parseInt(clean.substring(0, 2), 16);
    const g = parseInt(clean.substring(2, 4), 16);
    const b = parseInt(clean.substring(4, 6), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) < 145;
  }
  return false;
}

export interface TimelineThemeConfig {
  bgColor: string;
  borderColor: string;
  isDarkBg: boolean;
  titleColor: string;
  subtitleColor: string;
  badgeBg: string;
  badgeBorder: string;
  badgeColor: string;
  timeColor: string;
  eventTitleColor: string;
  eventDescColor: string;
  bulletColor: string;
  bulletRing: string;
  lineColor: string;
  textShadow?: boolean;
  curtainImage?: string;
}

/**
 * Clean open timeline theme without pinching curtains.
 * Curtains are completely removed as requested ("bhallay curtain hata do"),
 * giving the timeline open alignment, wide comfortable padding, and high-contrast typography.
 */
export function getCurtainTheme(
  templateId?: string,
  primaryColor: string = '#864e3c',
  isDarkTheme: boolean = false,
  cardBg?: string
): TimelineThemeConfig {
  const id = templateId?.toLowerCase() || '';
  const p = primaryColor.toLowerCase();

  // 0. Mehfil-e-Milad Ivory Blossom Heirloom
  if (id === 'mehfil-e-milad' || id.includes('milad')) {
    return {
      bgColor: 'rgba(255, 253, 249, 0.94)',
      borderColor: '#C59D58',
      isDarkBg: false,
      titleColor: '#361A29', // Deep royal plum/wine
      subtitleColor: '#876612', // Rich antique gold
      badgeBg: 'rgba(197, 157, 88, 0.15)',
      badgeBorder: 'rgba(197, 157, 88, 0.5)',
      badgeColor: '#876612',
      timeColor: '#876612',
      eventTitleColor: '#361A29',
      eventDescColor: '#56384A',
      bulletColor: '#C59D58',
      bulletRing: '#361A29',
      lineColor: 'rgba(197, 157, 88, 0.45)',
      textShadow: false,
    };
  }

  // 1a. Regal Emerald & Gold Reveal Envelope (Clean ivory stationery)
  if (id === 'regal-emerald-gold-mehndi' || id.includes('reveal')) {
    return {
      bgColor: 'rgba(255, 255, 255, 0.92)',
      borderColor: '#C59D58',
      isDarkBg: false,
      titleColor: '#143821', // Deep imperial emerald
      subtitleColor: '#876612', // Rich antique gold
      badgeBg: 'rgba(197, 157, 88, 0.15)',
      badgeBorder: 'rgba(197, 157, 88, 0.5)',
      badgeColor: '#876612',
      timeColor: '#876612',
      eventTitleColor: '#143821',
      eventDescColor: '#2D5539',
      bulletColor: '#C59D58',
      bulletRing: '#143821',
      lineColor: 'rgba(197, 157, 88, 0.5)',
      textShadow: false,
    };
  }

  // 1b. Festive Emerald Mehndi Backdrop (Dark green with lanterns)
  if (
    id.includes('mehendi') ||
    id.includes('mehndi') ||
    id === 'luxury-mehendi-backdrop'
  ) {
    return {
      bgColor: 'rgba(6, 35, 23, 0.78)',
      borderColor: 'rgba(245, 208, 97, 0.5)',
      isDarkBg: true,
      titleColor: '#FFE68C', // Warm luminous gold
      subtitleColor: '#F5D061', // Festive wedding gold
      badgeBg: 'rgba(0, 20, 10, 0.75)',
      badgeBorder: 'rgba(245, 208, 97, 0.6)',
      badgeColor: '#FFE68C',
      timeColor: '#FFE68C', // Radiant gold
      eventTitleColor: '#FFFDF5', // Crisp white-gold
      eventDescColor: '#E8D7B0', // Warm champagne gold
      bulletColor: '#F5D061',
      bulletRing: '#FFE68C',
      lineColor: 'rgba(245, 208, 97, 0.5)',
      textShadow: true,
    };
  }

  // 2. Traditional Nikah & Barat Heritage / Royal Arch
  if (
    id.includes('nikah') ||
    id.includes('heritage') ||
    id.includes('barat') ||
    id.includes('pakistani-wedding')
  ) {
    return {
      bgColor: 'rgba(247, 244, 237, 0.9)',
      borderColor: '#C59D58',
      isDarkBg: false,
      titleColor: '#143821', // Deep imperial emerald
      subtitleColor: '#876612', // Rich antique gold
      badgeBg: 'rgba(197, 157, 88, 0.15)',
      badgeBorder: 'rgba(197, 157, 88, 0.5)',
      badgeColor: '#876612',
      timeColor: '#876612',
      eventTitleColor: '#143821',
      eventDescColor: '#2D5539',
      bulletColor: '#C59D58',
      bulletRing: '#143821',
      lineColor: 'rgba(197, 157, 88, 0.45)',
    };
  }

  // 3. Burgundy Velvet Royal Heritage
  if (id.includes('burgundy') || id.includes('velvet') || p.startsWith('#a3') || p.startsWith('#7a')) {
    return {
      bgColor: 'rgba(28, 8, 10, 0.75)',
      borderColor: 'rgba(212, 175, 55, 0.45)',
      isDarkBg: true,
      titleColor: '#FFE68C',
      subtitleColor: '#F5D061',
      badgeBg: 'rgba(0, 0, 0, 0.55)',
      badgeBorder: 'rgba(212, 175, 55, 0.5)',
      badgeColor: '#FFE68C',
      timeColor: '#FFE68C',
      eventTitleColor: '#FFF8F0',
      eventDescColor: '#EAD5CB',
      bulletColor: '#F5D061',
      bulletRing: '#FFE68C',
      lineColor: 'rgba(245, 208, 97, 0.4)',
      textShadow: true,
    };
  }

  // 4. Royal Sapphire / Midnight Blue
  if (id.includes('royal-wedding') || id.includes('blue') || id.includes('sapphire') || id.includes('midnight')) {
    return {
      bgColor: 'rgba(9, 21, 38, 0.75)',
      borderColor: 'rgba(232, 207, 153, 0.45)',
      isDarkBg: true,
      titleColor: '#FFE68C',
      subtitleColor: '#E8CF99',
      badgeBg: 'rgba(0, 0, 0, 0.55)',
      badgeBorder: 'rgba(232, 207, 153, 0.5)',
      badgeColor: '#FFE68C',
      timeColor: '#FFE68C',
      eventTitleColor: '#FFFDF8',
      eventDescColor: '#D3DFEE',
      bulletColor: '#E8CF99',
      bulletRing: '#FFE68C',
      lineColor: 'rgba(232, 207, 153, 0.4)',
      textShadow: true,
    };
  }

  // 5. Sage Ginkgo Heirloom
  if (id.includes('ginkgo') || p === '#2d3828' || p === '#2b3526') {
    return {
      bgColor: 'rgba(248, 250, 244, 0.92)',
      borderColor: '#B8C0A6',
      isDarkBg: false,
      titleColor: '#2D3828',
      subtitleColor: '#505E47',
      badgeBg: '#EDF1E6',
      badgeBorder: '#B8C0A6',
      badgeColor: '#2D3828',
      timeColor: '#2D3828',
      eventTitleColor: '#2D3828',
      eventDescColor: '#4A5844',
      bulletColor: '#505E47',
      bulletRing: '#B8C0A6',
      lineColor: 'rgba(80, 94, 71, 0.35)',
    };
  }

  // 6. Palace Gold / Amber
  if (id.includes('palace') || id.includes('gate') || id.includes('gold') || p === '#dfc285') {
    const isDark = isDarkTheme || isHexColorDark(cardBg);
    return {
      bgColor: isDark ? 'rgba(25, 20, 22, 0.75)' : 'rgba(250, 246, 238, 0.92)',
      borderColor: '#DFC285',
      isDarkBg: isDark,
      titleColor: isDark ? '#FFE68C' : '#3F2506',
      subtitleColor: isDark ? '#DFC285' : '#704410',
      badgeBg: isDark ? 'rgba(0,0,0,0.5)' : '#F5ECE0',
      badgeBorder: '#DFC285',
      badgeColor: isDark ? '#FFE68C' : '#3F2506',
      timeColor: isDark ? '#FFE68C' : '#3F2506',
      eventTitleColor: isDark ? '#FDFAF5' : '#3F2506',
      eventDescColor: isDark ? '#E2D5CC' : '#5C3A10',
      bulletColor: isDark ? '#DFC285' : '#8C5A1C',
      bulletRing: isDark ? '#FFE68C' : '#DFC285',
      lineColor: isDark ? 'rgba(223, 194, 133, 0.4)' : 'rgba(69, 42, 8, 0.3)',
      textShadow: isDark,
    };
  }

  // 6a. Midnight Navy & Moonlight Heirloom
  if (id === 'midnight-moonlight-heirloom' || id.includes('midnight')) {
    return {
      bgColor: 'rgba(9, 26, 48, 0.82)',
      borderColor: 'rgba(232, 201, 139, 0.45)',
      isDarkBg: true,
      titleColor: '#FFF6E5',
      subtitleColor: '#F6D68A',
      badgeBg: 'rgba(7, 20, 38, 0.82)',
      badgeBorder: 'rgba(232, 201, 139, 0.55)',
      badgeColor: '#F6D68A',
      timeColor: '#F6D68A',
      eventTitleColor: '#FFF6E5',
      eventDescColor: '#F5E6D3',
      bulletColor: '#E8C98B',
      bulletRing: '#FFF6E5',
      lineColor: 'rgba(232, 201, 139, 0.42)',
      textShadow: true,
    };
  }

  // 6b. Maroon Velvet & Moonlight Heirloom
  if (id === 'maroon-moonlight-heirloom' || id.includes('maroon') || id.includes('moonlight')) {
    return {
      bgColor: 'rgba(46, 11, 20, 0.82)',
      borderColor: 'rgba(232, 201, 139, 0.45)',
      isDarkBg: true,
      titleColor: '#FFF6E5',
      subtitleColor: '#F6D68A',
      badgeBg: 'rgba(34, 7, 14, 0.82)',
      badgeBorder: 'rgba(232, 201, 139, 0.55)',
      badgeColor: '#F6D68A',
      timeColor: '#F6D68A',
      eventTitleColor: '#FFF6E5',
      eventDescColor: '#F5E6D3',
      bulletColor: '#E8C98B',
      bulletRing: '#FFF6E5',
      lineColor: 'rgba(232, 201, 139, 0.42)',
      textShadow: true,
    };
  }

  // 7. Classic Pearl & Organza Ribbon Heirloom
  if (id.includes('pearl') || id.includes('firefly') || id === 'firefly-classic-pearl') {
    return {
      bgColor: 'rgba(255, 253, 250, 0.95)',
      borderColor: '#D8C6CF',
      isDarkBg: false,
      titleColor: '#48283A',
      subtitleColor: '#8C5A72',
      badgeBg: 'rgba(197, 168, 128, 0.16)',
      badgeBorder: 'rgba(197, 168, 128, 0.65)',
      badgeColor: '#48283A',
      timeColor: '#48283A',
      eventTitleColor: '#48283A',
      eventDescColor: '#5E4856',
      bulletColor: '#C5A880',
      bulletRing: '#48283A',
      lineColor: 'rgba(197, 168, 128, 0.45)',
      textShadow: false,
    };
  }

  // 8. Classic / Heirloom Mauve (Default Fallback)
  const isDark = isDarkTheme || isHexColorDark(cardBg);
  return {
    bgColor: isDark ? 'rgba(22, 16, 20, 0.75)' : 'rgba(250, 246, 248, 0.92)',
    borderColor: isDark ? '#8A6E7B' : '#D6C6CF',
    isDarkBg: isDark,
    titleColor: isDark ? '#FFF8EB' : '#3F343C',
    subtitleColor: isDark ? '#FFDF9E' : '#6F5E6A',
    badgeBg: isDark ? 'rgba(0,0,0,0.5)' : '#F3EBF0',
    badgeBorder: isDark ? '#8A6E7B' : '#D6C6CF',
    badgeColor: isDark ? '#FFE68C' : '#3F343C',
    timeColor: isDark ? '#FFE68C' : '#3F343C',
    eventTitleColor: isDark ? '#FFFDF9' : '#3F343C',
    eventDescColor: isDark ? '#EADBC8' : '#5A4A55',
    bulletColor: isDark ? '#FFD700' : '#6F5E6A',
    bulletRing: isDark ? '#FFE68C' : '#D6C6CF',
    lineColor: isDark ? 'rgba(255, 223, 158, 0.45)' : 'rgba(111, 94, 106, 0.35)',
    textShadow: isDark,
  };
}

export const ProgramTimeline: React.FC<ProgramTimelineProps> = ({
  date,
  timeline,
  className = '',
  themePrimaryColor = '#864e3c',
  isDarkTheme = false,
  templateId = '',
  cardBg,
}) => {
  const formattedDate = new Date(date)
    .toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
    .toUpperCase();

  const theme = getCurtainTheme(templateId, themePrimaryColor, isDarkTheme, cardBg);
  const isPearlHeirloom =
    templateId.includes('pearl') ||
    templateId.includes('firefly') ||
    templateId === 'maroon-moonlight-heirloom' ||
    templateId === 'midnight-moonlight-heirloom' ||
    templateId.includes('maroon') ||
    templateId.includes('midnight');
  const isMehendiBackdrop =
    templateId === 'luxury-mehendi-backdrop' ||
    templateId.includes('mehendi') ||
    templateId.includes('mehndi');
  const isMilad = templateId === 'mehfil-e-milad' || templateId.includes('milad');

  // If timeline has more than 5 events on other templates, split into 2 clean cards
  const shouldSplit = !isPearlHeirloom && !isMehendiBackdrop && !isMilad && timeline.length > 5;
  const mid = Math.ceil(timeline.length / 2);
  const groups = shouldSplit
    ? [
        {
          title: 'The Ceremony',
          subtitle: isMilad ? 'Milad Ceremony' : isMehendiBackdrop ? 'Mehndi Ceremony' : 'Wedding Ceremony',
          dateBadge: isMilad ? 'THURSDAY, DECEMBER 17, 2026' : isMehendiBackdrop ? 'FRIDAY, DECEMBER 18, 2026' : formattedDate,
          events: timeline.slice(0, mid),
        },
        {
          title: 'The Reception',
          subtitle: 'Banquet & Celebrations',
          dateBadge: 'RECEPTION & RUKHSATI',
          events: timeline.slice(mid),
        },
      ]
    : [
        {
          title: isMilad ? 'Milad Ceremony' : isMehendiBackdrop ? 'Mehndi Ceremony' : 'Wedding Ceremony',
          subtitle: isMilad ? 'Program & Timeline' : 'Program & Timings',
          dateBadge: isMilad
            ? 'THURSDAY, DECEMBER 17, 2026'
            : isMehendiBackdrop
            ? 'FRIDAY, DECEMBER 18, 2026'
            : isPearlHeirloom
            ? 'SUNDAY, DECEMBER 20, 2026'
            : formattedDate,
          events: timeline,
        },
      ];

  return (
    <div className={`w-full flex flex-col items-center gap-6 my-2 ${className}`}>
      {groups.map((group, groupIdx) => (
        <div
          key={groupIdx}
          className="relative overflow-hidden w-full max-w-[325px] sm:max-w-md mx-auto rounded-2xl sm:rounded-3xl p-4 sm:p-7 flex flex-col items-center justify-start text-center select-none shadow-lg border backdrop-blur-md transition-all duration-300"
          style={{
            backgroundColor: theme.bgColor,
            borderColor: theme.borderColor,
          }}
        >
          {/* Header Titles */}
          <h3
            className="font-cormorant text-2xl sm:text-3xl font-bold tracking-wider"
            style={{
              color: theme.titleColor,
              textShadow: theme.textShadow
                ? '0 2px 8px rgba(0,0,0,0.85), 0 0 10px rgba(245,208,97,0.35)'
                : undefined,
            }}
          >
            {group.title}
          </h3>

          <p
            className="font-pinyon text-2xl sm:text-3xl -mt-1 mb-2 font-normal"
            style={{
              color: theme.subtitleColor,
              textShadow: theme.textShadow ? '0 1px 4px rgba(0,0,0,0.8)' : undefined,
            }}
          >
            {group.subtitle}
          </p>

          {/* Date / Session Badge */}
          {group.dateBadge && (
            <div
              className="px-3.5 py-1 rounded-full border text-[10px] sm:text-[11px] tracking-[0.22em] uppercase font-bold shadow-sm mb-5"
              style={{
                backgroundColor: theme.badgeBg,
                borderColor: theme.badgeBorder,
                color: theme.badgeColor,
                textShadow: theme.textShadow ? '0 1px 2px rgba(0,0,0,0.8)' : undefined,
              }}
            >
              {group.dateBadge}
            </div>
          )}

          {/* -------------------------------------------------------------------------
              Vertical Timeline Events:
              Dedicated spine with mathematically centered glowing bullets and text safe bounds
             ------------------------------------------------------------------------- */}
          <div className="relative w-full text-left my-2">
            {/* Spine Line */}
            <div
              className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] rounded-full pointer-events-none"
              style={{ backgroundColor: theme.lineColor }}
            />

            <div className="space-y-6 sm:space-y-7 pl-7 sm:pl-9">
              {group.events.map((event) => (
                <div key={event.id} className="relative">
                  {/* Glowing Bullet Dot centered exactly on the spine */}
                  <div
                    className="absolute -left-[21px] sm:-left-[25px] top-1.5 w-3 h-3 rounded-full shadow-md z-10"
                    style={{
                      backgroundColor: theme.bulletColor,
                      boxShadow: theme.textShadow
                        ? `0 0 8px ${theme.bulletColor}, 0 0 2px #fff`
                        : undefined,
                      border: `2px solid ${theme.bulletRing}`,
                    }}
                  />

                  {/* Elegant High-Contrast Time Badge */}
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border text-[11px] sm:text-xs font-cinzel font-bold tracking-[0.16em] uppercase shadow-xs select-none"
                      style={{
                        backgroundColor: theme.badgeBg,
                        borderColor: theme.badgeBorder,
                        color: theme.timeColor,
                        textShadow: theme.textShadow ? '0 1px 2px rgba(0,0,0,0.8)' : undefined,
                      }}
                    >
                      <Clock className="w-3 h-3 shrink-0 opacity-80" />
                      <span>{event.time}</span>
                    </span>
                  </div>

                  {/* Event Title */}
                  <h4
                    className="font-cormorant text-lg sm:text-xl font-bold leading-snug break-words tracking-wide"
                    style={{
                      color: theme.eventTitleColor,
                      textShadow: theme.textShadow ? '0 1px 4px rgba(0,0,0,0.8)' : undefined,
                    }}
                  >
                    {event.title}
                  </h4>

                  {/* Event Description */}
                  {event.description && (
                    <p
                      className="font-jost text-xs sm:text-sm leading-relaxed mt-1 break-words opacity-90"
                      style={{
                        color: theme.eventDescColor,
                        textShadow: theme.textShadow ? '0 1px 3px rgba(0,0,0,0.8)' : undefined,
                      }}
                    >
                      {event.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
