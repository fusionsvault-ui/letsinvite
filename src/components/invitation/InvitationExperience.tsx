import React, { useState, useRef, useEffect, useCallback, useLayoutEffect, useMemo } from 'react';
import {
  Heart,
  ChevronDown,
  RotateCcw,
  Play,
  Volume2,
  Sparkles,
  Calendar,
  MapPin,
} from 'lucide-react';
import { InvitationData, InvitationTemplate } from '../../types';
import { getMusicConfigForTemplate } from '../../config/musicConfig';
import { AudioPlayer } from './AudioPlayer';
import { WeddingStationeryCard } from './WeddingStationeryCard';

interface AutoFitHeroNameProps {
  name: string;
  color?: string;
  maxCqw?: number;
  minPx?: number;
  maxPx?: number;
  isBolder?: boolean;
  letterSpacing?: string;
  textShadow?: string;
}

const AutoFitHeroName: React.FC<AutoFitHeroNameProps> = ({
  name,
  color = '#361A29',
  maxCqw = 10.5,
  minPx = 20,
  maxPx = 46,
  letterSpacing = '0.055em',
  textShadow = '0 1px 1px rgba(255, 255, 255, 0.95), 0 -1px 0.5px rgba(0, 0, 0, 0.2), 0 2px 4px rgba(45, 25, 35, 0.14)',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = textRef.current;
    const parent = containerRef.current;
    if (!el || !parent) return;

    const checkFit = () => {
      const parentWidth = parent.clientWidth;
      const textWidth = el.scrollWidth;
      if (parentWidth > 0 && textWidth > parentWidth) {
        setScale(Math.max(0.65, (parentWidth / textWidth) * 0.95));
      } else {
        setScale(1);
      }
    };

    checkFit();
    window.addEventListener('resize', checkFit);
    return () => window.removeEventListener('resize', checkFit);
  }, [name, letterSpacing]);

  return (
    <div ref={containerRef} className="w-full max-w-full flex items-center justify-center overflow-hidden px-1 select-none">
      <span
        ref={textRef}
        style={{
          fontFamily: '"Pinyon Script", cursive',
          fontWeight: 600,
          fontSize: `clamp(${minPx}px, calc(${maxCqw} * var(--card-cqw, 1cqw)), ${maxPx}px)`,
          letterSpacing,
          transform: scale < 1 ? `scale(${scale})` : undefined,
          transformOrigin: 'center center',
          lineHeight: 1.15,
          color,
          WebkitTextStroke: `0.22px ${color}`,
          textShadow,
          whiteSpace: 'nowrap',
          textAlign: 'center',
          display: 'inline-block',
          maxWidth: '100%',
        }}
      >
        {name}
      </span>
    </div>
  );
};

const formatHeroDate = (dateStr?: string) => {
  if (!dateStr) return '28.11.2026';
  const clean = dateStr.trim().split('T')[0];
  const parts = clean.split('-');
  if (parts.length === 3) {
    const [year, month, day] = parts;
    return `${day.padStart(2, '0')}.${month.padStart(2, '0')}.${year}`;
  }
  return dateStr;
};

const formatHeroCity = (address?: string) => {
  if (!address) return 'LAHORE, PAKISTAN';
  const parts = address.split(',').map((p) => p.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[parts.length - 2]}, ${parts[parts.length - 1]}`.toUpperCase();
  }
  return address.toUpperCase();
};

interface StationeryHeroTextBlockProps {
  invitation: InvitationData;
  template?: InvitationTemplate;
  showInvitationText: boolean;
  isHeroTextReady: boolean;
  scrollToContent: () => void;
}

const StationeryHeroTextBlock: React.FC<StationeryHeroTextBlockProps> = ({
  invitation,
  template,
  showInvitationText,
  isHeroTextReady,
  scrollToContent,
}) => {
  const isPearlHeirloom = template?.id === 'firefly-classic-pearl';
  const isMaroonMoonlight = template?.id === 'maroon-moonlight-heirloom';
  const isMidnightMoonlight = template?.id === 'midnight-moonlight-heirloom';
  const isMoonlightHeirloom = isMaroonMoonlight || isMidnightMoonlight;
  const isWeddingHeirloom = isPearlHeirloom || isMoonlightHeirloom;
  const isMehendiBackdrop = template?.id === 'luxury-mehendi-backdrop';
  const isMilad = template?.id === 'mehfil-e-milad' || template?.id?.includes('milad');

  const isSageGinkgo =
    template?.id === 'ginkgo-silk-veil' ||
    template?.id === 'ginkgo-organza-ribbon';

  const isMehndiLight =
    template?.id === 'regal-emerald-gold-mehndi' ||
    template?.id === 'pakistani-wedding-heritage';

  const namesColor = isMoonlightHeirloom
    ? '#FFF6E5' // Luminous moonlight ivory pearl
    : isPearlHeirloom
    ? 'var(--ink, #45283A)'
    : isMilad
    ? '#361A29' // Deep rich wine-plum for Milad
    : isMehendiBackdrop
    ? '#FFE68C' // Warm luminous gold
    : isMehndiLight
    ? '#143821'
    : isSageGinkgo
    ? '#2D3828'
    : template?.endFrameTextColor || '#4A3E47';

  const labelColor = isMoonlightHeirloom
    ? '#F5E6D3' // Warm ivory cream matching blossoms & clouds
    : isPearlHeirloom
    ? 'var(--ink, #45283A)'
    : isMilad
    ? '#56384A'
    : isMehendiBackdrop
    ? '#F5D061'
    : isMehndiLight
    ? '#876612'
    : isSageGinkgo
    ? '#4C5944'
    : template?.endFrameKickerColor || '#6A5C68';

  const ampersandAndDateColor = isMoonlightHeirloom
    ? '#F6D68A' // Champagne gold matching floral stems & moon glow
    : isPearlHeirloom
    ? 'var(--ink, #45283A)'
    : isMilad
    ? '#361A29'
    : isMehendiBackdrop
    ? '#FFE68C'
    : isMehndiLight
    ? '#2D5539'
    : isSageGinkgo
    ? '#3E4A37'
    : template?.endFrameSubtextColor || '#5A4D58';

  const venueColor = isMoonlightHeirloom
    ? '#FFF6E5' // Luminous moonlight ivory
    : isPearlHeirloom
    ? 'var(--ink, #45283A)'
    : isMilad
    ? '#361A29'
    : isMehendiBackdrop
    ? '#F5D061'
    : isMehndiLight
    ? '#143821'
    : isSageGinkgo
    ? '#34402F'
    : template?.endFrameTextColor || '#4F434C';

  const letterpressShadow =
    isMidnightMoonlight
      ? '0 2px 10px rgba(5, 14, 28, 0.94), 0 1px 2px rgba(0, 0, 0, 0.8)'
      : isMaroonMoonlight
      ? '0 2px 10px rgba(24, 4, 9, 0.92), 0 1px 2px rgba(0, 0, 0, 0.78)'
      : isPearlHeirloom
      ? '0 1px 0 var(--ink-emboss-light, rgba(255, 255, 255, 0.55)), 0 -0.5px 0 var(--ink-emboss-dark, rgba(60, 30, 50, 0.18))'
      : isMilad
      ? '0 1px 1px rgba(255, 255, 255, 0.95), 0 -1px 0.5px rgba(0, 0, 0, 0.2), 0 2px 4px rgba(45, 25, 35, 0.14)'
      : isMehendiBackdrop
      ? '0 2px 8px rgba(0, 0, 0, 0.9), 0 0 16px rgba(245, 208, 97, 0.4)'
      : isMehndiLight || isSageGinkgo
      ? '0 1px 0.8px rgba(255, 255, 255, 0.6), 0 -1px 0.5px rgba(0, 0, 0, 0.15)'
      : '0 1px 0 rgba(255, 255, 255, 0.35)';

  const namesContainerRef = useRef<HTMLDivElement | null>(null);
  const groomTextRef = useRef<HTMLSpanElement | null>(null);
  const brideTextRef = useRef<HTMLSpanElement | null>(null);
  const [coordinatedScale, setCoordinatedScale] = useState(1);

  useLayoutEffect(() => {
    const container = namesContainerRef.current;
    const gEl = groomTextRef.current;
    const bEl = brideTextRef.current;
    if (!container || !gEl || !bEl) return;

    const syncFit = () => {
      const containerWidth = container.clientWidth;
      if (containerWidth <= 0) return;
      const gWidth = gEl.scrollWidth;
      const bWidth = bEl.scrollWidth;
      const maxTextWidth = Math.max(gWidth, bWidth);
      if (maxTextWidth > containerWidth - 8) {
        setCoordinatedScale(Math.max(0.68, ((containerWidth - 8) / maxTextWidth) * 0.98));
      } else {
        setCoordinatedScale(1);
      }
    };

    syncFit();
    window.addEventListener('resize', syncFit);
    return () => window.removeEventListener('resize', syncFit);
  }, [invitation.groomName, invitation.brideName, isWeddingHeirloom, isMehendiBackdrop, showInvitationText]);

  return (
    <div
      className={`absolute inset-0 pointer-events-none flex justify-center items-center z-20 overflow-hidden transition-opacity duration-500 ${
        showInvitationText ? 'opacity-100' : 'opacity-0 invisible pointer-events-none'
      }`}
      style={{
        display: showInvitationText ? 'flex' : 'none',
        visibility: showInvitationText ? 'visible' : 'hidden',
        opacity: showInvitationText ? 1 : 0,
      }}
    >
      {/* 9:16 Card Column: Container for the card width across mobile, tablet, and desktop */}
      <div
        className="relative h-full w-full flex justify-center items-center"
        style={{
          maxWidth: 'min(100vw, calc(100dvh * 9 / 16), 440px)',
          containerType: 'inline-size',
          ['--card-cqw' as any]: '1cqw',
        }}
      >
        {/* Exact container centered inside frame, safely clear of moon/clouds, side roses, and bottom waves */}
        <div
          ref={namesContainerRef}
          className={`absolute ${
            isMoonlightHeirloom
              ? 'top-[20%] bottom-[16.5%] w-[80%] max-w-[84%]'
              : `top-[17.5%] bottom-[17.5%] ${
                  isPearlHeirloom
                    ? 'invite-card w-[84%] max-w-[90%]'
                    : isMehendiBackdrop || isMilad
                    ? 'w-[84%] max-w-[90%]'
                    : 'w-[48%] max-w-[62%]'
                }`
          } left-1/2 -translate-x-1/2 select-none ${
            showInvitationText ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
          style={{
            containerType: 'inline-size',
            textRendering: 'optimizeLegibility',
            WebkitFontSmoothing: 'antialiased',
            paddingLeft: isMoonlightHeirloom ? '8%' : isPearlHeirloom ? '12%' : undefined,
            paddingRight: isMoonlightHeirloom ? '8%' : isPearlHeirloom ? '12%' : undefined,
          }}
        >
          {isMilad ? (
            <>
              {/* 1. MEHFIL-E-MILAD & BISMILLAH */}
              <div
                className="absolute left-0 right-0 flex items-center justify-center text-center px-1"
                style={{
                  top: '6%',
                  transform: 'translateY(-50%)',
                }}
              >
                <div
                  style={{
                    animation: showInvitationText ? 'letterpressFadeIn 1.1s ease-out forwards' : 'none',
                    animationDelay: '0s',
                    opacity: showInvitationText ? undefined : 0,
                  }}
                >
                  <p
                    style={{
                      fontFamily: '"Jost", sans-serif',
                      fontWeight: 700,
                      fontSize: 'clamp(9.5px, calc(2.6 * var(--card-cqw, 1cqw)), 12.5px)',
                      letterSpacing: '0.18em',
                      lineHeight: 1.25,
                      color: '#876612',
                      textShadow: letterpressShadow,
                      textAlign: 'center',
                      textTransform: 'uppercase',
                      margin: 0,
                    }}
                  >
                    MEHFIL-E-MILAD
                    <span
                      style={{
                        fontFamily: '"Amiri", "Scheherazade New", serif',
                        fontSize: '1.45em',
                        lineHeight: 1.4,
                        display: 'block',
                        marginTop: '2px',
                        textTransform: 'none',
                        color: namesColor,
                        direction: 'rtl',
                      }}
                    >
                      بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                    </span>
                  </p>
                </div>
              </div>

              {/* 2. BLESSINGS & HOSTS */}
              <div
                className="absolute left-0 right-0 flex items-center justify-center text-center px-1"
                style={{
                  top: '23%',
                  transform: 'translateY(-50%)',
                }}
              >
                <div
                  className="space-y-0.5"
                  style={{
                    animation: showInvitationText ? 'letterpressFadeIn 0.6s ease-out forwards' : 'none',
                    animationDelay: '0.1s',
                    opacity: showInvitationText ? undefined : 0,
                  }}
                >
                  <p
                    style={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontStyle: 'italic',
                      fontWeight: 600,
                      fontSize: 'clamp(10px, calc(2.5 * var(--card-cqw, 1cqw)), 12.5px)',
                      lineHeight: 1.25,
                      color: labelColor,
                      textShadow: letterpressShadow,
                      textAlign: 'center',
                      margin: 0,
                    }}
                  >
                    With the blessings of Allah (SWT) and the love of the Ahlul Bayt (A.S.),
                  </p>
                  <p
                    style={{
                      fontFamily: '"Jost", sans-serif',
                      fontWeight: 700,
                      fontSize: 'clamp(11.5px, calc(3.0 * var(--card-cqw, 1cqw)), 14.5px)',
                      letterSpacing: '0.04em',
                      lineHeight: 1.3,
                      color: namesColor,
                      textShadow: letterpressShadow,
                      textAlign: 'center',
                      margin: 0,
                    }}
                  >
                    Mrs. Farhana Aftab &amp; Mrs. Masooma Sajjad
                  </p>
                </div>
              </div>

              {/* 3. INVITATION LINE */}
              <div
                className="absolute left-0 right-0 flex items-center justify-center text-center px-1"
                style={{
                  top: '39%',
                  transform: 'translateY(-50%)',
                }}
              >
                <div
                  style={{
                    animation: showInvitationText ? 'letterpressFadeIn 0.6s ease-out forwards' : 'none',
                    animationDelay: '0.2s',
                    opacity: showInvitationText ? undefined : 0,
                  }}
                >
                  <p
                    style={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontStyle: 'italic',
                      fontWeight: 500,
                      fontSize: 'clamp(10px, calc(2.5 * var(--card-cqw, 1cqw)), 12.5px)',
                      lineHeight: 1.25,
                      color: labelColor,
                      textShadow: letterpressShadow,
                      textAlign: 'center',
                      textWrap: 'balance',
                      margin: 0,
                    }}
                  >
                    cordially invite you to join them for a blessed gathering of Milad and dua -e-khair of our beautiful bride
                  </p>
                </div>
              </div>

              {/* 4. BRIDE NAME: MAHAM FATIMA */}
              <div
                className="absolute left-0 right-0 flex items-center justify-center text-center"
                style={{
                  top: '56%',
                  transform: 'translateY(-50%)',
                }}
              >
                <div
                  className="w-full flex items-center justify-center px-1 select-none"
                  style={{
                    animation: showInvitationText ? 'letterpressFadeIn 0.6s ease-out forwards' : 'none',
                    animationDelay: '0.3s',
                    opacity: showInvitationText ? undefined : 0,
                  }}
                >
                  <span
                    style={{
                      fontFamily: '"Pinyon Script", cursive',
                      fontWeight: 600,
                      fontSize: 'clamp(28px, calc(10.5 * var(--card-cqw, 1cqw)), 48px)',
                      letterSpacing: '0.04em',
                      lineHeight: 1.1,
                      color: namesColor,
                      WebkitTextStroke: `0.22px ${namesColor}`,
                      textShadow: letterpressShadow,
                      whiteSpace: 'nowrap',
                      textAlign: 'center',
                      display: 'inline-block',
                    }}
                  >
                    Maham Fatima
                  </span>
                </div>
              </div>

              {/* 5. DATE */}
              <div
                className="absolute left-0 right-0 flex items-center justify-center text-center"
                style={{
                  top: '75%',
                  transform: 'translateY(-50%)',
                }}
              >
                <div
                  style={{
                    animation: showInvitationText ? 'letterpressFadeIn 0.6s ease-out forwards' : 'none',
                    animationDelay: '0.4s',
                    opacity: showInvitationText ? undefined : 0,
                  }}
                >
                  <span
                    style={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontWeight: 700,
                      fontSize: 'clamp(17px, calc(4.8 * var(--card-cqw, 1cqw)), 24px)',
                      letterSpacing: '0.14em',
                      lineHeight: 1.2,
                      color: ampersandAndDateColor,
                      textShadow: letterpressShadow,
                      whiteSpace: 'nowrap',
                      textAlign: 'center',
                      display: 'inline-block',
                    }}
                  >
                    17th December 2026
                  </span>
                </div>
              </div>

              {/* 6. VENUE NAME */}
              <div
                className="absolute left-0 right-0 flex items-center justify-center text-center px-1"
                style={{
                  top: '88%',
                  transform: 'translateY(-50%)',
                }}
              >
                <div
                  style={{
                    animation: showInvitationText ? 'letterpressFadeIn 0.6s ease-out forwards' : 'none',
                    animationDelay: '0.5s',
                    opacity: showInvitationText ? undefined : 0,
                  }}
                >
                  <p
                    style={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontWeight: 700,
                      fontSize: 'clamp(18px, calc(5.8 * var(--card-cqw, 1cqw)), 25px)',
                      lineHeight: 1.2,
                      color: venueColor,
                      textShadow: letterpressShadow,
                      textAlign: 'center',
                      textWrap: 'balance',
                      margin: 0,
                    }}
                  >
                    {invitation.venueName || 'New Najafi Hall'}
                  </p>
                </div>
              </div>

              {/* 7. TIMING & CITY */}
              <div
                className="absolute left-0 right-0 flex items-center justify-center text-center px-1"
                style={{
                  top: '98%',
                  transform: 'translateY(-50%)',
                }}
              >
                <div
                  style={{
                    animation: showInvitationText ? 'letterpressFadeIn 0.6s ease-out forwards' : 'none',
                    animationDelay: '0.6s',
                    opacity: showInvitationText ? undefined : 0,
                  }}
                >
                  <p
                    style={{
                      fontFamily: '"Jost", sans-serif',
                      fontWeight: 600,
                      fontSize: 'clamp(10px, calc(2.6 * var(--card-cqw, 1cqw)), 13px)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.22em',
                      lineHeight: 1.2,
                      color: labelColor,
                      textShadow: letterpressShadow,
                      textAlign: 'center',
                      textWrap: 'balance',
                      margin: 0,
                    }}
                  >
                    3:30 PM ONWARDS • SOLDIER BAZAR, KARACHI
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* 1. TOGETHER WITH / BLESSINGS (Vertical: 0 - 10%, centered at 5%) */}
              {/* 1. TOGETHER WITH / BLESSINGS (Vertical: 0 - 14%, centered for multi-line balance) */}
              <div
                className="absolute left-0 right-0 flex items-center justify-center text-center px-2"
                style={{
                  top: isMoonlightHeirloom ? '11.5%' : isPearlHeirloom ? '6.8%' : '5%',
                  transform: 'translateY(-50%)',
                }}
              >
                <div
                  style={{
                    animation: showInvitationText ? 'letterpressFadeIn 0.6s ease-out forwards' : 'none',
                    animationDelay: '0s',
                    opacity: showInvitationText ? undefined : 0,
                  }}
                >
                  <p
                    style={{
                      fontFamily: '"Jost", sans-serif',
                      fontWeight: isWeddingHeirloom ? 500 : isMehendiBackdrop ? 600 : 400,
                      fontSize: isWeddingHeirloom
                        ? 'clamp(8.5px, calc(2.4 * var(--card-cqw, 1cqw)), 11px)'
                        : isMehendiBackdrop
                        ? 'clamp(9.5px, calc(2.5 * var(--card-cqw, 1cqw)), 12px)'
                        : 'clamp(11px, calc(2.8 * var(--card-cqw, 1cqw)), 14px)',
                      letterSpacing: isWeddingHeirloom ? '0.14em' : isMehendiBackdrop ? '0.12em' : '0.1em',
                      lineHeight: isWeddingHeirloom ? 1.45 : 1.35,
                      color: labelColor,
                      textShadow: letterpressShadow,
                      textAlign: 'center',
                      textWrap: 'balance',
                      margin: 0,
                      textTransform: isWeddingHeirloom || isMehendiBackdrop ? 'uppercase' : 'none',
                    }}
                  >
                    {isWeddingHeirloom ? (
                      <span className="flex flex-col items-center justify-center gap-0.5">
                        <span>WITH THE BLESSINGS OF</span>
                        <span>ALLAH (SWT) &amp; THE GUIDANCE</span>
                        <span>OF CHARDAH MASUMEEN (A.S.)</span>
                        <span className="mt-0.5">WE ARE PLEASED TO INVITE YOU</span>
                        <span>TO THE WEDDING CEREMONY OF</span>
                        <span
                          className={`mt-0.5 font-bold text-[8.5px] sm:text-[10px] tracking-[0.14em] uppercase leading-tight ${
                            isMoonlightHeirloom ? 'text-[#F6D68A]' : 'text-[#7A2244]'
                          }`}
                          style={{
                            textShadow: isMidnightMoonlight
                              ? '0 2px 8px rgba(5, 14, 28, 0.95), 0 0 12px rgba(246, 214, 138, 0.35)'
                              : isMaroonMoonlight
                              ? '0 2px 8px rgba(24, 4, 9, 0.95), 0 0 12px rgba(246, 214, 138, 0.35)'
                              : '0 1px 0 rgba(255, 255, 255, 0.7), 0 -0.5px 0 rgba(60, 30, 50, 0.2)',
                          }}
                        >
                          GRAND DAUGHTER OF LATE
                        </span>
                        <span
                          className={`font-bold text-[8.5px] sm:text-[10px] tracking-[0.14em] uppercase leading-tight ${
                            isMoonlightHeirloom ? 'text-[#F6D68A]' : 'text-[#7A2244]'
                          }`}
                          style={{
                            textShadow: isMidnightMoonlight
                              ? '0 2px 8px rgba(5, 14, 28, 0.95), 0 0 12px rgba(246, 214, 138, 0.35)'
                              : isMaroonMoonlight
                              ? '0 2px 8px rgba(24, 4, 9, 0.95), 0 0 12px rgba(246, 214, 138, 0.35)'
                              : '0 1px 0 rgba(255, 255, 255, 0.7), 0 -0.5px 0 rgba(60, 30, 50, 0.2)',
                          }}
                        >
                          MR &amp; MRS HUSSAIN ALI RAJANI
                        </span>
                      </span>
                    ) : isMehendiBackdrop ? (
                      <>
                        MEHNDI CEREMONY
                        <br />
                        <span
                          style={{
                            fontFamily: '"Amiri", "Scheherazade New", serif',
                            fontSize: '1.4em',
                            lineHeight: 1.5,
                            display: 'block',
                            marginTop: '3px',
                            textTransform: 'none',
                            color: '#FFE68C',
                          }}
                        >
                          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                        </span>
                      </>
                    ) : (
                      <>
                        Together with
                        <br />
                        their families
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* 2. FIRST NAME - Bride first for Pearl, Maroon & Midnight Wedding Heirloom */}
              <div
                className="absolute left-0 right-0 flex items-center justify-center text-center"
                style={{
                  top: isMoonlightHeirloom ? '33.5%' : isPearlHeirloom ? '27%' : '26%',
                  transform: 'translateY(-50%)',
                }}
              >
                <div
                  className="w-full flex items-center justify-center px-1 select-none"
                  style={{
                    animation: showInvitationText ? 'letterpressFadeIn 0.6s ease-out forwards' : 'none',
                    animationDelay: '0.1s',
                    opacity: showInvitationText ? undefined : 0,
                  }}
                >
                  <span
                    ref={groomTextRef}
                    className={isPearlHeirloom ? 'invite-card-script' : undefined}
                    style={{
                      fontFamily: '"Pinyon Script", cursive',
                      fontStyle: 'normal',
                      fontWeight: 400,
                      fontSize: isWeddingHeirloom
                        ? 'clamp(28px, calc(8.8 * var(--card-cqw, 1cqw)), 42px)'
                        : isMehendiBackdrop
                        ? 'clamp(26px, calc(9.6 * var(--card-cqw, 1cqw)), 46px)'
                        : 'clamp(18px, calc(9.5 * var(--card-cqw, 1cqw)), 42px)',
                      letterSpacing: '0.04em',
                      WebkitTextStroke: isPearlHeirloom
                        ? '0.35px var(--ink, #45283A)'
                        : isMoonlightHeirloom
                        ? '0.3px rgba(255, 246, 229, 0.45)'
                        : undefined,
                      transform: coordinatedScale < 1 ? `scale(${coordinatedScale})` : undefined,
                      transformOrigin: 'center center',
                      lineHeight: isWeddingHeirloom ? 1.15 : 1.12,
                      color: namesColor,
                      textShadow: letterpressShadow,
                      whiteSpace: 'nowrap',
                      textAlign: 'center',
                      display: 'inline-block',
                    }}
                  >
                    {isWeddingHeirloom ? (
                      <span className="flex flex-col items-center justify-center leading-[1.08]">
                        <span>Dr. Maham</span>
                        <span className="mt-0.5">Fatima</span>
                      </span>
                    ) : isMehendiBackdrop ? (
                      <span className="flex flex-col items-center justify-center leading-[1.08]">
                        <span>Dr Mohammad</span>
                        <span className="mt-0.5">Danyal Bawa</span>
                        <span
                          className="font-lora text-[10.5px] sm:text-xs font-medium mt-1 tracking-normal"
                          style={{ color: '#F5D061', textTransform: 'none' }}
                        >
                          Son of Mr and Mrs Sajjad Hussain Bawa
                        </span>
                      </span>
                    ) : (
                      invitation.groomName
                    )}
                  </span>
                </div>
              </div>

              {/* 3. CONNECTOR: & or Weds */}
              <div
                className="absolute left-0 right-0 flex items-center justify-center text-center"
                style={{
                  top: isMoonlightHeirloom ? '46.5%' : '41%',
                  transform: 'translateY(-50%)',
                }}
              >
                <div
                  style={{
                    animation: showInvitationText ? 'letterpressFadeIn 0.6s ease-out forwards' : 'none',
                    animationDelay: '0.2s',
                    opacity: showInvitationText ? undefined : 0,
                  }}
                >
                  <span
                    style={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontStyle: 'italic',
                      fontWeight: isWeddingHeirloom ? 600 : isMehendiBackdrop ? 700 : 500,
                      fontSize: isWeddingHeirloom
                        ? 'clamp(20px, calc(6.0 * var(--card-cqw, 1cqw)), 26px)'
                        : isMehendiBackdrop
                        ? 'clamp(20px, calc(5.8 * var(--card-cqw, 1cqw)), 30px)'
                        : 'clamp(14px, calc(3.5 * var(--card-cqw, 1cqw)), 18px)',
                      letterSpacing: isWeddingHeirloom ? '0.04em' : undefined,
                      lineHeight: 1,
                      color: ampersandAndDateColor,
                      textShadow: letterpressShadow,
                      textAlign: 'center',
                      display: 'inline-block',
                    }}
                  >
                    {isWeddingHeirloom ? 'Weds' : '&'}
                  </span>
                </div>
              </div>

              {/* 4. SECOND NAME / GROOM for Pearl, Maroon & Midnight Wedding Heirloom */}
              <div
                className="absolute left-0 right-0 flex items-center justify-center text-center"
                style={{
                  top: isMoonlightHeirloom ? '59.5%' : isPearlHeirloom ? '55%' : '56%',
                  transform: 'translateY(-50%)',
                }}
              >
                <div
                  className="w-full flex items-center justify-center px-1 select-none"
                  style={{
                    animation: showInvitationText ? 'letterpressFadeIn 0.6s ease-out forwards' : 'none',
                    animationDelay: '0.3s',
                    opacity: showInvitationText ? undefined : 0,
                  }}
                >
                  <span
                    ref={brideTextRef}
                    className={isPearlHeirloom ? 'invite-card-script' : undefined}
                    style={{
                      fontFamily: '"Pinyon Script", cursive',
                      fontStyle: 'normal',
                      fontWeight: 400,
                      fontSize: isWeddingHeirloom
                        ? 'clamp(28px, calc(8.8 * var(--card-cqw, 1cqw)), 42px)'
                        : isMehendiBackdrop
                        ? 'clamp(26px, calc(9.6 * var(--card-cqw, 1cqw)), 46px)'
                        : 'clamp(18px, calc(9.5 * var(--card-cqw, 1cqw)), 42px)',
                      letterSpacing: '0.04em',
                      WebkitTextStroke: isPearlHeirloom
                        ? '0.35px var(--ink, #45283A)'
                        : isMoonlightHeirloom
                        ? '0.3px rgba(255, 246, 229, 0.45)'
                        : undefined,
                      transform: coordinatedScale < 1 ? `scale(${coordinatedScale})` : undefined,
                      transformOrigin: 'center center',
                      lineHeight: isWeddingHeirloom ? 1.15 : 1.12,
                      color: namesColor,
                      textShadow: letterpressShadow,
                      whiteSpace: 'nowrap',
                      textAlign: 'center',
                      display: 'inline-block',
                    }}
                  >
                    {isWeddingHeirloom ? (
                      <span className="flex flex-col items-center justify-center leading-[1.08]">
                        <span>Dr Mohammad</span>
                        <span className="mt-0.5">Danyal Bawa</span>
                      </span>
                    ) : isMehendiBackdrop ? (
                      <span className="flex flex-col items-center justify-center leading-[1.08]">
                        <span>Dr. Maham</span>
                        <span className="mt-0.5">Fatima</span>
                        <span
                          className="font-lora text-[10.5px] sm:text-xs font-medium mt-1 tracking-normal"
                          style={{ color: '#F5D061', textTransform: 'none' }}
                        >
                          Daughter of Mr and Mrs Aftab Alam Rajani
                        </span>
                      </span>
                    ) : (
                      invitation.brideName
                    )}
                  </span>
                </div>
              </div>

              {/* 5. DATE */}
              <div
                className="absolute left-0 right-0 flex items-center justify-center text-center"
                style={{
                  top: isMoonlightHeirloom ? '76%' : isPearlHeirloom ? '73%' : '75%',
                  transform: 'translateY(-50%)',
                }}
              >
                <div
                  style={{
                    animation: showInvitationText ? 'letterpressFadeIn 0.6s ease-out forwards' : 'none',
                    animationDelay: '0.4s',
                    opacity: showInvitationText ? undefined : 0,
                  }}
                >
                  <span
                    style={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontWeight: isWeddingHeirloom ? 700 : 700,
                      fontSize: isWeddingHeirloom
                        ? 'clamp(16px, calc(4.8 * var(--card-cqw, 1cqw)), 20px)'
                        : isMehendiBackdrop
                        ? 'clamp(17px, calc(4.8 * var(--card-cqw, 1cqw)), 24px)'
                        : 'clamp(15px, calc(4.2 * var(--card-cqw, 1cqw)), 20px)',
                      letterSpacing: isWeddingHeirloom ? '0.12em' : '0.14em',
                      lineHeight: 1.2,
                      color: ampersandAndDateColor,
                      textShadow: letterpressShadow,
                      whiteSpace: 'nowrap',
                      textAlign: 'center',
                      display: 'inline-block',
                    }}
                  >
                    {isMehendiBackdrop
                      ? '18th of December 2026'
                      : isWeddingHeirloom
                      ? '20th December 2026'
                      : formatHeroDate(invitation.eventDate)}
                  </span>
                </div>
              </div>

              {/* 6. VENUE NAME */}
              <div
                className="absolute left-0 right-0 flex items-center justify-center text-center px-1"
                style={{
                  top: isMoonlightHeirloom ? '86%' : isPearlHeirloom ? '85%' : '88%',
                  transform: 'translateY(-50%)',
                }}
              >
                <div
                  style={{
                    animation: showInvitationText ? 'letterpressFadeIn 0.6s ease-out forwards' : 'none',
                    animationDelay: '0.5s',
                    opacity: showInvitationText ? undefined : 0,
                  }}
                >
                  <p
                    style={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontWeight: isWeddingHeirloom ? 600 : isMehendiBackdrop ? 700 : 600,
                      fontSize: isWeddingHeirloom
                        ? 'clamp(17px, calc(5.0 * var(--card-cqw, 1cqw)), 21px)'
                        : isMehendiBackdrop
                        ? 'clamp(18px, calc(5.8 * var(--card-cqw, 1cqw)), 25px)'
                        : 'clamp(16px, calc(5.2 * var(--card-cqw, 1cqw)), 24px)',
                      letterSpacing: isWeddingHeirloom ? '0.03em' : undefined,
                      lineHeight: 1.2,
                      color: venueColor,
                      textShadow: letterpressShadow,
                      textAlign: 'center',
                      textWrap: 'balance',
                      margin: 0,
                    }}
                  >
                    {isMehendiBackdrop
                      ? 'Flat A-2 Katchi Apartment'
                      : isWeddingHeirloom
                      ? 'Grand Palace'
                      : (invitation.venueName === 'Grand Palace Shahra-e-Faisal' ? 'Grand Palace' : invitation.venueName || 'Grand Palace')}
                  </p>
                </div>
              </div>

              {/* 7. CITY IN UPPERCASE: format "CITY, COUNTRY" */}
              <div
                className="absolute left-0 right-0 flex items-center justify-center text-center px-1"
                style={{
                  top: isMoonlightHeirloom ? '95%' : isPearlHeirloom ? '95%' : '98%',
                  transform: 'translateY(-50%)',
                }}
              >
                <div
                  style={{
                    animation: showInvitationText ? 'letterpressFadeIn 0.6s ease-out forwards' : 'none',
                    animationDelay: '0.6s',
                    opacity: showInvitationText ? undefined : 0,
                  }}
                >
                  <p
                    style={{
                      fontFamily: '"Jost", sans-serif',
                      fontWeight: isWeddingHeirloom ? 500 : isMehendiBackdrop ? 600 : 400,
                      fontSize: isWeddingHeirloom
                        ? 'clamp(9.5px, calc(2.8 * var(--card-cqw, 1cqw)), 12px)'
                        : isMehendiBackdrop
                        ? 'clamp(10px, calc(2.6 * var(--card-cqw, 1cqw)), 13px)'
                        : 'clamp(9px, calc(2.3 * var(--card-cqw, 1cqw)), 12px)',
                      textTransform: 'uppercase',
                      letterSpacing: isWeddingHeirloom ? '0.2em' : '0.22em',
                      lineHeight: isWeddingHeirloom ? 1.8 : 1.2,
                      color: isMoonlightHeirloom ? '#E8C98B' : labelColor,
                      textShadow: letterpressShadow,
                      textAlign: 'center',
                      textWrap: 'balance',
                      margin: 0,
                    }}
                  >
                    {isMehendiBackdrop
                      ? 'GURUMANDIR, KARACHI'
                      : isWeddingHeirloom
                      ? 'SHAHRA-E-FAISAL, KARACHI'
                      : formatHeroCity(invitation.venueAddress)}
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Prominent Jumping Scroll Down pill revealed right after all hero text arrives */}
        {(() => {
          const pillStyle = isMidnightMoonlight
            ? { bg: 'rgba(11, 32, 60, 0.92)', border: '#F6D68A', text: '#FFF6E5', icon: '#F6D68A' }
            : isMaroonMoonlight
            ? { bg: 'rgba(43, 9, 18, 0.92)', border: '#F6D68A', text: '#FFF6E5', icon: '#F6D68A' }
            : isMehendiBackdrop
            ? { bg: 'rgba(5, 35, 23, 0.92)', border: '#F5D061', text: '#FFE68C', icon: '#F5D061' }
            : isMilad
            ? { bg: 'rgba(54, 26, 41, 0.92)', border: '#C59D58', text: '#FFFDF8', icon: '#F3D38A' }
            : isPearlHeirloom
            ? { bg: 'rgba(69, 40, 58, 0.92)', border: '#E4D2DC', text: '#FFFDF8', icon: '#F5DCEB' }
            : isSageGinkgo
            ? { bg: 'rgba(45, 56, 40, 0.92)', border: '#C8D0B6', text: '#F9FAF5', icon: '#E2E8D4' }
            : isMehndiLight
            ? { bg: 'rgba(20, 56, 33, 0.92)', border: '#D4AF37', text: '#FFF8E1', icon: '#F5D061' }
            : { bg: 'rgba(24, 16, 14, 0.9)', border: '#E8C98B', text: '#FFF6E5', icon: '#F5D061' };

          const visible = showInvitationText && isHeroTextReady;

          return (
            <div className="absolute bottom-[11.5%] sm:bottom-[9.5%] left-0 right-0 flex justify-center items-center pointer-events-none z-30">
              <button
                onClick={scrollToContent}
                type="button"
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-2 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-500 cursor-pointer hover:scale-105 active:scale-95 ${
                  visible
                    ? 'opacity-100 translate-y-0 pointer-events-auto animate-bounce'
                    : 'opacity-0 translate-y-3 pointer-events-none'
                }`}
                style={{
                  backgroundColor: pillStyle.bg,
                  borderColor: pillStyle.border,
                }}
                aria-label="Scroll down to view full invitation details"
              >
                <span
                  style={{
                    fontFamily: '"Jost", sans-serif',
                    fontSize: 'clamp(9.5px, calc(2.6 * var(--card-cqw, 1cqw)), 11.5px)',
                    fontWeight: 700,
                    letterSpacing: '0.2em',
                    color: pillStyle.text,
                  }}
                >
                  SCROLL DOWN
                </span>
                <ChevronDown
                  className="w-4 h-4 shrink-0"
                  style={{ color: pillStyle.icon }}
                />
              </button>
            </div>
          );
        })()}
      </div>
    </div>
  );
};

interface InvitationExperienceProps {
  invitation: InvitationData;
  template: InvitationTemplate;
  isStandalone?: boolean;
  onUseTemplate?: (templateId: string) => void;
  className?: string;
  onScrollLockChange?: (locked: boolean) => void;
}

// Compute bespoke luxury Open Invitation circular medallion button styling organically matched to each template
function getOpenInvitationButtonTheme(templateId: string = '') {
  const id = templateId?.toLowerCase() || '';

  // 0. Mehfil-e-Milad Ivory Blossom Heirloom
  if (id.includes('milad')) {
    return {
      bg: 'radial-gradient(circle at 35% 28%, #FFFFFF 0%, #FAF5ED 52%, #ECE0D2 100%)',
      border: 'rgba(197, 168, 128, 0.95)',
      innerBorder: 'rgba(197, 168, 128, 0.5)',
      textColor: '#48283A',
      subtextColor: '#7D4D65',
      accentColor: '#C5A880',
      glow: 'rgba(197, 168, 128, 0.4)',
      shadow: '0 18px 45px rgba(72, 40, 58, 0.22), 0 0 24px rgba(197, 168, 128, 0.35), inset 0 2px 5px rgba(255,255,255,0.95), inset 0 -3px 6px rgba(197, 168, 128, 0.3)',
      textShadow: '0 1px 1px rgba(255,255,255,0.95), 0 -1px 0.5px rgba(72,40,58,0.2)',
    };
  }

  // 0a. Midnight Navy & Moonlight Heirloom (Midnight Navy Quilted Satin & Moonlit Gold Medallion)
  if (id === 'midnight-moonlight-heirloom' || id.includes('midnight')) {
    return {
      bg: 'radial-gradient(circle at 35% 28%, #1C3E6B 0%, #0E2342 58%, #071326 100%)',
      border: 'rgba(232, 201, 139, 0.95)',
      innerBorder: 'rgba(255, 246, 229, 0.45)',
      textColor: '#FFF6E5',
      subtextColor: '#E8C98B',
      accentColor: '#F6D68A',
      glow: 'rgba(232, 201, 139, 0.4)',
      shadow: '0 18px 45px rgba(5, 13, 28, 0.7), 0 0 26px rgba(232, 201, 139, 0.35), inset 0 2px 4px rgba(255,246,229,0.35), inset 0 -3px 8px rgba(0,0,0,0.65)',
      textShadow: '0 2px 4px rgba(5, 12, 24, 0.9)',
    };
  }

  // 0b. Maroon Velvet & Moonlight Heirloom (Velvet Maroon & Champagne Pearl Medallion)
  if (id.includes('maroon') || id.includes('moonlight')) {
    return {
      bg: 'radial-gradient(circle at 35% 28%, #632130 0%, #3E111B 58%, #21070D 100%)',
      border: 'rgba(232, 201, 139, 0.95)',
      innerBorder: 'rgba(255, 246, 229, 0.45)',
      textColor: '#FFF6E5',
      subtextColor: '#E8C98B',
      accentColor: '#F6D68A',
      glow: 'rgba(232, 201, 139, 0.4)',
      shadow: '0 18px 45px rgba(24, 4, 9, 0.65), 0 0 26px rgba(232, 201, 139, 0.35), inset 0 2px 4px rgba(255,246,229,0.35), inset 0 -3px 8px rgba(0,0,0,0.65)',
      textShadow: '0 2px 4px rgba(18, 3, 7, 0.9)',
    };
  }

  // 1. Classic Pearl & Organza Ribbon Heirloom (Bespoke Mother-of-Pearl & Gold Leaf Medallion)
  if (id.includes('pearl') || id.includes('firefly') || id === 'firefly-classic-pearl') {
    return {
      bg: 'radial-gradient(circle at 35% 28%, #FFFFFF 0%, #FAF5ED 52%, #ECE0D2 100%)',
      border: 'rgba(197, 168, 128, 0.95)',
      innerBorder: 'rgba(197, 168, 128, 0.5)',
      textColor: '#48283A',
      subtextColor: '#7D4D65',
      accentColor: '#C5A880',
      glow: 'rgba(197, 168, 128, 0.4)',
      shadow: '0 18px 45px rgba(72, 40, 58, 0.22), 0 0 24px rgba(197, 168, 128, 0.35), inset 0 2px 5px rgba(255,255,255,0.95), inset 0 -3px 6px rgba(197, 168, 128, 0.3)',
      textShadow: '0 1px 1px rgba(255,255,255,0.95), 0 -1px 0.5px rgba(72,40,58,0.2)',
    };
  }

  // 2. Emerald Mehndi / Reveal Envelope
  if (id.includes('mehendi') || id.includes('mehndi') || id.includes('reveal')) {
    return {
      bg: 'radial-gradient(circle at 35% 28%, #144A32 0%, #0A2F1E 60%, #051A10 100%)',
      border: 'rgba(245, 208, 97, 0.95)',
      innerBorder: 'rgba(255, 230, 140, 0.5)',
      textColor: '#FFF6D6',
      subtextColor: '#F5D061',
      accentColor: '#FFE68C',
      glow: 'rgba(245, 208, 97, 0.45)',
      shadow: '0 18px 45px rgba(0, 30, 15, 0.55), 0 0 26px rgba(245, 208, 97, 0.4), inset 0 2px 4px rgba(255,255,255,0.4), inset 0 -3px 8px rgba(0,0,0,0.6)',
      textShadow: '0 2px 4px rgba(0,0,0,0.9)',
    };
  }

  // 3. Sage Ginkgo Heirloom
  if (id.includes('ginkgo') || id.includes('silk-veil')) {
    return {
      bg: 'radial-gradient(circle at 35% 28%, #FFFFFF 0%, #F5F7F1 50%, #E3E9DC 100%)',
      border: 'rgba(152, 168, 136, 0.95)',
      innerBorder: 'rgba(184, 192, 166, 0.5)',
      textColor: '#2D3828',
      subtextColor: '#4C5944',
      accentColor: '#7E946A',
      glow: 'rgba(152, 168, 136, 0.35)',
      shadow: '0 18px 45px rgba(45, 56, 40, 0.2), 0 0 22px rgba(152, 168, 136, 0.3), inset 0 2px 5px rgba(255,255,255,0.95), inset 0 -3px 6px rgba(152, 168, 136, 0.25)',
      textShadow: '0 1px 1px rgba(255,255,255,0.95)',
    };
  }

  // 4. Burgundy Velvet Royal Heritage
  if (id.includes('burgundy') || id.includes('velvet')) {
    return {
      bg: 'radial-gradient(circle at 35% 28%, #4A121E 0%, #2A080F 60%, #150307 100%)',
      border: 'rgba(212, 175, 55, 0.95)',
      innerBorder: 'rgba(255, 215, 0, 0.45)',
      textColor: '#FFF3E0',
      subtextColor: '#E6C280',
      accentColor: '#FFD700',
      glow: 'rgba(212, 175, 55, 0.4)',
      shadow: '0 18px 45px rgba(40, 5, 12, 0.6), 0 0 26px rgba(212, 175, 55, 0.35), inset 0 2px 4px rgba(255,255,255,0.35), inset 0 -3px 8px rgba(0,0,0,0.6)',
      textShadow: '0 2px 4px rgba(0,0,0,0.9)',
    };
  }

  // 5. Rose Gold Blush
  if (id.includes('rose-gold') || id.includes('blush')) {
    return {
      bg: 'radial-gradient(circle at 35% 28%, #FFFFFF 0%, #FDF3F5 50%, #F5DFE6 100%)',
      border: 'rgba(197, 140, 155, 0.95)',
      innerBorder: 'rgba(224, 176, 189, 0.5)',
      textColor: '#5E2938',
      subtextColor: '#8C4D60',
      accentColor: '#C58C9B',
      glow: 'rgba(197, 140, 155, 0.35)',
      shadow: '0 18px 45px rgba(94, 41, 56, 0.22), 0 0 24px rgba(197, 140, 155, 0.3), inset 0 2px 5px rgba(255,255,255,0.95), inset 0 -3px 6px rgba(197, 140, 155, 0.25)',
      textShadow: '0 1px 1px rgba(255,255,255,0.95)',
    };
  }

  // Fallback (Royal Dark Gold)
  return {
    bg: 'radial-gradient(circle at 35% 28%, #2A2118 0%, #17110B 60%, #0D0906 100%)',
    border: 'rgba(224, 184, 102, 0.9)',
    innerBorder: 'rgba(255, 220, 130, 0.4)',
    textColor: '#FFF8E7',
    subtextColor: '#E0B866',
    accentColor: '#F5D061',
    glow: 'rgba(224, 184, 102, 0.35)',
    shadow: '0 18px 45px rgba(0,0,0,0.6), 0 0 26px rgba(224, 184, 102, 0.35), inset 0 2px 4px rgba(255,255,255,0.35), inset 0 -3px 8px rgba(0,0,0,0.6)',
    textShadow: '0 2px 4px rgba(0,0,0,0.9)',
  };
}

export const InvitationExperience: React.FC<InvitationExperienceProps> = ({
  invitation,
  template,
  onUseTemplate,
  className = '',
  onScrollLockChange,
}) => {
  const isMehendiBackdrop =
    template.id === 'luxury-mehendi-backdrop' ||
    template.id.includes('mehendi') ||
    template.id.includes('mehndi');

  const isMiladTemplate =
    template.id === 'mehfil-e-milad' ||
    template.id.includes('milad');

  // Theme styling for the Open Invitation button matched to each template
  const openBtnTheme = useMemo(() => {
    return getOpenInvitationButtonTheme(template.id);
  }, [template.id]);

  // Centralized music configuration for this template:
  // - Mehendi templates use user's uploaded best/Classic.mp3
  // - Rose Gold Blush Royal uses user's uploaded andriih-romantic-romantic-music-601649.mp3
  // - Remaining templates automatically use their matched track from best/
  const musicConfig = getMusicConfigForTemplate(template.id);
  const activeAudioSrc = template.audioPath || musicConfig.audioPath;
  const hasAudio = Boolean(activeAudioSrc);
  const activeTrackTitle = template.suggestedMusic || musicConfig.trackTitle;
  const activeMusicMood = template.musicMood || musicConfig.mood;

  // Skip leading quiet intro on "Ali Kay Sath Hai Zehra Ki Shadi" so vocal/melody syncs tightly with opening animation
  const audioStartOffset = useMemo(() => {
    return activeAudioSrc && activeAudioSrc.includes('ali_kay_sath_hai_zehra_ki_shadi')
      ? 3.5
      : 0;
  }, [activeAudioSrc]);

  // Playback & Timing state
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showInvitationText, setShowInvitationText] = useState(false);
  const [isHeroTextReady, setIsHeroTextReady] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [videoDuration, setVideoDuration] = useState<number>(10);
  const [videoError, setVideoError] = useState(false);
  const [capturedEndFrame, setCapturedEndFrame] = useState<string | null>(null);
  const [, setAudioError] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.88);
  const [viewMode, setViewMode] = useState<'fill' | 'fit'>('fill');

  // Dedicated high-resolution static last-frame images where available
  const staticEndFrameSrc = useMemo(() => {
    switch (template.id) {
      case 'maroon-moonlight-heirloom':
        return '/assets/backgrounds/maroon_wedding_bg.jpg';
      case 'midnight-moonlight-heirloom':
        return '/assets/backgrounds/midnight_wedding_bg.jpg';
      case 'firefly-classic-pearl':
        return '/assets/thumbnails/Firefly_end.jpg';
      case 'mehfil-e-milad':
        return '/assets/thumbnails/Milad_template_end.jpg';
      case 'ginkgo-silk-veil':
        return '/assets/thumbnails/Silk_veil_card.jpg';
      case 'ginkgo-organza-ribbon':
        return '/assets/thumbnails/Envelope_flap_card.jpg';
      default:
        return null;
    }
  }, [template.id]);

  // Capture exact current last frame of video onto a persistent image so scrolling back up never shows first frame
  const captureLastFrame = useCallback(() => {
    const v = videoRef.current;
    if (!v || v.readyState < 2 || v.videoWidth === 0 || v.videoHeight === 0) return;
    try {
      const canvas = document.createElement('canvas');
      canvas.width = v.videoWidth;
      canvas.height = v.videoHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(v, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      if (dataUrl && dataUrl.length > 100) {
        setCapturedEndFrame(dataUrl);
      }
    } catch {
      // Fall back to staticEndFrameSrc if canvas capture is restricted
    }
  }, []);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cardSectionRef = useRef<HTMLDivElement | null>(null);

  // Unlock scrolling strictly after hero card text has appeared
  const isScrollLocked = !isHeroTextReady;

  useEffect(() => {
    if (!showInvitationText) {
      setIsHeroTextReady(false);
      return;
    }
    const timer = setTimeout(() => {
      setIsHeroTextReady(true);
    }, 950);
    return () => clearTimeout(timer);
  }, [showInvitationText]);

  useEffect(() => {
    if (onScrollLockChange) {
      onScrollLockChange(isScrollLocked);
    }
  }, [isScrollLocked, onScrollLockChange]);

  // Ensure iOS Safari WebKit playsinline and muted attributes are set on DOM element
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.setAttribute('playsinline', '');
      videoRef.current.setAttribute('webkit-playsinline', 'true');
      videoRef.current.setAttribute('x5-playsinline', 'true');
      videoRef.current.muted = true;
      videoRef.current.defaultMuted = true;
    }
  }, [template.videoPath]);

  // Clean reset when template changes or mounts - DO NOT AUTOPLAY
  useEffect(() => {
    setHasStarted(false);
    setIsPlaying(false);
    setShowInvitationText(false);
    setIsHeroTextReady(false);
    setVideoEnded(false);
    setVideoError(false);
    setCapturedEndFrame(null);
    setAudioError(false);

    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = audioStartOffset;
    }
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  }, [template.id, template.videoPath, audioStartOffset]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Video metadata loaded: capture precise duration
  const handleLoadedMetadata = () => {
    if (videoRef.current && !isNaN(videoRef.current.duration) && videoRef.current.duration > 0) {
      setVideoDuration(videoRef.current.duration);
    }
  };

  // User presses Play button: starts video and audio synchronously in user touch stack for iOS Safari
  const handleStartPlayback = useCallback(() => {
    setHasStarted(true);
    setShowInvitationText(false);
    setIsHeroTextReady(false);
    setVideoEnded(false);
    setCapturedEndFrame(null);

    window.scrollTo({ top: 0, behavior: 'auto' });
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }

    // Direct synchronous invocation on video DOM element (mandatory for iOS Safari)
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.muted = true;
      try {
        const vPromise = videoRef.current.play();
        if (vPromise && typeof vPromise.then === 'function') {
          vPromise
            .then(() => {
              setIsPlaying(true);
            })
            .catch((err) => {
              console.warn('Video play warning on Safari:', err);
              setIsPlaying(true);
            });
        } else {
          setIsPlaying(true);
        }
      } catch (err) {
        console.warn('Synchronous video play error:', err);
        setIsPlaying(true);
      }
    } else {
      setIsPlaying(true);
    }

    // Direct synchronous invocation on audio DOM element from template's sync offset
    if (audioRef.current && hasAudio) {
      audioRef.current.pause();
      audioRef.current.currentTime = audioStartOffset;
      audioRef.current.loop = true;
      audioRef.current.muted = isMuted;
      audioRef.current.volume = isMuted ? 0 : volume;

      if (!isMuted) {
        try {
          const aPromise = audioRef.current.play();
          if (aPromise && typeof aPromise.then === 'function') {
            aPromise
              .then(() => {
                if (
                  audioStartOffset > 0 &&
                  audioRef.current &&
                  audioRef.current.currentTime < audioStartOffset - 0.3
                ) {
                  audioRef.current.currentTime = audioStartOffset;
                }
              })
              .catch((err) => {
                console.warn('Safari audio autoplay restricted until user un-mutes:', err);
              });
          }
        } catch (err) {
          console.warn('Synchronous audio play error:', err);
        }
      }
    }
  }, [hasAudio, isMuted, volume, audioStartOffset]);

  // Replay from beginning (0s): resets video AND cleanly restarts audio loop from start offset
  const handleReplay = useCallback(() => {
    setShowInvitationText(false);
    setIsHeroTextReady(false);
    setVideoEnded(false);
    setCapturedEndFrame(null);
    setHasStarted(true);

    window.scrollTo({ top: 0, behavior: 'auto' });
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }

    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.muted = true;
      try {
        const vPromise = videoRef.current.play();
        if (vPromise && typeof vPromise.then === 'function') {
          vPromise
            .then(() => setIsPlaying(true))
            .catch((err) => {
              console.warn('Video replay error:', err);
              setIsPlaying(true);
            });
        } else {
          setIsPlaying(true);
        }
      } catch {
        setIsPlaying(true);
      }
    } else {
      setIsPlaying(true);
    }

    // Stop previous audio completely and restart cleanly from start offset
    if (audioRef.current && hasAudio) {
      audioRef.current.pause();
      audioRef.current.currentTime = audioStartOffset;
      audioRef.current.loop = true;
      audioRef.current.muted = isMuted;
      audioRef.current.volume = isMuted ? 0 : volume;

      if (!isMuted) {
        try {
          const aPromise = audioRef.current.play();
          if (aPromise && typeof aPromise.then === 'function') {
            aPromise
              .then(() => {
                if (
                  audioStartOffset > 0 &&
                  audioRef.current &&
                  audioRef.current.currentTime < audioStartOffset - 0.3
                ) {
                  audioRef.current.currentTime = audioStartOffset;
                }
              })
              .catch((err) => {
                console.warn('Safari audio replay error:', err);
              });
          }
        } catch {
          // Ignore audio replay rejection
        }
      }
    }
  }, [hasAudio, isMuted, volume, audioStartOffset]);

  // Precise time synchronization & bespoke text reveal
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const dur = videoRef.current.duration || videoDuration || 10;

    // 1. Text reveal: Reveal at least 3 seconds before the video ends
    const textRevealTime =
      typeof template.textRevealSeconds === 'number'
        ? template.textRevealSeconds
        : Math.max(0, dur - 3.2);
    if (current >= textRevealTime && !showInvitationText) {
      setShowInvitationText(true);
    }

    // 2. Continuous music volume sync
    if (audioRef.current && hasAudio && !isMuted) {
      if (audioRef.current.volume !== volume) {
        audioRef.current.volume = volume;
      }
    }
  };

  // Video reaches natural conclusion: capture final frame, unlock scrolling, keep music looping
  const handleVideoEnded = () => {
    captureLastFrame();
    setVideoEnded(true);
    setIsPlaying(false);
    setShowInvitationText(true);
    setIsHeroTextReady(true);

    if (audioRef.current && hasAudio) {
      audioRef.current.loop = true;
      if (!isMuted && audioRef.current.paused) {
        audioRef.current.play().catch(() => {});
      }
    } else if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  // Video play/pause synchronization
  const handleVideoPlay = () => {
    setIsPlaying(true);
    if (audioRef.current && hasAudio && audioRef.current.paused && !isMuted) {
      if (audioRef.current.currentTime < audioStartOffset) {
        audioRef.current.currentTime = audioStartOffset;
      }
      audioRef.current.play().catch(() => {});
    }
  };

  const handleVideoPause = () => {
    if (!videoEnded) {
      setIsPlaying(false);
    }
  };

  const handleVideoSeeked = () => {
    if (videoEnded) {
      captureLastFrame();
    }
  };

  // Toggle Mute / Unmute
  const handleToggleMute = useCallback(() => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
      if (!nextMuted) {
        audioRef.current.volume = volume;
        if (isPlaying && audioRef.current.paused && !videoEnded) {
          if (videoRef.current) {
            audioRef.current.currentTime = videoRef.current.currentTime + audioStartOffset;
          }
          audioRef.current.play().catch((err) => console.warn('Unmute play error:', err));
        }
      }
    }
  }, [isMuted, isPlaying, videoEnded, volume, audioStartOffset]);

  // Volume slider adjustment
  const handleVolumeChange = useCallback((newVol: number) => {
    setVolume(newVol);
    if (audioRef.current) {
      audioRef.current.volume = newVol;
    }
  }, []);

  // Fallback simulation if video format fails to decode
  useEffect(() => {
    if (videoError && hasStarted && isPlaying) {
      const dur = 10;
      const revealDelay =
        typeof template.textRevealSeconds === 'number'
          ? template.textRevealSeconds
          : Math.max(0, dur - 3);
      const textTimer = setTimeout(() => {
        setShowInvitationText(true);
      }, revealDelay * 1000);

      const endTimer = setTimeout(() => {
        setVideoEnded(true);
        setIsPlaying(false);
        setIsHeroTextReady(true);
        if (audioRef.current && !hasAudio) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        }
      }, dur * 1000);

      return () => {
        clearTimeout(textTimer);
        clearTimeout(endTimer);
      };
    }
  }, [videoError, hasStarted, isPlaying, hasAudio, template.textRevealSeconds]);

  const scrollToContent = () => {
    setShowInvitationText(true);
    setIsHeroTextReady(true);
    if (!videoEnded && videoRef.current) {
      const dur = videoRef.current.duration || videoDuration;
      if (dur && !isNaN(dur)) {
        try {
          videoRef.current.pause();
          videoRef.current.currentTime = Math.max(0, dur - 0.05);
        } catch {
          // Ignore seek errors
        }
      }
    }
    captureLastFrame();
    setVideoEnded(true);
    setTimeout(() => {
      if (cardSectionRef.current) {
        cardSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 30);
  };

  // Resolve custom typography per template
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
      case 'cormorant':
        return 'font-cormorant';
      case 'cinzel':
        return 'font-cinzel';
      case 'marcellus':
        return 'font-marcellus';
      default:
        return 'font-playfair';
    }
  })();

  const isPearlHeirloom = template.id === 'firefly-classic-pearl';
  const isMaroonMoonlight = template.id === 'maroon-moonlight-heirloom';
  const isMidnightMoonlight = template.id === 'midnight-moonlight-heirloom';
  const isMoonlightHeirloom = isMaroonMoonlight || isMidnightMoonlight;

  const isSageGinkgo =
    template.id === 'ginkgo-silk-veil' ||
    template.id === 'ginkgo-organza-ribbon';

  const isStationeryTemplate =
    isPearlHeirloom ||
    isMoonlightHeirloom ||
    template.id === 'regal-emerald-gold-mehndi' ||
    template.id === 'mehfil-e-milad' ||
    template.id.includes('milad') ||
    isSageGinkgo;

  // Determine if template has a light end-frame stationery card
  const isLightCard =
    !isMoonlightHeirloom &&
    (isStationeryTemplate ||
      template.id === 'pakistani-wedding-heritage' ||
      (template.endFrameTextColor &&
        !template.endFrameTextColor.toLowerCase().startsWith('#f') &&
        !template.endFrameTextColor.toLowerCase().startsWith('#d') &&
        !template.endFrameTextColor.toLowerCase().startsWith('#e')));

  // End frame contrast colors tailored per video: Never white text on light cards!
  const coupleNameColor = isMehendiBackdrop
    ? '#FFE68C'
    : template.endFrameTextColor || (isLightCard ? '#2D3828' : '#FFDF9E');
  const lineageColor = isMehendiBackdrop
    ? '#F5D061'
    : template.endFrameSubtextColor || (isLightCard ? '#3E4A37' : '#FBE8DA');
  const kickerColor = isMehendiBackdrop
    ? '#F5D061'
    : template.endFrameKickerColor || (isLightCard ? '#876612' : '#DFC285');
  const pageBg = isLightCard
    ? template.themeColors.background || '#FAF7F5'
    : template.themeColors.background || '#15100e';

  const textShadowPrimary = isMidnightMoonlight
    ? '0 2px 10px rgba(5, 14, 28, 0.94), 0 1px 2px rgba(0, 0, 0, 0.8)'
    : isMaroonMoonlight
    ? '0 2px 10px rgba(24, 4, 9, 0.92), 0 1px 2px rgba(0, 0, 0, 0.78)'
    : isStationeryTemplate
    ? '0 1px 0 rgba(255,255,255,0.55), 0 -1px 0 rgba(0,0,0,0.18)'
    : isLightCard
    ? '0 1px 1px rgba(255,255,255,0.95), 0 2px 10px rgba(90,40,55,0.2)'
    : '0 2px 14px rgba(0,0,0,0.95), 0 0 30px rgba(0,0,0,0.85), 0 1px 3px rgba(0,0,0,1)';

  const textShadowSubtle = isStationeryTemplate && !isMoonlightHeirloom
    ? 'text-letterpress'
    : isLightCard
    ? 'drop-shadow-[0_1px_1px_rgba(255,255,255,0.85)]'
    : 'drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]';

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${
        isScrollLocked
          ? 'h-[100dvh] max-h-[100dvh] overflow-hidden'
          : 'min-h-screen overflow-y-auto'
      } font-lora selection:bg-[#fbe8da] selection:text-[#864e3c] ${className}`}
      style={{
        backgroundColor: pageBg,
      }}
    >
      {/* Wedding background for Pearl & Organza Ribbon Heirloom */}
      {isPearlHeirloom && (
        <div
          className="fixed inset-0 bg-cover bg-center pointer-events-none select-none z-0 opacity-20"
          style={{
            backgroundImage: `url('/assets/backgrounds/wedding_background.jpg')`,
            backgroundPosition: 'center center',
          }}
        />
      )}
      {/* Maroon or Midnight Moonlight floral backdrop behind viewport */}
      {isMoonlightHeirloom && (
        <div
          className="fixed inset-0 bg-cover bg-center pointer-events-none select-none z-0 opacity-30"
          style={{
            backgroundImage: `url('${
              isMidnightMoonlight
                ? '/assets/backgrounds/midnight_wedding_bg.jpg'
                : '/assets/backgrounds/maroon_wedding_bg.jpg'
            }')`,
            backgroundPosition: 'center center',
          }}
        />
      )}
      {/* Central Audio Element: exclusively enabled for templates with music with infinite looping */}
      {hasAudio && (
        <audio
          ref={audioRef}
          src={activeAudioSrc}
          preload="auto"
          loop={true}
          muted={isMuted}
          playsInline
          onLoadedMetadata={() => {
            if (
              !hasStarted &&
              audioStartOffset > 0 &&
              audioRef.current &&
              audioRef.current.currentTime < audioStartOffset
            ) {
              audioRef.current.currentTime = audioStartOffset;
            }
          }}
          onTimeUpdate={(e) => {
            const audioEl = e.currentTarget;
            if (hasStarted && audioStartOffset > 0 && audioEl.currentTime < audioStartOffset - 0.25) {
              audioEl.currentTime = audioStartOffset;
            }
          }}
          onEnded={() => {
            // Safari iOS audio loop fallback: restarts cleanly from start offset
            if (audioRef.current && hasAudio && !isMuted) {
              audioRef.current.currentTime = audioStartOffset;
              audioRef.current.play().catch(() => {});
            }
          }}
          onError={() => {
            console.warn('Audio asset load note for:', activeAudioSrc);
            setAudioError(true);
          }}
        />
      )}

      {/* Floating Audio Controls at top right (only visible when template has active music) */}
      {hasAudio && (
        <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
          <AudioPlayer
            trackTitle={activeTrackTitle}
            musicMood={activeMusicMood}
            isPlaying={isPlaying || (hasStarted && !isMuted)}
            isMuted={isMuted}
            volume={volume}
            onToggleMute={handleToggleMute}
            onVolumeChange={handleVolumeChange}
          />
        </div>
      )}



      {/* Small Replay button placed cleanly at bottom-left (clear of all right-side actions) */}
      {(videoEnded || showInvitationText) && hasStarted && (
        <div className="fixed bottom-5 left-4 z-40">
          <button
            onClick={handleReplay}
            type="button"
            title="Replay video"
            className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/75 hover:bg-black/95 text-[#F5D061] shadow-2xl border border-[#F5D061]/50 backdrop-blur-md transition-all cursor-pointer hover:scale-110 active:scale-95"
            aria-label="Replay"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ========================================================
          1. IMMERSIVE FULL-SCREEN CINEMATIC VIDEO VIEWPORT (100dvh)
          Supports edge-to-edge Full Screen & Fit Video mode
         ======================================================== */}
      <section
        onClick={() => {
          if (!hasStarted) {
            handleStartPlayback();
          }
        }}
        onDoubleClick={() => setViewMode((prev) => (prev === 'fill' ? 'fit' : 'fill'))}
        className="relative w-full h-[100dvh] min-h-[100dvh] flex flex-col items-center justify-between p-0 sm:p-6 lg:p-8 overflow-hidden select-none cursor-pointer"
        style={{
          backgroundColor: pageBg,
        }}
      >
        {/* Background Video / Opening Frame Layer */}
        <div
          className="absolute inset-0 z-0 overflow-hidden flex items-center justify-center"
          style={{
            backgroundColor: pageBg,
          }}
        >
          {/* Ambient diffused background reflection matching video frame colors */}
          <div
            className="absolute inset-0 bg-cover bg-center filter blur-3xl scale-125 opacity-55 pointer-events-none transition-opacity duration-1000"
            style={{
              backgroundImage: `url('${template.thumbnailPath}')`,
            }}
          />

          {/* Smooth radial gradient matching the template's bespoke royal color scheme */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse at center, transparent 35%, ${pageBg} 90%)`,
              opacity: 0.85,
            }}
          />

          {/* Actual Video Element - Full screen edge-to-edge in fill mode, complete uncropped in fit mode */}
          {!videoError && (
            <video
              ref={videoRef}
              src={template.videoPath}
              poster={
                (videoEnded && (staticEndFrameSrc || capturedEndFrame)) || template.thumbnailPath
              }
              playsInline
              webkit-playsinline="true"
              x5-playsinline="true"
              muted
              preload="metadata"
              onLoadedMetadata={handleLoadedMetadata}
              onTimeUpdate={handleTimeUpdate}
              onEnded={handleVideoEnded}
              onPlay={handleVideoPlay}
              onPause={handleVideoPause}
              onSeeked={handleVideoSeeked}
              onError={() => setVideoError(true)}
              className={`relative z-10 w-full h-full ${
                template.aspectRatio === '9:16' || isStationeryTemplate
                  ? 'max-w-[min(100vw,calc(100dvh*9/16),460px)] object-cover'
                  : viewMode === 'fill'
                  ? 'object-cover'
                  : 'object-contain'
              } object-center transition-all duration-300 drop-shadow-[0_12px_45px_rgba(0,0,0,0.85)] brightness-[0.98]`}
            />
          )}

          {/* Persistent Last-Frame Layer across ALL templates so scrolling down & back up never reverts to first frame */}
          {(videoEnded || videoError) && (staticEndFrameSrc || capturedEndFrame) && (
            <img
              src={staticEndFrameSrc || capturedEndFrame || template.thumbnailPath}
              alt={`${template.title} Final Stationery Frame`}
              referrerPolicy="no-referrer"
              className={`absolute inset-y-0 left-1/2 -translate-x-1/2 z-[12] w-full h-full ${
                template.aspectRatio === '9:16' || isStationeryTemplate
                  ? 'max-w-[min(100vw,calc(100dvh*9/16),460px)] object-cover'
                  : viewMode === 'fill'
                  ? 'object-cover'
                  : 'object-contain'
              } object-center pointer-events-none select-none transition-opacity duration-500 opacity-100`}
            />
          )}

          {/* Fallback Graphic Simulation if video fails to decode */}
          {videoError && !(staticEndFrameSrc || capturedEndFrame) && (
            <div className="relative z-10 w-full h-full flex items-center justify-center bg-radial from-[#351b14] via-[#21110c] to-[#120806]">
              <div
                className={`absolute inset-0 ${
                  viewMode === 'fill' ? 'bg-cover' : 'bg-contain'
                } bg-center bg-no-repeat opacity-95 transition-transform duration-3000 ease-out ${
                  videoEnded ? 'scale-105' : 'scale-100'
                }`}
                style={{
                  backgroundImage: `url('${template.thumbnailPath}')`,
                }}
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.25)_0%,transparent_70%)] animate-pulse" />
            </div>
          )}

          {/* Ambient Vignette for contrast (bypassed for stationery heirloom templates to preserve crisp paper contrast) */}
          {!isStationeryTemplate && (
            isLightCard ? (
              <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-[#f2eaee]/50 z-10 pointer-events-none" />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/75 z-10 pointer-events-none" />
            )
          )}

          {/* Seamless bottom fade that organically blends the video into the stationery card with zero gap */}
          <div
            className={`absolute inset-x-0 bottom-0 ${
              isMoonlightHeirloom
                ? 'h-3'
                : isStationeryTemplate
                ? 'h-14 sm:h-16'
                : 'h-36 sm:h-44'
            } pointer-events-none z-[15]`}
            style={{
              background: isMoonlightHeirloom
                ? `linear-gradient(to bottom, transparent 0%, ${pageBg}85 100%)`
                : `linear-gradient(to bottom, transparent 0%, ${pageBg}60 45%, ${pageBg} 100%)`,
            }}
          />
        </div>

        {/* -----------------------------------------------------------------
            A. INITIAL UNSTARTED STATE: CRISP FIRST FRAME (NO BLUR!)
            Floating luxury play button over pristine first frame
           ----------------------------------------------------------------- */}
        {!hasStarted && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-end pb-16 sm:pb-24 p-6 transition-opacity duration-500 pointer-events-none">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleStartPlayback();
              }}
              type="button"
              className="group relative pointer-events-auto flex flex-col items-center justify-center w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer select-none"
              style={{
                background: openBtnTheme.bg,
                borderColor: openBtnTheme.border,
                boxShadow: openBtnTheme.shadow,
              }}
              aria-label="Open Wedding Invitation"
            >
              {/* Inner delicate hairline circular outline */}
              <span
                className="absolute inset-[5px] rounded-full border pointer-events-none"
                style={{ borderColor: openBtnTheme.innerBorder }}
              />

              {/* Sparkle icon at top of circle */}
              <Sparkles
                className="w-4 h-4 mb-1 animate-pulse shrink-0"
                style={{ color: openBtnTheme.accentColor }}
              />

              {/* Stacked Round Circle Text */}
              <span
                className="font-cinzel text-[11px] sm:text-xs font-bold tracking-[0.24em] uppercase leading-tight text-center pl-0.5"
                style={{
                  color: openBtnTheme.textColor,
                  textShadow: openBtnTheme.textShadow,
                }}
              >
                OPEN
              </span>
              <span
                className="font-cinzel text-[8px] sm:text-[9px] font-semibold tracking-[0.22em] uppercase leading-tight text-center pl-0.5 mt-0.5"
                style={{
                  color: openBtnTheme.subtextColor,
                  textShadow: openBtnTheme.textShadow,
                }}
              >
                INVITATION
              </span>

              {/* Subtle decorative dot at bottom of circle */}
              <div
                className="w-1.5 h-1.5 rounded-full mt-1.5 opacity-80"
                style={{ backgroundColor: openBtnTheme.accentColor }}
              />
            </button>
          </div>
        )}

        {/* -----------------------------------------------------------------
            HERO OVERLAY TEXT & CALLIGRAPHY
            For Heirloom Stationery Templates: bespoke ogee-framed container layout
            For other templates: classic responsive typography stack
           ----------------------------------------------------------------- */}
        {isStationeryTemplate ? (
          <StationeryHeroTextBlock
            invitation={invitation}
            template={template}
            showInvitationText={showInvitationText}
            isHeroTextReady={isHeroTextReady}
            scrollToContent={scrollToContent}
          />
        ) : (
          <>
            {/* -----------------------------------------------------------------
                B. TOP KICKER (Revealed strictly at duration - 3 seconds)
               ----------------------------------------------------------------- */}
            <div
              className={`relative z-20 text-center pt-16 sm:pt-8 px-4 max-w-lg mx-auto transition-all duration-1000 ease-out ${
                showInvitationText
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 -translate-y-4 pointer-events-none'
              }`}
            >
              <p
                className={`${kickerFontClass} text-xs sm:text-sm tracking-[0.24em] uppercase font-bold drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]`}
                style={{ color: kickerColor }}
              >
                {isMehendiBackdrop ? 'MEHNDI CEREMONY' : (invitation.eventTitle || 'Wedding Celebration')}
              </p>

              {/* Full Arabic Bismillah */}
              {isMehendiBackdrop && (
                <div className="mt-2.5 mb-1 select-none text-center">
                  <p
                    className="text-2xl sm:text-3xl md:text-4xl text-balance leading-normal font-medium drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
                    style={{
                      fontFamily: '"Amiri", "Scheherazade New", "Traditional Arabic", serif',
                      color: '#FFE68C',
                      direction: 'rtl',
                    }}
                  >
                    بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                  </p>
                </div>
              )}

              <div className="flex items-center justify-center gap-2 mt-2">
                <span className="w-8 h-[1px]" style={{ backgroundColor: kickerColor }}></span>
                <Heart className="w-3 h-3 fill-current" style={{ color: kickerColor }} />
                <span className="w-8 h-[1px]" style={{ backgroundColor: kickerColor }}></span>
              </div>
            </div>

            {/* -----------------------------------------------------------------
                C. COUPLE CALLIGRAPHY & LINEAGE
                (Revealed strictly at duration - 3 seconds or template.textRevealSeconds, prominent & contrast matched)
               ----------------------------------------------------------------- */}
            <div
              className={`relative z-20 text-center my-auto px-4 max-w-xl mx-auto flex flex-col items-center transition-all duration-1000 ease-out ${
                showInvitationText
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-6 pointer-events-none'
              }`}
            >
              {/* Groom Name with responsive clamp so it never overflows */}
              <h1
                className={`${calligraphyFontClass} font-normal leading-[1.08] tracking-wide text-balance break-words max-w-full px-2`}
                style={{
                  color: coupleNameColor,
                  fontSize: 'clamp(2.1rem, 7.2vw, 4rem)',
                  textShadow: textShadowPrimary,
                }}
              >
                {isMehendiBackdrop ? (
                  <>
                    <span className="block">Dr Mohammad</span>
                    <span className="block mt-0.5">Danyal Bawa</span>
                  </>
                ) : (
                  invitation.groomName
                )}
              </h1>

              {/* Groom Parents */}
              <div className={`my-1 space-y-0.5 text-center ${textShadowSubtle} max-w-md mx-auto`}>
                <p
                  className="font-lora text-xs sm:text-sm font-medium leading-relaxed"
                  style={{ color: lineageColor }}
                >
                  {isMehendiBackdrop
                    ? 'Son of Mr and Mrs Sajjad Hussain Bawa'
                    : invitation.groomParents}
                </p>
                {invitation.groomEducation && !isMehendiBackdrop && (
                  <p
                    className={`${kickerFontClass} text-[11px] sm:text-xs tracking-wider font-semibold`}
                    style={{ color: kickerColor }}
                  >
                    {invitation.groomEducation}
                  </p>
                )}
              </div>

              {/* Balanced Ampersand */}
              <div className="my-0.5 flex items-center justify-center">
                <span
                  className={`font-script text-2xl sm:text-3.5xl italic ${textShadowSubtle}`}
                  style={{ color: kickerColor }}
                >
                  &
                </span>
              </div>

              {/* Bride Name with responsive clamp */}
              <h1
                className={`${calligraphyFontClass} font-normal leading-[1.08] tracking-wide text-balance break-words max-w-full px-2`}
                style={{
                  color: coupleNameColor,
                  fontSize: 'clamp(2.1rem, 7.2vw, 4rem)',
                  textShadow: textShadowPrimary,
                }}
              >
                {isMehendiBackdrop ? (
                  <>
                    <span className="block">Dr. Maham</span>
                    <span className="block mt-0.5">Fatima</span>
                  </>
                ) : (
                  invitation.brideName
                )}
              </h1>

              {/* Bride Parents */}
              <div className={`my-1.5 space-y-0.5 text-center ${textShadowSubtle} max-w-md mx-auto`}>
                <p
                  className="font-lora text-xs sm:text-sm font-medium leading-relaxed"
                  style={{ color: lineageColor }}
                >
                  {isMehendiBackdrop
                    ? 'Daughter of Mr and Mrs Aftab Alam Rajani'
                    : invitation.brideParents}
                </p>
                {invitation.brideEducation && !isMehendiBackdrop && (
                  <p
                    className={`${kickerFontClass} text-[11px] sm:text-xs tracking-wider font-semibold`}
                    style={{ color: kickerColor }}
                  >
                    {invitation.brideEducation}
                  </p>
                )}
              </div>

              {/* Date & Venue on Hero Overlay before scroll */}
              <div className={`mt-3 mb-1 flex flex-col items-center gap-1.5 text-center ${textShadowSubtle}`}>
                <div
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs sm:text-sm font-semibold shadow-md backdrop-blur-xs"
                  style={{
                    borderColor: isMehendiBackdrop ? 'rgba(245, 208, 97, 0.45)' : 'rgba(255, 255, 255, 0.25)',
                    backgroundColor: isMehendiBackdrop ? 'rgba(6, 35, 23, 0.75)' : 'rgba(0, 0, 0, 0.35)',
                    color: isMehendiBackdrop ? '#FFE68C' : kickerColor,
                  }}
                >
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  <span className="font-cormorant font-bold text-sm sm:text-base tracking-wider">
                    {isMehendiBackdrop ? '18th of December 2026' : (invitation.eventDate ? formatHeroDate(invitation.eventDate) : '18th of December 2026')}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs sm:text-sm">
                  <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: isMehendiBackdrop ? '#F5D061' : kickerColor }} />
                  <span
                    className="font-cormorant font-bold text-sm sm:text-base tracking-wide"
                    style={{ color: isMehendiBackdrop ? '#F5D061' : coupleNameColor }}
                  >
                    {isMehendiBackdrop
                      ? 'Flat A-2 Katchi Apartment, Gurumandir'
                      : isPearlHeirloom
                      ? 'Grand Palace'
                      : (invitation.venueName === 'Grand Palace Shahra-e-Faisal' ? 'Grand Palace' : invitation.venueName || 'Grand Palace')}
                  </span>
                </div>
              </div>
            </div>

            {/* -----------------------------------------------------------------
                D. BOTTOM SCROLL PROMPT: Prominent Jumping Pill raised cleanly above corner buttons
                (Revealed once all hero card text finishes appearing)
               ----------------------------------------------------------------- */}
            <div
              className={`relative z-30 flex flex-col items-center pb-20 sm:pb-16 transition-all duration-700 ease-out ${
                showInvitationText && isHeroTextReady
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 translate-y-4 pointer-events-none'
              }`}
            >
              <button
                onClick={scrollToContent}
                type="button"
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-full border-2 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform hover:scale-105 active:scale-95 cursor-pointer ${
                  showInvitationText && isHeroTextReady ? 'animate-bounce' : ''
                }`}
                style={{
                  backgroundColor: isMehendiBackdrop
                    ? 'rgba(5, 35, 23, 0.92)'
                    : isLightCard
                    ? 'rgba(66, 27, 36, 0.92)'
                    : 'rgba(20, 12, 10, 0.88)',
                  borderColor: isMehendiBackdrop ? '#F5D061' : '#E8C98B',
                }}
                aria-label="Scroll down to view full wedding ceremony details"
              >
                <span
                  className={`${kickerFontClass} text-[10px] sm:text-xs tracking-[0.22em] uppercase font-bold`}
                  style={{
                    color: isMehendiBackdrop ? '#FFE68C' : '#FFF6E5',
                  }}
                >
                  SCROLL DOWN
                </span>
                <ChevronDown
                  className="w-4 h-4 shrink-0"
                  style={{ color: isMehendiBackdrop ? '#F5D061' : '#E8C98B' }}
                />
              </button>
            </div>
          </>
        )}
      </section>

      {/* ========================================================
          2. MAGNIFICENT WEDDING STATIONERY CARD DETAILS
          (Seamlessly scrolls below the video, with floral borders,
          leaves, royal monogram, and bespoke background per video)
         ======================================================== */}
      <div ref={cardSectionRef} className="w-full">
        <WeddingStationeryCard
          invitation={invitation}
          template={template}
          onUseTemplate={onUseTemplate}
        />
      </div>
    </div>
  );
};
