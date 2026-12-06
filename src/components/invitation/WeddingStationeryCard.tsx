import React, { useState } from 'react';
import {
  Heart,
  Sparkles,
  MapPin,
  Calendar,
  ExternalLink,
  Share2,
} from 'lucide-react';
import { InvitationData, InvitationTemplate } from '../../types';
import { ScratchCard } from './ScratchCard';
import { CountdownTimer } from './CountdownTimer';
import { ProgramTimeline } from './ProgramTimeline';
import { GallerySlider } from './GallerySlider';
import { RSVPModal } from './RSVPModal';
import { GoogleMapThumbnail } from './GoogleMapThumbnail';
import {
  getWhatsAppShareLink,
  generateShareUrl,
  copyTextToClipboard,
  getShortSlugForTemplate,
  getStudioWhatsAppUrl,
} from '../../utils/share';

interface WeddingStationeryCardProps {
  invitation: InvitationData;
  template: InvitationTemplate;
  onUseTemplate?: (templateId: string) => void;
  className?: string;
}

// Symmetrical Floral & Leaf Divider SVG
const FloralLeafDivider: React.FC<{ color: string }> = ({ color }) => (
  <div className="w-full flex items-center justify-center gap-3 my-6 select-none opacity-90">
    <div className="flex-1 max-w-[100px] sm:max-w-[140px] h-[1px]" style={{ backgroundColor: color }} />
    <svg className="w-20 h-6 shrink-0" viewBox="0 0 100 30" fill="none">
      <circle cx="50" cy="15" r="4" fill={color} />
      <circle cx="50" cy="9" r="2.5" fill={color} opacity="0.8" />
      <circle cx="50" cy="21" r="2.5" fill={color} opacity="0.8" />
      <circle cx="44" cy="15" r="2.5" fill={color} opacity="0.8" />
      <circle cx="56" cy="15" r="2.5" fill={color} opacity="0.8" />
      <path
        d="M40 15 C 32 10, 24 18, 15 15 C 22 13, 28 8, 32 13"
        fill={color}
        opacity="0.85"
      />
      <circle cx="22" cy="11" r="1.5" fill={color} />
      <path
        d="M60 15 C 68 10, 76 18, 85 15 C 78 13, 72 8, 68 13"
        fill={color}
        opacity="0.85"
      />
      <circle cx="78" cy="11" r="1.5" fill={color} />
    </svg>
    <div className="flex-1 max-w-[100px] sm:max-w-[140px] h-[1px]" style={{ backgroundColor: color }} />
  </div>
);

// Authentic uploaded stationery divider
const StationeryDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`w-full flex justify-center items-center my-6 select-none ${className}`}>
    <img
      src="/assets/stationery/divider.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      loading="lazy"
      width={240}
      height={36}
      className="w-[55%] max-w-[240px] h-auto max-h-[36px] object-cover object-bottom pointer-events-none select-none"
      style={{
        filter: 'drop-shadow(0 6px 10px rgba(60,45,55,0.18))',
      }}
    />
  </div>
);

// Helper to determine bespoke seal styling per template palette
function getSealPalette(templateId: string, primaryColor: string, goldColor: string) {
  const id = templateId.toLowerCase();

  // 0a. Midnight Navy & Moonlight Heirloom
  if (id === 'midnight-moonlight-heirloom' || id.includes('midnight')) {
    return {
      waxGradient: 'radial-gradient(ellipse at 35% 30%, #1F4475 0%, #0F2544 55%, #071326 100%)',
      waxBorder: '#E8C98B',
      innerRingBorder: 'rgba(246, 214, 138, 0.85)',
      monogramColor: '#FFF6E5',
      accentColor: '#F6D68A',
      ribbonStroke: '#D4AF6A',
      ribbonStart: '#FFFDF7',
      ribbonMid: '#F5E8D5',
      ribbonEnd: '#E8D5B8',
    };
  }

  // 0b. Maroon Velvet & Moonlight Heirloom
  if (id.includes('maroon') || id.includes('moonlight')) {
    return {
      waxGradient: 'radial-gradient(ellipse at 35% 30%, #6D2133 0%, #4A1420 55%, #26070E 100%)',
      waxBorder: '#E8C98B',
      innerRingBorder: 'rgba(246, 214, 138, 0.85)',
      monogramColor: '#FFF6E5',
      accentColor: '#F6D68A',
      ribbonStroke: '#D4AF6A',
      ribbonStart: '#FFFDF7',
      ribbonMid: '#F5E8D5',
      ribbonEnd: '#E8D5B8',
    };
  }

  // 0. Mehfil-e-Milad Ivory Blossom Heirloom
  if (id.includes('milad')) {
    return {
      waxGradient: 'radial-gradient(ellipse at 35% 30%, #5E2938 0%, #421B27 55%, #240C15 100%)',
      waxBorder: '#7A3649',
      innerRingBorder: 'rgba(212, 175, 55, 0.85)',
      monogramColor: '#FFF5EC',
      accentColor: '#D4AF37',
      ribbonStroke: '#C59D58',
      ribbonStart: '#ffffff',
      ribbonMid: '#FDF7F4',
      ribbonEnd: '#EFE3DC',
    };
  }

  // 1. Sage Ginkgo
  if (id.includes('ginkgo')) {
    return {
      waxGradient: 'radial-gradient(ellipse at 35% 30%, #46553F 0%, #303D2A 55%, #1B2416 100%)',
      waxBorder: '#5F7255',
      innerRingBorder: 'rgba(212, 175, 55, 0.75)',
      monogramColor: '#F5F7EC',
      accentColor: '#D4AF37',
      ribbonStroke: '#A8B89C',
      ribbonStart: '#ffffff',
      ribbonMid: '#EEF2E6',
      ribbonEnd: '#D8E2CE',
    };
  }

  // 2. Emerald Mehndi / Nikah
  if (id.includes('mehendi') || id.includes('mehndi') || id.includes('nikah') || id.includes('heritage')) {
    return {
      waxGradient: 'radial-gradient(ellipse at 35% 30%, #1A5438 0%, #0F3E27 55%, #072416 100%)',
      waxBorder: '#2A7350',
      innerRingBorder: 'rgba(212, 175, 55, 0.85)',
      monogramColor: '#FFF4D6',
      accentColor: '#FFD700',
      ribbonStroke: '#7DB395',
      ribbonStart: '#ffffff',
      ribbonMid: '#E8F3ED',
      ribbonEnd: '#CFE6D9',
    };
  }

  // 3. Burgundy Velvet
  if (id.includes('burgundy') || id.includes('velvet')) {
    return {
      waxGradient: 'radial-gradient(ellipse at 35% 30%, #7A1D28 0%, #540D16 55%, #2B050B 100%)',
      waxBorder: '#8F2633',
      innerRingBorder: 'rgba(240, 203, 146, 0.85)',
      monogramColor: '#FFF2DB',
      accentColor: '#F0CB92',
      ribbonStroke: '#C27581',
      ribbonStart: '#ffffff',
      ribbonMid: '#FCEEF0',
      ribbonEnd: '#F2D3D8',
    };
  }

  // 4. Royal Sapphire Midnight Blue
  if (id.includes('royal-wedding') || id.includes('blue') || id.includes('sapphire')) {
    return {
      waxGradient: 'radial-gradient(ellipse at 35% 30%, #1A365D 0%, #0F2342 55%, #081426 100%)',
      waxBorder: '#2E5285',
      innerRingBorder: 'rgba(232, 207, 153, 0.85)',
      monogramColor: '#FFF6E8',
      accentColor: '#E8CF99',
      ribbonStroke: '#6B8EBF',
      ribbonStart: '#ffffff',
      ribbonMid: '#EDF3FC',
      ribbonEnd: '#D4E2F5',
    };
  }

  // 5. Palace Gold / Amber
  if (id.includes('palace') || id.includes('gate') || id.includes('gold')) {
    return {
      waxGradient: 'radial-gradient(ellipse at 35% 30%, #A67C38 0%, #7A5720 55%, #452F0C 100%)',
      waxBorder: '#BF9249',
      innerRingBorder: 'rgba(255, 223, 158, 0.85)',
      monogramColor: '#FFF8E7',
      accentColor: '#FFD700',
      ribbonStroke: '#CBB281',
      ribbonStart: '#ffffff',
      ribbonMid: '#FAF4E8',
      ribbonEnd: '#EFE2C5',
    };
  }

  // 6. Rose Gold / Blush
  if (id.includes('rose-gold') || id.includes('blush')) {
    return {
      waxGradient: 'radial-gradient(ellipse at 35% 30%, #9E4559 0%, #75293A 55%, #47121E 100%)',
      waxBorder: '#B8586E',
      innerRingBorder: 'rgba(232, 207, 153, 0.85)',
      monogramColor: '#FFF0F3',
      accentColor: '#FFD700',
      ribbonStroke: '#CCA1AE',
      ribbonStart: '#ffffff',
      ribbonMid: '#FDF0F3',
      ribbonEnd: '#F7DDE3',
    };
  }

  // 7. Classic Pearl / Mauve (Default Heirloom)
  return {
    waxGradient: 'radial-gradient(ellipse at 35% 30%, #AF4D67 0%, #7D3045 55%, #4A1524 100%)',
    waxBorder: '#A34B62',
    innerRingBorder: 'rgba(255, 215, 0, 0.75)',
    monogramColor: '#F7E3BA',
    accentColor: '#FFD700',
    ribbonStroke: '#C99AAB',
    ribbonStart: '#ffffff',
    ribbonMid: '#FAEDF1',
    ribbonEnd: '#EED3DC',
  };
}

// Authentic Oval Wax Seal & Ribbon Bow Monogram with Dynamic Color Adjustment
const WaxSealRibbonEmblem: React.FC<{
  groomInitial: string;
  brideInitial: string;
  calligraphyFontClass: string;
  templateId: string;
  primaryColor: string;
  goldColor: string;
}> = ({ groomInitial, brideInitial, calligraphyFontClass, templateId, primaryColor, goldColor }) => {
  const seal = getSealPalette(templateId, primaryColor, goldColor);

  return (
    <div className="relative flex flex-col items-center justify-center my-4 select-none">
      {/* Translucent Organza Ribbon Bow SVG */}
      <svg className="w-48 sm:w-60 h-20 drop-shadow-md pointer-events-none" viewBox="0 0 200 80" fill="none">
        <defs>
          <linearGradient id={`ribbonGrad-${templateId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={seal.ribbonStart} stopOpacity="0.95" />
            <stop offset="40%" stopColor={seal.ribbonMid} stopOpacity="0.88" />
            <stop offset="100%" stopColor={seal.ribbonEnd} stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path
          d="M 100 32 C 68 8, 20 12, 28 42 C 32 54, 70 45, 100 36 Z"
          fill={`url(#ribbonGrad-${templateId})`}
          stroke={seal.ribbonStroke}
          strokeWidth="1"
        />
        <path
          d="M 100 32 C 132 8, 180 12, 172 42 C 168 54, 130 45, 100 36 Z"
          fill={`url(#ribbonGrad-${templateId})`}
          stroke={seal.ribbonStroke}
          strokeWidth="1"
        />
        <path
          d="M 94 36 C 80 54, 60 62, 38 76 C 52 70, 70 68, 88 42 Z"
          fill={`url(#ribbonGrad-${templateId})`}
          stroke={seal.ribbonStroke}
          strokeWidth="0.8"
        />
        <path
          d="M 106 36 C 120 54, 140 62, 162 76 C 148 70, 130 68, 112 42 Z"
          fill={`url(#ribbonGrad-${templateId})`}
          stroke={seal.ribbonStroke}
          strokeWidth="0.8"
        />
      </svg>

      {/* Dimensional Wax Seal Button Stamped in Center */}
      <div className="relative -mt-12 z-10">
        <div
          className="w-18 h-22 sm:w-22 sm:h-26 rounded-[45%] flex flex-col items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.35),inset_0_2px_6px_rgba(255,255,255,0.5),inset_0_-4px_8px_rgba(0,0,0,0.5)] border-2"
          style={{
            background: seal.waxGradient,
            borderColor: seal.waxBorder,
          }}
        >
          {/* Inner Oval Stamped Ring with Monogram */}
          <div
            className="w-14 h-18 sm:w-17 sm:h-21 rounded-[44%] border flex flex-col items-center justify-center shadow-inner px-1"
            style={{ borderColor: seal.innerRingBorder }}
          >
            <div className="flex items-center gap-0.5 drop-shadow-[0_2px_3px_rgba(0,0,0,0.8)]">
              <span
                className={`${calligraphyFontClass} text-2xl sm:text-3xl font-bold`}
                style={{ color: seal.monogramColor }}
              >
                {groomInitial}
              </span>
              <span
                className="font-script text-xs sm:text-sm italic mx-0.5"
                style={{ color: seal.accentColor }}
              >
                &amp;
              </span>
              <span
                className={`${calligraphyFontClass} text-2xl sm:text-3xl font-bold`}
                style={{ color: seal.monogramColor }}
              >
                {brideInitial}
              </span>
            </div>
            <Sparkles className="w-2.5 h-2.5 -mt-0.5" style={{ color: seal.accentColor }} />
          </div>
        </div>
      </div>
    </div>
  );
};

interface SideBorderTheme {
  leftBorderSrc: string;
  rightBorderSrc: string;
  cardBg: string;
  widthClass: string;
  opacity: number;
}

export function getTemplateSideBorderTheme(templateId?: string, fallbackCardBg?: string): SideBorderTheme {
  const id = templateId?.toLowerCase() || '';

  // 0. Mehfil-e-Milad Ivory Blossom Heirloom (Uses cherry blossom & gold arch side borders from last frame)
  if (id === 'mehfil-e-milad' || id.includes('milad')) {
    return {
      leftBorderSrc: '/assets/stationery/milad-border-left.jpg',
      rightBorderSrc: '/assets/stationery/milad-border-right.jpg',
      cardBg: '#FFFDF9',
      widthClass: 'w-14 sm:w-20',
      opacity: 0.94,
    };
  }

  // 1a. Regal Emerald & Gold Reveal (Envelope animation design - uses its own reveal frame!)
  if (id === 'regal-emerald-gold-mehndi' || id.includes('reveal')) {
    return {
      leftBorderSrc: '/assets/stationery/reveal-border-left.png',
      rightBorderSrc: '/assets/stationery/reveal-border-right.png',
      cardBg: '#f7f4ed',
      widthClass: 'w-12 sm:w-16',
      opacity: 0.92,
    };
  }

  // 1b. Emerald Backdrop with Lanterns (Lanterns ONLY on luxury-mehendi-backdrop!)
  if (id === 'luxury-mehendi-backdrop' || id.includes('backdrop') || id.includes('mehendi') || id.includes('mehndi')) {
    return {
      leftBorderSrc: '/assets/stationery/lantern-border-left.png',
      rightBorderSrc: '/assets/stationery/lantern-border-right.png',
      cardBg: '#083e2c',
      widthClass: 'w-14 sm:w-20',
      opacity: 0.95,
    };
  }

  // 2. Sage Ginkgo Heirloom
  if (id.includes('ginkgo') || id.includes('silk-veil')) {
    return {
      leftBorderSrc: '/assets/stationery/ginkgo-border-left.png',
      rightBorderSrc: '/assets/stationery/ginkgo-border-right.png',
      cardBg: '#F8FAF4',
      widthClass: 'w-12 sm:w-16',
      opacity: 0.85,
    };
  }

  // 3a. Midnight Navy & Moonlight Heirloom (Uses midnight moonlight floral artwork directly behind all boxes!)
  if (id === 'midnight-moonlight-heirloom' || id.includes('midnight')) {
    return {
      leftBorderSrc: '',
      rightBorderSrc: '',
      cardBg: '#0B1F38',
      widthClass: 'w-0',
      opacity: 0,
    };
  }

  // 3b. Maroon Velvet & Moonlight Heirloom (Uses floral vine side borders from last frame + moonlight top backdrop!)
  if (id === 'maroon-moonlight-heirloom' || id.includes('maroon') || id.includes('moonlight')) {
    return {
      leftBorderSrc: '/assets/stationery/maroon-border-left.jpg',
      rightBorderSrc: '/assets/stationery/maroon-border-right.jpg',
      cardBg: '#381018',
      widthClass: 'w-14 sm:w-20',
      opacity: 0.96,
    };
  }

  // 3. Classic Pearl & Organza Ribbon Heirloom (Uses authentic wedding background photo behind all boxes!)
  if (id === 'firefly-classic-pearl' || id.includes('pearl') || id.includes('firefly')) {
    return {
      leftBorderSrc: '',
      rightBorderSrc: '',
      cardBg: '#FCF8FA',
      widthClass: 'w-0',
      opacity: 0,
    };
  }

  // 4. Burgundy Velvet Royal Heritage
  if (id.includes('burgundy') || id.includes('velvet')) {
    return {
      leftBorderSrc: '/assets/stationery/velvet-border-left.png',
      rightBorderSrc: '/assets/stationery/velvet-border-right.png',
      cardBg: '#1C080A',
      widthClass: 'w-14 sm:w-18',
      opacity: 0.85,
    };
  }

  // 5. Pakistani Wedding Heritage / Sacred Nikah
  if (id.includes('heritage') || id.includes('nikah') || id.includes('pakistani')) {
    return {
      leftBorderSrc: '/assets/stationery/heritage-border-left.png',
      rightBorderSrc: '/assets/stationery/heritage-border-right.png',
      cardBg: '#F7F6F0',
      widthClass: 'w-14 sm:w-18',
      opacity: 0.85,
    };
  }

  // 6. Palace Gates & Amber Gold
  if (id.includes('palace') || id.includes('gate') || id.includes('gold') || id.includes('amber')) {
    return {
      leftBorderSrc: '/assets/stationery/palace-border-left.png',
      rightBorderSrc: '/assets/stationery/palace-border-right.png',
      cardBg: '#191416',
      widthClass: 'w-14 sm:w-18',
      opacity: 0.85,
    };
  }

  // 7. Rose Gold Blush Royal
  if (id.includes('rose-gold') || id.includes('blush')) {
    return {
      leftBorderSrc: '/assets/stationery/rosegold-border-left.png',
      rightBorderSrc: '/assets/stationery/rosegold-border-right.png',
      cardBg: '#FDF7F4',
      widthClass: 'w-12 sm:w-16',
      opacity: 0.85,
    };
  }

  // Fallback default
  return {
    leftBorderSrc: '/assets/stationery/pearl-border-left.png',
    rightBorderSrc: '/assets/stationery/pearl-border-right.png',
    cardBg: fallbackCardBg || '#FCF8FA',
    widthClass: 'w-12 sm:w-16',
    opacity: 0.75,
  };
}

export const WeddingStationeryCard: React.FC<WeddingStationeryCardProps> = ({
  invitation,
  template,
  onUseTemplate,
  className = '',
}) => {
  const [isRSVPOpen, setIsRSVPOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const shareUrl = generateShareUrl({ ...invitation, templateId: template.id });
  const shortSlug = getShortSlugForTemplate(template.id);
  const whatsappUrl = getWhatsAppShareLink(invitation, shareUrl);

  const handleCopyLink = async () => {
    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const borderTheme = getTemplateSideBorderTheme(template.id);

  const isMehndiEnvelope =
    template.id === 'regal-emerald-gold-mehndi' ||
    template.id.includes('reveal');

  const isMehndiBackdrop =
    !isMehndiEnvelope &&
    (template.id === 'luxury-mehendi-backdrop' ||
      template.id.includes('backdrop') ||
      template.id.includes('mehendi') ||
      template.id.includes('mehndi') ||
      template.motif === 'mehendi');

  const isMehndi = isMehndiBackdrop;
  const isMilad = template.id === 'mehfil-e-milad' || template.id.includes('milad');
  const isPearlHeirloom = template.id === 'firefly-classic-pearl';
  const isMaroonMoonlight = template.id === 'maroon-moonlight-heirloom';
  const isMidnightMoonlight = template.id === 'midnight-moonlight-heirloom';
  const isMoonlightHeirloom = isMaroonMoonlight || isMidnightMoonlight;
  const isWeddingHeirloom = isPearlHeirloom || isMoonlightHeirloom;

  const isDarkTheme =
    isMoonlightHeirloom ||
    (!isMehndiEnvelope &&
      !isMilad &&
      (template.themeColors.background.startsWith('#1') ||
        template.themeColors.background.startsWith('#2') ||
        template.themeColors.background.startsWith('#0')));

  const isLightCard =
    !isMoonlightHeirloom &&
    (isMehndiEnvelope ||
      isMilad ||
      borderTheme.cardBg.toLowerCase().startsWith('#f') ||
      borderTheme.cardBg.toLowerCase().startsWith('#e') ||
      template.themeColors.cardBackground?.toLowerCase().startsWith('#f') ||
      template.themeColors.cardBackground?.toLowerCase().startsWith('#e') ||
      template.themeColors.cardBackground?.toLowerCase().startsWith('#d'));

  const cardBg = isMaroonMoonlight
    ? '#381018'
    : isMehndiEnvelope
    ? '#f7f4ed'
    : isMehndiBackdrop
    ? '#083e2c'
    : isMilad
    ? '#fcf9f5'
    : (borderTheme.cardBg || template.themeColors.cardBackground || (isDarkTheme ? '#1e1310' : '#faf7f2'));

  const pageBg = isMaroonMoonlight ? '#24090F' : isMilad ? '#f7f2eb' : (template.themeColors.background || '#15100e');

  const primaryColor = isMaroonMoonlight
    ? '#5E1D2C'
    : isMehndiEnvelope
    ? '#143821'
    : isMehndiBackdrop
    ? '#083e2c'
    : isMilad
    ? '#48283A'
    : (template.themeColors.primary || '#864e3c');

  const goldColor = isMaroonMoonlight
    ? '#F6D68A'
    : isMehndiBackdrop
    ? '#F5D061'
    : isMehndiEnvelope
    ? '#876612'
    : isMilad
    ? '#C59D58'
    : (template.themeColors.goldAccent || template.themeColors.accent || '#d4af37');

  // Strict text contrast rules:
  // If card is light (e.g. Regal Reveal envelope, Sage Ginkgo, Pakistani Heritage, Pearl, Milad):
  // Main text MUST be deep, sharp, and readable (never pale gold or white).
  // If card is dark green / emerald backdrop or maroon velvet moonlight:
  // Text MUST be luminous ivory / champagne gold with crisp contrast.
  const textColor = isMaroonMoonlight
    ? '#FFF6E5'
    : isLightCard
    ? isPearlHeirloom
      ? 'var(--ink, #45283A)'
      : isMilad
      ? '#361A29'
      : isMehndiEnvelope
      ? '#143821'
      : template.themeColors.text?.startsWith('#f') || template.themeColors.text?.startsWith('#w')
      ? '#2D3828'
      : template.themeColors.text || '#2D3828'
    : isMehndiBackdrop
      ? '#FFE68C'
      : template.themeColors.text || '#FFF6E8';

  const subtextColor = isMaroonMoonlight
    ? '#F5E6D3'
    : isLightCard
    ? isPearlHeirloom
      ? 'var(--ink, #45283A)'
      : isMilad
      ? '#56384A'
      : isMehndiEnvelope
      ? '#2D5539'
      : template.themeColors.subtext?.startsWith('#f') || template.themeColors.subtext?.startsWith('#w')
      ? '#4C5944'
      : template.themeColors.subtext || '#4C5944'
    : isMehndiBackdrop
      ? '#E8D7B0'
      : template.themeColors.subtext?.startsWith('#2') || template.themeColors.subtext?.startsWith('#3')
        ? '#EADBC8'
        : template.themeColors.subtext || '#E2C2B8';

  const borderColor = isMaroonMoonlight
    ? 'rgba(232, 201, 139, 0.45)'
    : isMehndiEnvelope
    ? '#C59D58'
    : isMehndiBackdrop
    ? '#F5D061'
    : isMilad
    ? '#C59D58'
    : (template.cardBorderColor || goldColor);

  // Resolve custom calligraphy font per template
  const calligraphyFontClass = (() => {
    switch (template.calligraphyFont) {
      case 'great-vibes':
        return 'font-great-vibes';
      case 'pinyon':
        return 'font-pinyon';
      case 'alex-brush':
        return 'font-alex-brush';
      case 'cinzel':
        return 'font-cinzel tracking-wider';
      default:
        return 'font-script';
    }
  })();

  const kickerFontClass = (() => {
    switch (template.kickerFont) {
      case 'cinzel':
        return 'font-cinzel';
      case 'marcellus':
        return 'font-marcellus';
      case 'cormorant':
        return 'font-cormorant';
      default:
        return 'font-playfair';
    }
  })();

  const isTargetTemplate =
    isPearlHeirloom ||
    isMaroonMoonlight ||
    isMilad ||
    isMehndi ||
    isMehndiBackdrop ||
    template.id.includes('pearl') ||
    template.id.includes('maroon') ||
    template.id.includes('midnight') ||
    template.id.includes('milad') ||
    template.id.includes('mehendi') ||
    template.id.includes('mehndi');

  const groomInitial = isTargetTemplate ? 'M' : 'M';
  const brideInitial = isTargetTemplate ? 'D' : 'D';

  const isSageGinkgo =
    template.id === 'ginkgo-silk-veil' ||
    template.id === 'ginkgo-organza-ribbon';

  const isFireflyTemplate =
    template.id === 'firefly-classic-pearl' || isSageGinkgo || isMilad;

  const heirloomPrimary = isSageGinkgo ? '#2D3828' : isPearlHeirloom ? 'var(--ink, #45283A)' : isMilad ? '#361A29' : '#4A3E47';
  const heirloomSecondary = isSageGinkgo ? '#3E4A37' : isPearlHeirloom ? 'var(--ink, #45283A)' : isMilad ? '#56384A' : '#5A4D58';
  const heirloomMuted = isSageGinkgo ? '#4C5944' : isPearlHeirloom ? 'var(--ink, #45283A)' : isMilad ? '#876612' : '#6A5C68';
  const heirloomBorder = isSageGinkgo ? '#B8C0A6' : isMilad ? '#C59D58' : '#d6c6cf';
  const heirloomCardBg = isSageGinkgo ? '#f9faf5' : isMilad ? '#fcf9f5' : '#fcf8fa';
  const heirloomShadowColor = isSageGinkgo ? 'rgba(45, 56, 40, 0.2)' : 'rgba(72, 40, 58, 0.25)';

  const renderDivider = (extraClass = '') =>
    isMoonlightHeirloom ? <FloralLeafDivider color="#E8C98B" /> : <StationeryDivider className={extraClass} />;

  return (
    <div
      className={`relative w-full flex flex-col items-center pt-0 pb-20 sm:pb-28 px-0 sm:px-6 transition-colors duration-700 ${className}`}
      style={{
        backgroundColor: pageBg,
      }}
    >
      {/* Outer ambient backdrop from the theme's last frame for Milad */}
      {isMilad && (
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none select-none z-0 opacity-20"
          style={{
            backgroundImage: `url('/assets/thumbnails/Milad_template_end.jpg')`,
            backgroundAttachment: 'fixed',
            backgroundPosition: 'center center',
          }}
        />
      )}

      {/* Outer ambient backdrop from wedding background for Pearl & Organza Ribbon Heirloom */}
      {isPearlHeirloom && (
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none select-none z-0 opacity-25"
          style={{
            backgroundImage: `url('/assets/backgrounds/wedding_background.jpg')`,
            backgroundAttachment: 'fixed',
            backgroundPosition: 'center center',
          }}
        />
      )}

      {/* Outer ambient backdrop from uploaded maroon or midnight moonlight artwork */}
      {isMoonlightHeirloom && (
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none select-none z-0 opacity-30"
          style={{
            backgroundImage: `url('${
              isMidnightMoonlight
                ? '/assets/backgrounds/midnight_wedding_bg.jpg'
                : '/assets/backgrounds/maroon_wedding_bg.jpg'
            }')`,
            backgroundAttachment: 'fixed',
            backgroundPosition: 'center center',
          }}
        />
      )}

      {/* RSVP Modal */}
      <RSVPModal
        isOpen={isRSVPOpen}
        onClose={() => setIsRSVPOpen(false)}
        invitationId={invitation.id}
        coupleNames={isWeddingHeirloom ? 'Dr. Maham Fatima & Dr Mohammad Danyal Bawa' : `${invitation.groomName} & ${invitation.brideName}`}
        themeColor={primaryColor}
      />

      {/* ========================================================
          CENTRAL LUXURY WEDDING INVITATION CARD
          Zero-gap continuous presentation on mobile, max 480px column on desktop
         ======================================================== */}
      <div
        className={`relative w-full ${isPearlHeirloom ? 'invite-card' : ''} ${
          isFireflyTemplate || isMoonlightHeirloom || template.aspectRatio === '9:16'
            ? 'max-w-[480px] shadow-[0_20px_70px_rgba(0,0,0,0.32)]'
            : 'max-w-3xl shadow-none sm:shadow-[0_20px_60px_rgba(0,0,0,0.4)]'
        } rounded-none sm:rounded-[36px] border-x-0 sm:border-2 border-t-0 sm:border-t-2 border-b-0 sm:border-b-2 ${
          isMaroonMoonlight || isMilad ? 'px-9 sm:px-14' : 'px-3.5 sm:px-8'
        } py-8 sm:py-12 overflow-hidden transition-all duration-500`}
        style={{
          backgroundColor: isMidnightMoonlight
            ? '#0B1F38'
            : isMaroonMoonlight
            ? '#381018'
            : isPearlHeirloom
            ? '#f7f2f5'
            : isMehndi
            ? '#083e2c'
            : (isFireflyTemplate ? heirloomCardBg : (borderTheme.cardBg || cardBg)),
          color: isMoonlightHeirloom ? '#FFF6E5' : isMehndi ? '#FFE68C' : (isFireflyTemplate ? heirloomPrimary : textColor),
          borderColor: isMoonlightHeirloom
            ? 'rgba(232, 201, 139, 0.5)'
            : isMehndi
            ? 'rgba(245, 208, 97, 0.45)'
            : (isFireflyTemplate ? heirloomBorder : borderColor),
        }}
      >
        {/* Authentic Theme End Frame Backdrop for Mehfil-e-Milad anchored cleanly at top alongside repeating side blossom borders */}
        {isMilad && (
          <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(180deg, #FAF6EE 0%, #FFFDF9 45%, #FBF7EF 100%)',
              }}
            />
            <div
              className="absolute top-0 left-0 right-0 h-[760px]"
              style={{
                backgroundImage: `url('/assets/thumbnails/Milad_template_end.jpg')`,
                backgroundPosition: 'center top',
                backgroundSize: '100% auto',
                backgroundRepeat: 'no-repeat',
                opacity: 0.45,
                maskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255, 253, 249, 0.58) 0%, rgba(255, 253, 249, 0.78) 32%, rgba(255, 253, 249, 0.88) 70%, rgba(255, 253, 249, 0.78) 100%)',
              }}
            />
          </div>
        )}

        {/* Wedding background directly behind all content boxes for Pearl & Organza Ribbon Heirloom */}
        {isPearlHeirloom && (
          <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('/assets/backgrounds/wedding_background.jpg')`,
                backgroundPosition: 'center top',
                backgroundSize: 'cover',
                opacity: 0.88,
              }}
            />
            {/* Luminous delicate warm veil allowing the lanterns and floral wedding background to shine brilliantly behind all boxes */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(253, 248, 250, 0.30) 0%, rgba(253, 248, 250, 0.40) 25%, rgba(253, 248, 250, 0.45) 65%, rgba(253, 248, 250, 0.30) 100%)',
              }}
            />
          </div>
        )}

        {/* Uploaded maroon or midnight moonlight floral background directly behind all content boxes */}
        {isMoonlightHeirloom && (
          <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
            {isMidnightMoonlight ? (
              <>
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/assets/backgrounds/midnight_wedding_bg.jpg')`,
                    backgroundPosition: 'center top',
                    backgroundSize: 'cover',
                    opacity: 0.92,
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(8, 22, 42, 0.24) 0%, rgba(8, 22, 42, 0.36) 30%, rgba(6, 17, 34, 0.46) 70%, rgba(6, 17, 34, 0.28) 100%)',
                  }}
                />
              </>
            ) : (
              <>
                {/* Deep maroon velvet base running cleanly top-to-bottom */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, #43131E 0%, #381018 45%, #2B0B13 100%)',
                  }}
                />
                {/* Moonlit top vignette from maroon_wedding_bg.jpg anchored cleanly without cropping side vines */}
                <div
                  className="absolute top-0 left-0 right-0 h-[760px]"
                  style={{
                    backgroundImage: `url('/assets/backgrounds/maroon_wedding_bg.jpg')`,
                    backgroundPosition: 'center top',
                    backgroundSize: '100% auto',
                    backgroundRepeat: 'no-repeat',
                    opacity: 0.72,
                    maskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(42, 11, 18, 0.18) 0%, rgba(42, 11, 18, 0.34) 35%, rgba(34, 8, 15, 0.44) 75%, rgba(34, 8, 15, 0.30) 100%)',
                  }}
                />
              </>
            )}
          </div>
        )}

        {/* Authentic Left & Right Theme Side Borders running all the way down (for templates with border PNGs/JPGs)! */}
        {borderTheme.leftBorderSrc && (
          <div
            className={`absolute top-0 bottom-0 left-0 ${borderTheme.widthClass} pointer-events-none select-none z-[1]`}
            style={{
              backgroundImage: `url('${borderTheme.leftBorderSrc}')`,
              backgroundRepeat: 'repeat-y',
              backgroundSize: '100% auto',
              backgroundPosition: 'left top',
              opacity: borderTheme.opacity,
              maskImage: 'linear-gradient(to right, black 72%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, black 72%, transparent 100%)',
            }}
          />
        )}
        {borderTheme.rightBorderSrc && (
          <div
            className={`absolute top-0 bottom-0 right-0 ${borderTheme.widthClass} pointer-events-none select-none z-[1]`}
            style={{
              backgroundImage: `url('${borderTheme.rightBorderSrc}')`,
              backgroundRepeat: 'repeat-y',
              backgroundSize: '100% auto',
              backgroundPosition: 'right top',
              opacity: borderTheme.opacity,
              maskImage: 'linear-gradient(to left, black 72%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to left, black 72%, transparent 100%)',
            }}
          />
        )}

        {/* Top Connector Label */}
        <div className="relative z-10 w-full flex flex-col items-center justify-center pt-2 pb-4 select-none">
          <div className="flex items-center justify-center gap-3 w-full max-w-xs sm:max-w-md mx-auto opacity-90">
            <div
              className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[currentColor] to-transparent"
              style={{ color: isMoonlightHeirloom ? '#E8C98B' : isFireflyTemplate ? heirloomBorder : borderColor }}
            />
            <div
              className="flex items-center gap-1.5 px-3.5 py-1 rounded-full border text-[10px] sm:text-xs tracking-[0.22em] uppercase font-semibold shadow-xs"
              style={
                isMoonlightHeirloom
                  ? {
                      borderColor: 'rgba(232, 201, 139, 0.55)',
                      color: '#F6D68A',
                      backgroundColor: isMidnightMoonlight ? 'rgba(9, 26, 48, 0.82)' : 'rgba(42, 11, 18, 0.82)',
                    }
                  : isFireflyTemplate
                  ? {
                      borderColor: heirloomBorder,
                      color: heirloomPrimary,
                      backgroundColor: 'rgba(255,255,255,0.85)',
                    }
                  : {
                      borderColor: isMehndi ? 'rgba(245, 208, 97, 0.5)' : borderColor,
                      color: isMehndi ? '#FFE68C' : (isLightCard ? primaryColor : goldColor),
                      backgroundColor: isMehndi ? 'rgba(6, 35, 23, 0.75)' : (isDarkTheme ? 'rgba(0,0,0,0.45)' : 'rgba(255,255,255,0.85)'),
                    }
              }
            >
              <Sparkles className="w-3 h-3" style={{ color: isMoonlightHeirloom ? '#F6D68A' : isMehndi ? '#FFE68C' : (isLightCard ? primaryColor : goldColor) }} />
              <span>{isMilad ? 'Blessed Mehfil-e-Milad' : isMehndi ? 'Festive Mehndi Invitation' : 'Royal Wedding Invitation'}</span>
              <Sparkles className="w-3 h-3" style={{ color: isMoonlightHeirloom ? '#F6D68A' : isMehndi ? '#FFE68C' : (isLightCard ? primaryColor : goldColor) }} />
            </div>
            <div
              className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-[currentColor] to-transparent"
              style={{ color: isMoonlightHeirloom ? '#E8C98B' : isFireflyTemplate ? heirloomBorder : borderColor }}
            />
          </div>
        </div>

        {/* --------------------------------------------------------
            1. ROYAL MONOGRAM SEAL & BISMILLAH EMBLEM
            With adjusted seal colors per template palette
           -------------------------------------------------------- */}
        <div className="relative z-10 flex flex-col items-center pt-2 sm:pt-4 mb-4 text-center">
          {/* Authentic Wax Seal Monogram Emblem with adjusted template colors */}
          <WaxSealRibbonEmblem
            groomInitial={groomInitial}
            brideInitial={brideInitial}
            calligraphyFontClass={calligraphyFontClass}
            templateId={template.id}
            primaryColor={primaryColor}
            goldColor={goldColor}
          />

          {/* Traditional Calligraphic Bismillah Header */}
          <div className="space-y-1 my-3 text-center">
            <h2
              className={`${calligraphyFontClass} text-3xl sm:text-4xl md:text-5xl tracking-wide ${isMoonlightHeirloom ? '' : 'text-letterpress'}`}
              style={{
                color: isMoonlightHeirloom ? '#FFF6E5' : isLightCard ? primaryColor : isDarkTheme ? goldColor : primaryColor,
                textShadow: isMidnightMoonlight
                  ? '0 2px 10px rgba(5, 14, 28, 0.88)'
                  : isMaroonMoonlight
                  ? '0 2px 10px rgba(24, 4, 9, 0.85)'
                  : undefined,
              }}
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </h2>
            <p
              className={`${kickerFontClass} text-[10px] sm:text-xs tracking-[0.25em] uppercase font-semibold ${isMoonlightHeirloom ? '' : 'text-letterpress'}`}
              style={{
                color: isMoonlightHeirloom ? '#E8C98B' : isLightCard ? subtextColor : goldColor,
                textShadow: isMidnightMoonlight
                  ? '0 1px 6px rgba(5, 14, 28, 0.88)'
                  : isMaroonMoonlight
                  ? '0 1px 6px rgba(24, 4, 9, 0.85)'
                  : undefined,
              }}
            >
              In the Name of Allah, the Most Beneficent, the Most Merciful
            </p>
          </div>

          {renderDivider()}

          {/* Auspicious Blessing Line - Fitted inside card boundaries */}
          <div className="w-full max-w-[325px] sm:max-w-md mx-auto px-2 text-center -mt-2 mb-2">
            {isWeddingHeirloom ? (
              <div
                className={`w-full p-4 rounded-2xl backdrop-blur-md border shadow-md ${
                  isMidnightMoonlight
                    ? 'bg-[#091A30]/82 border-[#E8C98B]/45 shadow-lg'
                    : isMaroonMoonlight
                    ? 'bg-[#2E0B14]/82 border-[#E8C98B]/45 shadow-lg'
                    : 'bg-white/85 border-white/70'
                }`}
              >
                <p
                  className="font-jost text-xs sm:text-sm tracking-[0.2em] uppercase font-medium text-center leading-[1.8] text-balance break-words"
                  style={{
                    color: isMoonlightHeirloom ? '#F5E6D3' : 'var(--ink, #45283A)',
                    textShadow: isMidnightMoonlight
                      ? '0 1px 4px rgba(5, 14, 28, 0.85)'
                      : isMaroonMoonlight
                      ? '0 1px 4px rgba(24, 4, 9, 0.8)'
                      : '0 1px 0 var(--ink-emboss-light, rgba(255, 255, 255, 0.55)), 0 -0.5px 0 var(--ink-emboss-dark, rgba(60, 30, 50, 0.18))',
                  }}
                >
                  <span className="block">WITH THE BLESSINGS OF</span>
                  <span className="block">ALLAH (SWT) &amp; THE GUIDANCE</span>
                  <span className="block">OF CHARDAH MASUMEEN (A.S.)</span>
                  <span className="block mt-1">WE ARE PLEASED TO INVITE YOU</span>
                  <span className="block">TO THE WEDDING CEREMONY OF</span>
                  <span
                    className={`block mt-2 font-bold text-xs sm:text-[13px] tracking-[0.14em] uppercase ${
                      isMoonlightHeirloom ? 'text-[#F6D68A]' : 'text-[#7A2244]'
                    }`}
                    style={{
                      textShadow: isMidnightMoonlight
                        ? '0 2px 8px rgba(5, 14, 28, 0.92), 0 0 10px rgba(246, 214, 138, 0.25)'
                        : isMaroonMoonlight
                        ? '0 2px 8px rgba(24, 4, 9, 0.9), 0 0 10px rgba(246, 214, 138, 0.25)'
                        : '0 1px 0 rgba(255, 255, 255, 0.7), 0 -0.5px 0 rgba(60, 30, 50, 0.2)',
                    }}
                  >
                    GRAND DAUGHTER OF LATE
                  </span>
                  <span
                    className={`block mt-0.5 font-bold text-xs sm:text-[13px] tracking-[0.14em] uppercase ${
                      isMoonlightHeirloom ? 'text-[#F6D68A]' : 'text-[#7A2244]'
                    }`}
                    style={{
                      textShadow: isMidnightMoonlight
                        ? '0 2px 8px rgba(5, 14, 28, 0.92), 0 0 10px rgba(246, 214, 138, 0.25)'
                        : isMaroonMoonlight
                        ? '0 2px 8px rgba(24, 4, 9, 0.9), 0 0 10px rgba(246, 214, 138, 0.25)'
                        : '0 1px 0 rgba(255, 255, 255, 0.7), 0 -0.5px 0 rgba(60, 30, 50, 0.2)',
                    }}
                  >
                    MR &amp; MRS HUSSAIN ALI RAJANI
                  </span>
                </p>
              </div>
            ) : (
              <>
                <p
                  className={`${kickerFontClass} text-[10.5px] sm:text-xs tracking-[0.14em] uppercase font-semibold text-center text-letterpress leading-relaxed text-balance break-words`}
                  style={{ color: isLightCard ? (isMilad ? '#56384A' : subtextColor) : isMehndi ? '#E8D7B0' : isDarkTheme ? '#fbeee9' : subtextColor }}
                >
                  {isMilad
                    ? 'WITH THE BLESSINGS OF ALLAH (SWT) AND THE LOVE OF THE AHLUL BAYT (A.S.).'
                    : isMehndiBackdrop
                    ? 'WITH THE BLESSINGS OF ALLAH (SWT) AND THE GUIDANCE OF THE CHARDAH MASUMEEN (A.S).'
                    : 'Under the auspicious blessings of our elders and families'}
                </p>

                <p
                  className="font-cormorant italic text-xs sm:text-sm mt-2 text-letterpress font-medium tracking-wide text-balance break-words text-center leading-relaxed"
                  style={{ color: isLightCard ? (isMilad ? '#48283A' : primaryColor) : isMehndi ? '#FFE68C' : isDarkTheme ? '#fce7dc' : '#7d5242' }}
                >
                  {isMilad
                    ? 'Mrs. Farhana Aftab & Mrs. Masooma Sajjad cordially invite you to join them for a blessed gathering of Milad and dua -e-khair of our beautiful bride'
                    : isMehndiBackdrop
                    ? 'WE CORDIALLY INVITE YOU TO CELEBRATE THE MEHNDI CEREMONY OF'
                    : 'cordially invite you to celebrate the joyous union of'}
                </p>
              </>
            )}
          </div>
        </div>

        {/* --------------------------------------------------------
            2. NAMES ON FORMAL CARD
           -------------------------------------------------------- */}
        {isMilad ? (
          <div className="relative z-10 w-full max-w-full text-center mb-8 px-2 overflow-hidden">
            <h1
              className={`${calligraphyFontClass} font-medium leading-[1.12] text-balance break-words max-w-full px-1`}
              style={{
                fontSize: 'clamp(2.4rem, 7.5vw, 4.2rem)',
                letterSpacing: '0.04em',
                color: '#361A29',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
                textShadow: '0 1px 1px rgba(255,255,255,0.95), 0 -1px 0.5px rgba(0,0,0,0.2), 0 2px 4px rgba(45,25,35,0.14)',
                WebkitTextStroke: '0.22px #361A29',
              }}
            >
              Maham Fatima
            </h1>

            <div className="my-3 flex items-center justify-center">
              <span
                className="font-cormorant italic font-bold px-4 py-0.5 tracking-widest text-2xl sm:text-3xl"
                style={{
                  color: '#876612',
                  textShadow: '0 1px 1px rgba(255,255,255,0.9)',
                }}
              >
                Mehfil-e-Milad &amp; Dua-e-Khair
              </span>
            </div>

            <div className="mt-4 mb-2 space-y-1.5 max-w-md mx-auto px-2">
              <p
                className={`${kickerFontClass} text-xs tracking-[0.2em] uppercase font-bold text-letterpress`}
                style={{ color: '#876612' }}
              >
                Cordially invited by
              </p>
              <p
                className="font-lora text-sm sm:text-base font-semibold text-letterpress leading-relaxed"
                style={{ color: '#361A29' }}
              >
                Mrs. Farhana Aftab &amp; Mrs. Masooma Sajjad
              </p>
            </div>
          </div>
        ) : isMehndiBackdrop ? (
          <div className="relative z-10 w-full max-w-full text-center mb-8 px-2 overflow-hidden">
            <h1
              className={`${calligraphyFontClass} font-medium leading-[1.12] text-balance break-words max-w-full px-1`}
              style={{
                fontSize: 'clamp(2.4rem, 7.5vw, 4.2rem)',
                letterSpacing: '0.04em',
                color: '#FFE68C',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
                textShadow: '0 2px 12px rgba(0,0,0,0.85), 0 0 16px rgba(245,208,97,0.35)',
              }}
            >
              Maham Fatima
            </h1>

            <div className="mt-5 mb-2 space-y-1.5 max-w-md mx-auto px-2">
              <p
                className={`${kickerFontClass} text-xs tracking-[0.2em] uppercase font-bold text-letterpress`}
                style={{ color: '#F5D061' }}
              >
                Awaiting to welcome you
              </p>
              <p
                className="font-lora text-sm sm:text-base font-medium text-letterpress leading-relaxed"
                style={{ color: '#FFE68C' }}
              >
                Farhana Aftab Rajani
              </p>
              <p
                className="font-lora text-sm sm:text-base font-medium text-letterpress leading-relaxed"
                style={{ color: '#FFE68C' }}
              >
                Minal Fatima Rajani
              </p>
            </div>
          </div>
        ) : (
          <div
            className={`relative z-10 w-full text-center mb-8 overflow-hidden transition-all duration-300 ${
              isMidnightMoonlight
                ? 'max-w-[325px] sm:max-w-md mx-auto p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#091A30]/82 backdrop-blur-md border border-[#E8C98B]/45 shadow-lg'
                : isMaroonMoonlight
                ? 'max-w-[325px] sm:max-w-md mx-auto p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#2E0B14]/82 backdrop-blur-md border border-[#E8C98B]/45 shadow-lg'
                : isPearlHeirloom
                ? 'max-w-[325px] sm:max-w-md mx-auto p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white/85 backdrop-blur-md border border-white/70 shadow-md'
                : 'max-w-full px-2'
            }`}
          >
            <h1
              className={`${isWeddingHeirloom ? `font-pinyon font-normal ${isPearlHeirloom ? 'invite-card-script' : ''}` : calligraphyFontClass} leading-[1.15] text-balance break-words max-w-full px-1`}
              style={{
                fontSize: isWeddingHeirloom ? 'clamp(30px, 9vw, 44px)' : 'clamp(2.15rem, 6.8vw, 3.85rem)',
                fontWeight: isWeddingHeirloom ? 400 : undefined,
                letterSpacing: '0.04em',
                color: isMoonlightHeirloom
                  ? '#FFF6E5'
                  : isLightCard
                  ? (isPearlHeirloom ? 'var(--ink, #45283A)' : primaryColor)
                  : isDarkTheme
                  ? goldColor
                  : primaryColor,
                WebkitTextStroke: isPearlHeirloom
                  ? '0.35px var(--ink, #45283A)'
                  : isMoonlightHeirloom
                  ? '0.3px rgba(255, 246, 229, 0.45)'
                  : undefined,
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
                textShadow: isMidnightMoonlight
                  ? '0 2px 10px rgba(5, 14, 28, 0.94)'
                  : isMaroonMoonlight
                  ? '0 2px 10px rgba(24, 4, 9, 0.92)'
                  : isPearlHeirloom
                  ? '0 1px 0 var(--ink-emboss-light, rgba(255, 255, 255, 0.55)), 0 -0.5px 0 var(--ink-emboss-dark, rgba(60, 30, 50, 0.18))'
                  : isLightCard
                  ? `0 1px 1px rgba(255,255,255,0.95), 0 -1px 0.5px rgba(0,0,0,0.2), 0 2px 4px rgba(45,25,35,0.14)`
                  : undefined,
              }}
            >
              {isWeddingHeirloom ? (
                <>
                  <span className="block">Dr. Maham</span>
                  <span className="block mt-0.5">Fatima</span>
                </>
              ) : (
                invitation.groomName
              )}
            </h1>

            <div className="my-2.5 space-y-1 max-w-md mx-auto px-2">
              <p
                className={`font-lora text-xs sm:text-sm font-medium ${isMoonlightHeirloom ? '' : 'text-letterpress'} leading-relaxed`}
                style={{ color: isMoonlightHeirloom ? '#E8C98B' : subtextColor }}
              >
                {isWeddingHeirloom ? 'Daughter of Mr and Mrs Aftab Alam Rajani' : invitation.groomParents}
              </p>
              {invitation.groomEducation && !isWeddingHeirloom && (
                <p
                  className={`${kickerFontClass} text-[11px] sm:text-xs tracking-wider font-semibold text-letterpress`}
                  style={{ color: isLightCard ? primaryColor : goldColor }}
                >
                  {invitation.groomEducation}
                </p>
              )}
            </div>

            {/* Ampersand / Weds */}
            <div className="my-3.5 sm:my-4 flex items-center justify-center select-none">
              <span
                className={`font-cormorant italic px-4 py-0.5 ${
                  isWeddingHeirloom ? 'font-medium tracking-[0.04em]' : 'font-bold tracking-wider text-2xl sm:text-3xl'
                }`}
                style={{
                  color: isMoonlightHeirloom
                    ? '#F6D68A'
                    : isLightCard
                    ? (isPearlHeirloom ? 'var(--ink, #45283A)' : primaryColor)
                    : goldColor,
                  fontSize: isWeddingHeirloom ? 'clamp(20px, 6vw, 26px)' : undefined,
                  textShadow: isMidnightMoonlight
                    ? '0 2px 8px rgba(5, 14, 28, 0.92)'
                    : isMaroonMoonlight
                    ? '0 2px 8px rgba(24, 4, 9, 0.9)'
                    : isPearlHeirloom
                    ? '0 1px 0 var(--ink-emboss-light, rgba(255, 255, 255, 0.55)), 0 -0.5px 0 var(--ink-emboss-dark, rgba(60, 30, 50, 0.18))'
                    : isLightCard
                    ? '0 1px 1px rgba(255,255,255,0.92), 0 -1px 0.5px rgba(0,0,0,0.18)'
                    : undefined,
                }}
              >
                {isWeddingHeirloom ? 'Weds' : '&'}
              </span>
            </div>

            <h1
              className={`${isWeddingHeirloom ? `font-pinyon font-normal ${isPearlHeirloom ? 'invite-card-script' : ''}` : calligraphyFontClass} leading-[1.15] text-balance break-words max-w-full px-1`}
              style={{
                fontSize: isWeddingHeirloom ? 'clamp(30px, 9vw, 44px)' : 'clamp(2.15rem, 6.8vw, 3.85rem)',
                fontWeight: isWeddingHeirloom ? 400 : undefined,
                letterSpacing: '0.04em',
                color: isMoonlightHeirloom
                  ? '#FFF6E5'
                  : isLightCard
                  ? (isPearlHeirloom ? 'var(--ink, #45283A)' : primaryColor)
                  : isDarkTheme
                  ? goldColor
                  : primaryColor,
                WebkitTextStroke: isPearlHeirloom
                  ? '0.35px var(--ink, #45283A)'
                  : isMoonlightHeirloom
                  ? '0.3px rgba(255, 246, 229, 0.45)'
                  : undefined,
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
                textShadow: isMidnightMoonlight
                  ? '0 2px 10px rgba(5, 14, 28, 0.94)'
                  : isMaroonMoonlight
                  ? '0 2px 10px rgba(24, 4, 9, 0.92)'
                  : isPearlHeirloom
                  ? '0 1px 0 var(--ink-emboss-light, rgba(255, 255, 255, 0.55)), 0 -0.5px 0 var(--ink-emboss-dark, rgba(60, 30, 50, 0.18))'
                  : isLightCard
                  ? `0 1px 1px rgba(255,255,255,0.95), 0 -1px 0.5px rgba(0,0,0,0.2), 0 2px 4px rgba(45,25,35,0.14)`
                  : undefined,
              }}
            >
              {isWeddingHeirloom ? (
                <>
                  <span className="block">Dr Mohammad</span>
                  <span className="block mt-0.5">Danyal Bawa</span>
                </>
              ) : (
                invitation.brideName
              )}
            </h1>

            <div className="my-2.5 space-y-1 max-w-md mx-auto px-2">
              <p
                className={`font-lora text-xs sm:text-sm font-medium ${isMoonlightHeirloom ? '' : 'text-letterpress'} leading-relaxed`}
                style={{ color: isMoonlightHeirloom ? '#E8C98B' : subtextColor }}
              >
                {isWeddingHeirloom ? 'Son of Mr and Mrs Sajjad Hussain Bawa' : invitation.brideParents}
              </p>
              {invitation.brideEducation && !isWeddingHeirloom && (
                <p
                  className={`${kickerFontClass} text-[11px] sm:text-xs tracking-wider font-semibold text-letterpress`}
                  style={{ color: isLightCard ? primaryColor : goldColor }}
                >
                  {invitation.brideEducation}
                </p>
              )}
            </div>
          </div>
        )}

        {/* --------------------------------------------------------
            3. VENUE & LOCATION CARD
            Positioned immediately after the royal seal and couple names!
           -------------------------------------------------------- */}
        <div
          className="relative z-10 w-full max-w-[325px] sm:max-w-md mx-auto my-6 p-4 sm:p-7 rounded-2xl sm:rounded-3xl border shadow-lg text-center backdrop-blur-md"
          style={{
            backgroundColor: isMidnightMoonlight
              ? 'rgba(9, 26, 48, 0.82)'
              : isMaroonMoonlight
              ? 'rgba(46, 11, 20, 0.82)'
              : isPearlHeirloom
              ? 'rgba(255,255,255,0.88)'
              : isLightCard
              ? 'rgba(255,255,255,0.88)'
              : isMehndi
              ? 'rgba(6, 35, 23, 0.72)'
              : isDarkTheme
              ? 'rgba(255,255,255,0.06)'
              : 'rgba(255,255,255,0.85)',
            borderColor: isMoonlightHeirloom
              ? 'rgba(232, 201, 139, 0.45)'
              : isLightCard
              ? heirloomBorder
              : isMehndi
              ? 'rgba(245, 208, 97, 0.45)'
              : borderColor,
          }}
        >
          {/* Venue Icon */}
          <div
            className="flex items-center justify-center w-12 h-12 rounded-full mx-auto mb-3 border shadow-xs"
            style={{
              borderColor: isMoonlightHeirloom
                ? 'rgba(232, 201, 139, 0.5)'
                : isLightCard
                ? heirloomBorder
                : isMehndi
                ? 'rgba(245, 208, 97, 0.45)'
                : borderColor,
              backgroundColor: isMoonlightHeirloom
                ? 'rgba(232, 201, 139, 0.14)'
                : isLightCard
                ? '#fafaf7'
                : isMehndi
                ? 'rgba(245, 208, 97, 0.15)'
                : isDarkTheme
                ? 'rgba(212,175,55,0.2)'
                : 'rgba(134,78,60,0.1)',
              color: isMoonlightHeirloom
                ? '#F6D68A'
                : isLightCard
                ? primaryColor
                : isMehndi
                ? '#FFE68C'
                : isDarkTheme
                ? goldColor
                : primaryColor,
            }}
          >
            <MapPin className="w-6 h-6" />
          </div>

          <span
            className={`${kickerFontClass} text-xs sm:text-sm tracking-[0.2em] uppercase font-bold block mb-1 ${isMoonlightHeirloom ? '' : 'text-letterpress'}`}
            style={{ color: isMoonlightHeirloom ? '#E8C98B' : isLightCard ? primaryColor : isMehndi ? '#FFE68C' : goldColor }}
          >
            {isMilad ? 'Milad Gathering Venue' : isMehndi ? 'Mehndi Celebration Venue' : 'Ceremony & Reception Venue'}
          </span>

          {renderDivider('my-2')}

          <h4
            className={`${kickerFontClass} text-xl sm:text-2xl font-bold mb-2 ${isMoonlightHeirloom ? '' : 'text-letterpress'} break-words`}
            style={{
              color: isMoonlightHeirloom
                ? '#FFF6E5'
                : isLightCard
                ? (isPearlHeirloom ? 'var(--ink, #45283A)' : primaryColor)
                : isMehndi
                ? '#FFE68C'
                : isDarkTheme
                ? '#fdf3eb'
                : textColor,
              textShadow: isMidnightMoonlight
                ? '0 2px 8px rgba(5, 14, 28, 0.88)'
                : isMaroonMoonlight
                ? '0 2px 8px rgba(24, 4, 9, 0.85)'
                : isPearlHeirloom
                ? '0 1px 0 var(--ink-emboss-light, rgba(255, 255, 255, 0.55)), 0 -0.5px 0 var(--ink-emboss-dark, rgba(60, 30, 50, 0.18))'
                : undefined,
            }}
          >
            {invitation.venueName}
          </h4>

          <p
            className={`font-jost text-xs sm:text-sm leading-relaxed mb-4 max-w-sm mx-auto ${isMoonlightHeirloom ? '' : 'text-letterpress'} break-words`}
            style={{
              color: isMoonlightHeirloom ? '#F5E6D3' : isPearlHeirloom ? 'var(--ink, #45283A)' : subtextColor,
              textShadow: isPearlHeirloom ? '0 1px 0 var(--ink-emboss-light, rgba(255, 255, 255, 0.55)), 0 -0.5px 0 var(--ink-emboss-dark, rgba(60, 30, 50, 0.18))' : undefined,
            }}
          >
            {invitation.venueAddress}
          </p>

          {/* Date & Time pill - enlarged & embossed for mobile readability */}
          <div
            className="inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold mb-5 border shadow-sm max-w-full"
            style={{
              borderColor: isMoonlightHeirloom
                ? 'rgba(232, 201, 139, 0.5)'
                : isLightCard
                ? heirloomBorder
                : isMehndi
                ? 'rgba(245, 208, 97, 0.45)'
                : borderColor,
              color: isMoonlightHeirloom
                ? '#F6D68A'
                : isLightCard
                ? (isPearlHeirloom ? 'var(--ink, #45283A)' : isMilad ? '#48283A' : primaryColor)
                : isMehndi
                ? '#FFE68C'
                : isDarkTheme
                ? goldColor
                : primaryColor,
              backgroundColor: isMidnightMoonlight
                ? 'rgba(7, 20, 38, 0.85)'
                : isMaroonMoonlight
                ? 'rgba(34, 7, 14, 0.85)'
                : isLightCard
                ? '#FAFBF7'
                : isMehndi
                ? 'rgba(6, 35, 23, 0.8)'
                : isDarkTheme
                ? 'rgba(255,255,255,0.06)'
                : '#faf5f0',
              textShadow: isPearlHeirloom
                ? '0 1px 0 var(--ink-emboss-light, rgba(255, 255, 255, 0.55)), 0 -0.5px 0 var(--ink-emboss-dark, rgba(60, 30, 50, 0.18))'
                : isLightCard
                ? '0 1px 1px rgba(255,255,255,0.95), 0 -1px 0.5px rgba(0,0,0,0.18)'
                : undefined,
            }}
          >
            <Calendar className="w-4.5 h-4.5 shrink-0" />
            <span className={`font-cormorant font-bold text-sm sm:text-base tracking-wider ${isMoonlightHeirloom ? '' : 'text-letterpress'} truncate`}>
              {isMilad ? '17th December 2026 • 3:30 PM onwards' : isMehndiBackdrop ? '18th of December 2026' : isWeddingHeirloom ? '20th December 2026' : invitation.eventDate} {isMilad ? '' : `• ${invitation.eventTime}`}
            </span>
          </div>

          {/* Google Maps Thumbnail Preview */}
          <div className="w-full my-4">
            <GoogleMapThumbnail
              venueName={invitation.venueName}
              venueAddress={invitation.venueAddress}
              mapsUrl={
                invitation.googleMapsUrl ||
                `https://maps.google.com/?q=${encodeURIComponent(
                  `${invitation.venueName} ${invitation.venueAddress}`
                )}`
              }
              themeColor={primaryColor}
            />
          </div>

          {/* Google Maps Button */}
          <div>
            <a
              href={invitation.googleMapsUrl || `https://maps.google.com/?q=${encodeURIComponent(`${invitation.venueName} ${invitation.venueAddress}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold shadow-md transition-all hover:scale-102 active:scale-98 ${
                isMidnightMoonlight
                  ? 'text-[#08172B] font-bold border border-[#FFF6E5]/50'
                  : isMaroonMoonlight
                  ? 'text-[#2C0A12] font-bold border border-[#FFF6E5]/50'
                  : isMehndi
                  ? 'text-[#072418] font-bold border border-amber-300/40'
                  : 'text-white'
              }`}
              style={{ backgroundColor: isMoonlightHeirloom ? '#E8C98B' : isMehndi ? '#F5D061' : primaryColor }}
            >
              <ExternalLink className="w-4 h-4 shrink-0" />
              <span className="font-jost tracking-wide">Open in Google Maps</span>
            </a>
          </div>
        </div>


        {renderDivider('my-6')}

        {/* --------------------------------------------------------
            4. COUNTDOWN TIMER & SCRATCH TO REVEAL BLESSING
           -------------------------------------------------------- */}
        <div className="relative z-10 w-full flex flex-col items-center my-6 sm:my-8">
          <CountdownTimer
            targetDate={invitation.eventDate}
            themePrimaryColor={primaryColor}
            isDarkTheme={isDarkTheme}
            isFirefly={true}
            isSage={isSageGinkgo}
            templateId={template.id}
            cardBg={cardBg}
          />
        </div>

        {!isMehndiBackdrop && !isMilad && (
          <>
            <div className="relative z-10 w-full flex flex-col items-center my-6 sm:my-8">
              <ScratchCard
                hiddenMessage={invitation.scratchCardMessage}
                themePrimaryColor={primaryColor}
                templateId={template.id}
                isFirefly={true}
              />
            </div>
            {renderDivider('my-6')}
          </>
        )}

        {/* --------------------------------------------------------
            6. PROGRAM TIMELINE
           -------------------------------------------------------- */}
        <div className="relative z-10 w-full my-8 sm:my-10">
          <ProgramTimeline
            date={invitation.eventDate}
            timeline={invitation.timeline}
            themePrimaryColor={primaryColor}
            isDarkTheme={isDarkTheme}
            templateId={template.id}
            cardBg={cardBg}
          />
        </div>

        {renderDivider('my-6')}

        {!isWeddingHeirloom && !isMehndiBackdrop && !isMilad && (
          <>
            <div className="relative z-10 w-full my-6">
              <div className="text-center mb-3">
                <h3
                  className={`${calligraphyFontClass} text-3xl sm:text-4xl text-letterpress`}
                  style={{ color: isLightCard ? primaryColor : isDarkTheme ? goldColor : primaryColor }}
                >
                  Wedding Moments
                </h3>
                <p
                  className="font-jost text-xs mt-1 text-letterpress"
                  style={{ color: subtextColor }}
                >
                  Memories of our journey and joyful celebrations
                </p>
              </div>

              <div
                className="w-full max-w-[340px] sm:max-w-md mx-auto py-8 px-4 rounded-2xl border border-dashed text-center flex flex-col items-center justify-center opacity-70 backdrop-blur-xs"
                style={{
                  borderColor: isLightCard ? heirloomBorder : isMehndi ? 'rgba(245, 208, 97, 0.4)' : borderColor,
                  backgroundColor: isLightCard ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.25)',
                }}
              >
                <Heart className="w-5 h-5 mb-1.5 opacity-60" style={{ color: isLightCard ? primaryColor : isMehndi ? '#FFE68C' : goldColor }} />
                <p
                  className="font-cormorant italic text-sm tracking-wide"
                  style={{ color: isLightCard ? primaryColor : isMehndi ? '#FFE68C' : goldColor }}
                >
                  Celebration moments &amp; memories will appear here
                </p>
              </div>
            </div>

            {renderDivider()}
          </>
        )}

        {/* --------------------------------------------------------
            9. RSVP & WHATSAPP GUEST SHARING ACTIONS
           -------------------------------------------------------- */}
        <div className="relative z-10 w-full max-w-[325px] sm:max-w-md mx-auto flex flex-col sm:flex-row gap-3.5 my-6">
          <button
            onClick={() => setIsRSVPOpen(true)}
            type="button"
            className={`flex-1 min-h-[54px] sm:h-14 py-3.5 px-6 rounded-2xl font-semibold text-sm shadow-xl hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer border ${
              isMidnightMoonlight
                ? 'text-[#08172B] border-[#FFF6E5]/50 font-bold'
                : isMaroonMoonlight
                ? 'text-[#2C0A12] border-[#FFF6E5]/50 font-bold'
                : isMehndi
                ? 'text-[#072418] border-amber-300/40 font-bold'
                : 'text-white border-white/20'
            }`}
            style={{ backgroundColor: isMoonlightHeirloom ? '#E8C98B' : isMehndi ? '#F5D061' : primaryColor }}
          >
            <Heart
              className={`w-4 h-4 ${
                isMidnightMoonlight
                  ? 'fill-[#08172B] text-[#08172B]'
                  : isMaroonMoonlight
                  ? 'fill-[#2C0A12] text-[#2C0A12]'
                  : isMehndi
                  ? 'fill-[#072418] text-[#072418]'
                  : 'fill-white'
              }`}
            />
            <span className="font-jost uppercase tracking-[0.18em]">{isMilad ? 'RSVP for Mehfil-e-Milad' : isMehndi ? 'RSVP for Celebration' : 'RSVP for Celebration'}</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[54px] sm:h-14 py-3.5 px-6 rounded-2xl font-semibold text-sm bg-[#25D366] hover:bg-[#20ba59] text-white shadow-xl active:scale-98 transition-all flex items-center justify-center gap-2 text-center"
          >
            <Share2 className="w-4 h-4" />
            <span className="font-jost uppercase tracking-[0.18em]">Share on WhatsApp</span>
          </a>
        </div>

        {/* Copy Shareable URL button */}
        <div className="relative z-10 mt-2 text-center">
          <button
            onClick={handleCopyLink}
            type="button"
            className="text-xs font-semibold hover:underline cursor-pointer font-jost"
            style={{ color: isMoonlightHeirloom ? '#F6D68A' : isLightCard ? primaryColor : isDarkTheme ? goldColor : primaryColor }}
          >
            {copiedLink ? `Copied /${shortSlug} ✨` : '🔗 Copy Link'}
          </button>
        </div>

        {/* Creator CTA inside card flow */}
        {onUseTemplate && (
          <div
            className="relative z-10 w-full max-w-[325px] sm:max-w-md mx-auto mt-8 p-4 sm:p-7 rounded-2xl sm:rounded-3xl border text-center shadow-lg backdrop-blur-md"
            style={{
              backgroundColor: isMidnightMoonlight
                ? 'rgba(9, 26, 48, 0.82)'
                : isMaroonMoonlight
                ? 'rgba(46, 11, 20, 0.82)'
                : isPearlHeirloom
                ? 'rgba(255,255,255,0.88)'
                : isLightCard
                ? 'rgba(255,255,255,0.85)'
                : isMehndi
                ? 'rgba(6, 35, 23, 0.72)'
                : isDarkTheme
                ? 'rgba(255,255,255,0.06)'
                : 'rgba(255,255,255,0.85)',
              borderColor: isMoonlightHeirloom
                ? 'rgba(232, 201, 139, 0.45)'
                : isLightCard
                ? heirloomBorder
                : isMehndi
                ? 'rgba(245, 208, 97, 0.45)'
                : borderColor,
            }}
          >
            <Sparkles className="w-5 h-5 mx-auto mb-2" style={{ color: isMoonlightHeirloom ? '#F6D68A' : isMehndi ? '#FFE68C' : '#8a6e7b' }} />
            <h4
              className={`font-cormorant text-base sm:text-lg font-bold mb-1 ${isMoonlightHeirloom ? '' : 'text-letterpress'}`}
              style={{ color: isMoonlightHeirloom ? '#FFF6E5' : isLightCard ? primaryColor : isMehndi ? '#FFE68C' : isDarkTheme ? '#fdf4eb' : textColor }}
            >
              Love this Invitation Design?
            </h4>
            <p
              className={`font-jost text-xs sm:text-sm mb-4 ${isMoonlightHeirloom ? '' : 'text-letterpress'}`}
              style={{ color: subtextColor }}
            >
              Personalize this template with your own {isMehndi ? 'ceremony dates, names' : 'wedding ceremony dates, couple names'}, and music in minutes.
            </p>
            <a
              href={getStudioWhatsAppUrl(
                `Salam! I'd like to customize the "${template.title}" invitation design on Let's Invite.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm shadow-md hover:brightness-110 active:scale-98 transition-all inline-flex items-center justify-center gap-2 border ${
                isMidnightMoonlight
                  ? 'text-[#08172B] border-[#FFF6E5]/50 font-bold'
                  : isMaroonMoonlight
                  ? 'text-[#2C0A12] border-[#FFF6E5]/50 font-bold'
                  : isMehndi
                  ? 'text-[#072418] border-amber-300/40 font-bold'
                  : 'text-white'
              }`}
              style={{
                backgroundColor: isMoonlightHeirloom ? '#E8C98B' : isMehndi ? '#F5D061' : primaryColor,
                borderColor: isMoonlightHeirloom ? '#F6D68A' : isLightCard ? heirloomBorder : isMehndi ? '#F5D061' : borderColor,
              }}
            >
              <Sparkles className={`w-4 h-4 ${isMidnightMoonlight ? 'text-[#08172B]' : isMaroonMoonlight ? 'text-[#2C0A12]' : isMehndi ? 'text-[#072418]' : 'text-white/90'}`} />
              <span className="font-jost uppercase tracking-wider">Customize on WhatsApp</span>
            </a>
          </div>
        )}

        {/* Maroon Velvet & Moonlight Heirloom: Closing Family Welcome Card */}
        {isMaroonMoonlight && (
          <div className="relative z-10 w-full max-w-[325px] sm:max-w-md mx-auto mt-8 p-5 sm:p-7 rounded-2xl sm:rounded-3xl border border-[#E8C98B]/45 bg-[#2E0B14]/82 text-center shadow-lg backdrop-blur-md">
            <p
              className={`${kickerFontClass} text-xs sm:text-sm tracking-[0.22em] uppercase font-bold mb-2.5`}
              style={{
                color: '#F6D68A',
                textShadow: '0 2px 8px rgba(24, 4, 9, 0.9)',
              }}
            >
              Awaiting to Welcome You
            </p>
            <div className="space-y-1 font-lora text-sm sm:text-base font-medium leading-relaxed text-[#FFF6E5]">
              <p>Muhammad Sadiq Rajani</p>
              <p>Muhammad Jawed Rajani</p>
              <p>Aftab Alam Rajani</p>
              <p>Dr Muhammad Asgher Rajani</p>
              <p>Advocate Zain Rajani</p>
              <p>Muhammad Abbas Rajani</p>
              <p>Muhammad Saif Rajani</p>
            </div>
            <div className="mt-3">
              <a
                href="tel:03218752603"
                className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-[#E8C98B]/50 bg-[#22070E]/80 text-[#F6D68A] font-jost text-xs sm:text-sm font-semibold tracking-[0.16em] hover:bg-[#3B0F1A] transition-colors"
              >
                03218752603
              </a>
            </div>
          </div>
        )}

        {renderDivider('mt-8 mb-2')}
      </div>
    </div>
  );
};
