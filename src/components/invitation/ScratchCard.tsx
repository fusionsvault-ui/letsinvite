import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Sparkles, Heart } from 'lucide-react';

interface ScratchCardProps {
  hiddenMessage: string;
  onRevealed?: () => void;
  className?: string;
  themePrimaryColor?: string;
  templateId?: string;
  isFirefly?: boolean;
}

interface ScratchPalette {
  gradientStops: [string, string, string, string];
  glitterColors: string[];
  sparkleStarColor: string;
  heartStrokeColor: string;
  heartFillColor: string;
  scratchText: string;
  cardBorder: string;
  cardBg: string;
  revealedTitle: string;
  revealedText: string;
  revealedIcon: string;
  buttonBg: string;
  buttonText: string;
  buttonBorder: string;
}

function getScratchPalette(templateId?: string, primaryColor: string = '#864e3c'): ScratchPalette {
  const id = templateId?.toLowerCase() || '';
  const p = primaryColor.toLowerCase();

  // 00. Midnight Navy & Moonlight Heirloom (Midnight navy satin & moonlit champagne pearl glitter foil)
  if (id === 'midnight-moonlight-heirloom' || id.includes('midnight')) {
    return {
      gradientStops: ['#163761', '#224F87', '#0E2442', '#071326'],
      glitterColors: [
        'rgba(246, 214, 138, 0.96)', // Moonlight Champagne Gold
        'rgba(255, 246, 229, 0.95)', // Luminous Pearl Ivory
        'rgba(232, 201, 139, 0.92)', // Antique Gold Thread
        'rgba(255, 215, 0, 0.85)',   // Fine 24k Gold Sparkle
        'rgba(245, 230, 211, 0.92)', // Cream Blossom Petal
      ],
      sparkleStarColor: '#FFF6E5',
      heartStrokeColor: '#F6D68A',
      heartFillColor: 'rgba(246, 214, 138, 0.24)',
      scratchText: '#FFF6E5',
      cardBorder: '#E8C98B',
      cardBg: '#091A30',
      revealedTitle: '#F6D68A',
      revealedText: '#FFF6E5',
      revealedIcon: '#E8C98B',
      buttonBg: '#E8C98B',
      buttonText: '#08172B',
      buttonBorder: '#FFF6E5',
    };
  }

  // 0a. Maroon Velvet & Moonlight Heirloom (Velvet maroon & champagne pearl glitter foil)
  if (id === 'maroon-moonlight-heirloom' || id.includes('maroon') || id.includes('moonlight')) {
    return {
      gradientStops: ['#5E1A2A', '#85283E', '#4A1320', '#290810'],
      glitterColors: [
        'rgba(246, 214, 138, 0.96)', // Moonlight Champagne Gold
        'rgba(255, 246, 229, 0.95)', // Luminous Pearl Ivory
        'rgba(232, 201, 139, 0.92)', // Antique Gold Thread
        'rgba(255, 215, 0, 0.85)',   // Fine 24k Gold Sparkle
        'rgba(245, 230, 211, 0.92)', // Cream Rose Petal
      ],
      sparkleStarColor: '#FFF6E5',
      heartStrokeColor: '#F6D68A',
      heartFillColor: 'rgba(246, 214, 138, 0.24)',
      scratchText: '#FFF6E5',
      cardBorder: '#E8C98B',
      cardBg: '#2E0B14',
      revealedTitle: '#F6D68A',
      revealedText: '#FFF6E5',
      revealedIcon: '#E8C98B',
      buttonBg: '#E8C98B',
      buttonText: '#2C0A12',
      buttonBorder: '#FFF6E5',
    };
  }

  // 0. Pearl & Organza Ribbon Heirloom (Sparkling rose-pink glitter foil matching card palette)
  if (
    id === 'firefly-classic-pearl' ||
    id.includes('pearl') ||
    id.includes('organza') ||
    p === '#361a29' ||
    p === '#56384a'
  ) {
    return {
      gradientStops: ['#7A2E54', '#B85886', '#943E69', '#541D3A'],
      glitterColors: [
        'rgba(255, 182, 193, 0.98)', // Rose Quartz Diamond
        'rgba(255, 105, 180, 0.95)', // Radiant Pink Shimmer
        'rgba(255, 230, 240, 0.98)', // Starlight Blush
        'rgba(244, 114, 182, 0.92)', // Pink Glitter
        'rgba(255, 215, 0, 0.85)',   // 24k Fine Starlight Dust
        'rgba(251, 207, 232, 0.95)', // Pastel Pink Sparkle
      ],
      sparkleStarColor: '#FFF5F8',
      heartStrokeColor: '#FFAEC9',
      heartFillColor: 'rgba(255, 174, 201, 0.28)',
      scratchText: '#FFF0F5',
      cardBorder: '#D896B2',
      cardBg: '#FFF8FA',
      revealedTitle: '#5C2241',
      revealedText: '#482035',
      revealedIcon: '#D87A9E',
      buttonBg: '#7A2E54',
      buttonText: '#FFF0F5',
      buttonBorder: '#D896B2',
    };
  }

  // 1. Emerald Green Mehndi Collection (Flagship)
  if (
    id.includes('mehendi') ||
    id.includes('mehndi') ||
    id === 'luxury-mehendi-backdrop' ||
    id === 'regal-emerald-gold-mehndi' ||
    p === '#143821'
  ) {
    return {
      gradientStops: ['#073f2e', '#0f523d', '#0a4230', '#04271c'],
      glitterColors: [
        'rgba(255, 215, 0, 0.95)',   // 24k Pure Gold
        'rgba(255, 235, 140, 0.85)',  // Warm Luminous Gold
        'rgba(52, 211, 153, 0.85)',   // Emerald Glimmer
        'rgba(255, 255, 230, 0.9)',   // Champagne Diamond
        'rgba(250, 204, 21, 0.9)',    // Vibrant Yellow Gold
      ],
      sparkleStarColor: '#FFFDF0',
      heartStrokeColor: '#FFD700',
      heartFillColor: 'rgba(255, 215, 0, 0.18)',
      scratchText: '#FFE68C',
      cardBorder: '#D4AF37',
      cardBg: '#072b1f',
      revealedTitle: '#FFE68C',
      revealedText: '#E8D7B0',
      revealedIcon: '#F5D061',
      buttonBg: '#F5D061',
      buttonText: '#072418',
      buttonBorder: '#FFE68C',
    };
  }

  // 2. Sage Ginkgo Heirloom (Lush sage + antique gold + diamond dust)
  if (id.includes('ginkgo') || p === '#2d3828' || p === '#2b3526' || p.startsWith('#2')) {
    return {
      gradientStops: ['#2D3828', '#45563D', '#364430', '#1C2419'],
      glitterColors: [
        'rgba(212, 175, 55, 0.95)',   // Antique Gold
        'rgba(167, 243, 208, 0.85)',  // Sage Emerald Crystal
        'rgba(254, 243, 199, 0.9)',   // Warm Champagne
        'rgba(255, 255, 255, 0.95)',  // Diamond White
        'rgba(202, 138, 4, 0.85)',    // Deep Bronze Gold
      ],
      sparkleStarColor: '#FFFFFF',
      heartStrokeColor: '#D4AF37',
      heartFillColor: 'rgba(212, 175, 55, 0.2)',
      scratchText: '#F5F7EC',
      cardBorder: '#B8C0A6',
      cardBg: '#F9FAF5',
      revealedTitle: '#2D3828',
      revealedText: '#3E4A37',
      revealedIcon: '#9C8B5E',
      buttonBg: '#2D3828',
      buttonText: '#F9FAF5',
      buttonBorder: '#B8C0A6',
    };
  }

  // 3. Burgundy Velvet Royal Heritage (Crimson ruby + 24k gold + rose crystals)
  if (id.includes('burgundy') || id.includes('velvet')) {
    return {
      gradientStops: ['#4A0A14', '#781524', '#590E1B', '#2B040A'],
      glitterColors: [
        'rgba(255, 215, 0, 0.95)',   // Royal Gold
        'rgba(255, 51, 102, 0.9)',    // Ruby Red Sparkle
        'rgba(255, 182, 193, 0.85)',  // Rose Gold
        'rgba(255, 248, 220, 0.95)',  // Champagne Starlight
        'rgba(251, 191, 36, 0.9)',    // Gilded Amber
      ],
      sparkleStarColor: '#FFFDF0',
      heartStrokeColor: '#FFD700',
      heartFillColor: 'rgba(255, 51, 102, 0.22)',
      scratchText: '#FFF2DB',
      cardBorder: '#D4AF37',
      cardBg: '#1C080A',
      revealedTitle: '#FFE68C',
      revealedText: '#F5D061',
      revealedIcon: '#FFD700',
      buttonBg: '#D4AF37',
      buttonText: '#1C080A',
      buttonBorder: '#FFE68C',
    };
  }

  // 4. Pakistani Wedding Heritage / Sacred Nikah
  if (id.includes('heritage') || id.includes('nikah') || id.includes('pakistani')) {
    return {
      gradientStops: ['#0C2E1B', '#175432', '#104026', '#061F11'],
      glitterColors: [
        'rgba(255, 215, 0, 0.95)',   // Imperial Gold
        'rgba(16, 185, 129, 0.85)',  // Sacred Emerald
        'rgba(253, 230, 138, 0.9)',  // Golden Amber
        'rgba(255, 255, 255, 0.95)', // White Diamond
      ],
      sparkleStarColor: '#FFFFFF',
      heartStrokeColor: '#FFD700',
      heartFillColor: 'rgba(255, 215, 0, 0.22)',
      scratchText: '#FFF8E7',
      cardBorder: '#C59D58',
      cardBg: '#F7F6F0',
      revealedTitle: '#143821',
      revealedText: '#2D5539',
      revealedIcon: '#C59D58',
      buttonBg: '#143821',
      buttonText: '#FFF8E7',
      buttonBorder: '#C59D58',
    };
  }

  // 5. Palace Gates & Amber Gold
  if (id.includes('palace') || id.includes('gate') || id.includes('gold') || p === '#dfc285') {
    return {
      gradientStops: ['#6B4512', '#9E6920', '#855618', '#3F2708'],
      glitterColors: [
        'rgba(255, 223, 0, 0.95)',   // 24k Gold
        'rgba(245, 158, 11, 0.9)',   // Amber Gold
        'rgba(254, 240, 138, 0.95)', // Sunburst Gold
        'rgba(255, 255, 255, 0.9)',  // White Diamond
      ],
      sparkleStarColor: '#FFFDF0',
      heartStrokeColor: '#FFDF00',
      heartFillColor: 'rgba(255, 223, 0, 0.22)',
      scratchText: '#FFF8E7',
      cardBorder: '#D4AF37',
      cardBg: '#191416',
      revealedTitle: '#FFE68C',
      revealedText: '#DFC285',
      revealedIcon: '#FFD700',
      buttonBg: '#D4AF37',
      buttonText: '#191416',
      buttonBorder: '#FFE68C',
    };
  }

  // 6. Rose Gold Blush Royal
  if (id.includes('rose-gold') || id.includes('blush')) {
    return {
      gradientStops: ['#5C2533', '#8C3D50', '#702F40', '#3E1521'],
      glitterColors: [
        'rgba(251, 113, 133, 0.95)', // Rose Gold
        'rgba(254, 205, 211, 0.9)',  // Soft Blush
        'rgba(255, 215, 0, 0.85)',   // Champagne Gold
        'rgba(255, 255, 255, 0.95)', // Diamond Sparkle
      ],
      sparkleStarColor: '#FFFFFF',
      heartStrokeColor: '#FB7185',
      heartFillColor: 'rgba(251, 113, 133, 0.2)',
      scratchText: '#FFF0F3',
      cardBorder: '#C99A77',
      cardBg: '#FDF7F4',
      revealedTitle: '#421B24',
      revealedText: '#5A2D38',
      revealedIcon: '#C99A77',
      buttonBg: '#8B4858',
      buttonText: '#FFF0F3',
      buttonBorder: '#C99A77',
    };
  }

  // 7. Classic Pearl / Heirloom Mauve (Default)
  return {
    gradientStops: ['#544450', '#786273', '#63505F', '#3B2E37'],
    glitterColors: [
      'rgba(255, 255, 255, 0.95)', // Iridescent Pearl
      'rgba(254, 205, 211, 0.85)', // Rose Shimmer
      'rgba(255, 220, 130, 0.9)',  // Starlight Gold
      'rgba(224, 231, 255, 0.8)',  // Ethereal Blue-Violet
    ],
    sparkleStarColor: '#FFFFFF',
    heartStrokeColor: '#FFE68C',
    heartFillColor: 'rgba(255, 230, 140, 0.2)',
    scratchText: '#FFF8FA',
    cardBorder: '#D6C6CF',
    cardBg: '#FAF6F8',
    revealedTitle: '#3F343C',
    revealedText: '#5A4A55',
    revealedIcon: '#8A6E7B',
    buttonBg: '#3F343C',
    buttonText: '#FAF6F8',
    buttonBorder: '#D6C6CF',
  };
}

/**
 * Draws a sculpted romantic heart path on the 2D canvas
 */
function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number) {
  ctx.beginPath();
  const topCurveHeight = height * 0.32;
  ctx.moveTo(x, y + topCurveHeight);
  // Top left lobe
  ctx.bezierCurveTo(x, y, x - width / 2, y, x - width / 2, y + topCurveHeight);
  // Bottom left curve to tip
  ctx.bezierCurveTo(x - width / 2, y + (height + topCurveHeight) / 2, x, y + (height + topCurveHeight) / 2, x, y + height);
  // Bottom right curve from tip
  ctx.bezierCurveTo(x, y + (height + topCurveHeight) / 2, x + width / 2, y + (height + topCurveHeight) / 2, x + width / 2, y + topCurveHeight);
  // Top right lobe
  ctx.bezierCurveTo(x + width / 2, y, x, y, x, y + topCurveHeight);
  ctx.closePath();
}

/**
 * Draws a 4-point diamond sparkle star on the canvas
 */
function drawSparkleStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, color: string) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = radius * 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy - radius);
  ctx.quadraticCurveTo(cx, cy, cx + radius, cy);
  ctx.quadraticCurveTo(cx, cy, cx, cy + radius);
  ctx.quadraticCurveTo(cx, cy, cx - radius, cy);
  ctx.quadraticCurveTo(cx, cy, cx, cy - radius);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export const ScratchCard: React.FC<ScratchCardProps> = ({
  hiddenMessage,
  onRevealed,
  className = '',
  themePrimaryColor = '#864e3c',
  templateId = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);
  const [, setScratchPercent] = useState(0);

  const palette = getScratchPalette(templateId, themePrimaryColor);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    // 1. Bespoke Linear Metallic Gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, palette.gradientStops[0]);
    gradient.addColorStop(0.35, palette.gradientStops[1]);
    gradient.addColorStop(0.7, palette.gradientStops[2]);
    gradient.addColorStop(1, palette.gradientStops[3]);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 2. Multi-toned glittering specks (450+ particles in theme colors)
    const colors = palette.glitterColors;
    for (let i = 0; i < 480; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const r = Math.random() * 2.2 + 0.5;
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Sparkling 4-point Diamond Glitter Stars
    const starCount = 28;
    for (let i = 0; i < starCount; i++) {
      const sx = 15 + Math.random() * (width - 30);
      const sy = 15 + Math.random() * (height - 30);
      const starRadius = Math.random() * 5 + 3;
      const starColor = colors[i % colors.length];
      drawSparkleStar(ctx, sx, sy, starRadius, starColor);
    }

    // 4. Central Romantic Heart Motif Emblem (Sculpted metallic double heart)
    const heartWidth = 84;
    const heartHeight = 72;
    const heartX = width / 2;
    const heartY = height / 2 - 20;

    // Outer heart glow & fill
    ctx.save();
    ctx.shadowColor = palette.heartStrokeColor;
    ctx.shadowBlur = 14;
    drawHeart(ctx, heartX, heartY, heartWidth, heartHeight);
    ctx.fillStyle = palette.heartFillColor;
    ctx.fill();

    // Outer heart golden stroke
    ctx.strokeStyle = palette.heartStrokeColor;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Inner heart accent
    drawHeart(ctx, heartX, heartY + 4, heartWidth * 0.72, heartHeight * 0.72);
    ctx.strokeStyle = palette.heartStrokeColor;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();

    // Small heart center highlight
    drawSparkleStar(ctx, heartX, heartY + heartHeight * 0.45, 6, palette.sparkleStarColor);

    // 5. Elegant Callout Text under Heart
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
    ctx.shadowBlur = 4;
    ctx.fillStyle = palette.scratchText;
    ctx.font = 'italic 20px "Pinyon Script", cursive';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Scratch Heart to Reveal', width / 2, height - 36);

    ctx.font = 'bold 9px "Cinzel", Georgia, serif';
    ctx.letterSpacing = '2.5px';
    ctx.fillText('SECRET WEDDING BLESSING', width / 2, height - 16);
    ctx.restore();
  }, [palette]);

  useEffect(() => {
    initCanvas();
  }, [initCanvas]);

  const scratch = (clientX: number, clientY: number) => {
    if (isRevealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 32, 0, Math.PI * 2, false);
    ctx.fill();

    checkScratchProgress();
  };

  const checkScratchProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    try {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;
      let clearPixels = 0;
      const totalPixels = pixels.length / 4;

      for (let i = 3; i < pixels.length; i += 64) {
        if (pixels[i] === 0) {
          clearPixels++;
        }
      }

      const percent = Math.round((clearPixels / (totalPixels / 16)) * 100);
      setScratchPercent(percent);

      if (percent > 38 && !isRevealed) {
        setIsRevealed(true);
        if (onRevealed) onRevealed();
      }
    } catch {
      // Ignored if canvas tainted
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsScratching(true);
    scratch(e.clientX, e.clientY);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isScratching) return;
    scratch(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    setIsScratching(false);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    setIsScratching(true);
    const touch = e.touches[0];
    if (touch) scratch(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!isScratching) return;
    if (e.cancelable) {
      e.preventDefault();
    }
    const touch = e.touches[0];
    if (touch) scratch(touch.clientX, touch.clientY);
  };

  const revealAll = () => {
    setIsRevealed(true);
    if (onRevealed) onRevealed();
  };

  return (
    <div className={`relative w-full max-w-[325px] sm:max-w-md mx-auto select-none ${className}`} ref={containerRef}>
      {/* Outer Romantic Heart-themed Scratch Box with soft glitter aura */}
      <div
        className="relative w-full aspect-[16/11] min-h-[210px] sm:min-h-[240px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border-2 flex items-center justify-center p-4 sm:p-7 text-center backdrop-blur-md transition-all duration-300"
        style={{
          backgroundColor: palette.cardBg,
          borderColor: palette.cardBorder,
        }}
      >
        {/* Revealed Content underneath */}
        <div className="relative z-0 flex flex-col items-center justify-center p-2 text-center">
          <div className="flex items-center justify-center gap-1.5 mb-1.5">
            <Heart className="w-5 h-5 fill-current animate-pulse" style={{ color: palette.revealedIcon }} />
            <Sparkles className="w-4 h-4" style={{ color: palette.revealedIcon }} />
          </div>
          <h4
            className="font-pinyon text-2xl sm:text-3xl leading-none mb-1 text-letterpress"
            style={{ color: palette.revealedTitle }}
          >
            Heartfelt Blessing
          </h4>
          <p
            className="font-lora text-xs sm:text-sm leading-relaxed max-w-[280px] mx-auto italic text-letterpress"
            style={{ color: palette.revealedText }}
          >
            "{hiddenMessage || 'May Allah bless this union with immense love, joy, and eternal companionship.'}"
          </p>
        </div>

        {/* Scratchable Canvas with Heart Emblem & Theme-matched Glitter */}
        <canvas
          ref={canvasRef}
          width={400}
          height={275}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseUp}
          className={`absolute inset-0 w-full h-full cursor-pointer z-10 transition-opacity duration-700 ${
            isRevealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          style={{ touchAction: 'none' }}
        />
      </div>

      {/* Manual Tap to Reveal Button for accessibility */}
      {!isRevealed && (
        <div className="mt-2.5 text-center">
          <button
            onClick={revealAll}
            type="button"
            className="text-[11px] font-semibold tracking-wider uppercase underline hover:opacity-80 transition-opacity cursor-pointer font-cormorant"
            style={{ color: palette.cardBorder }}
          >
            ✨ Tap here to reveal blessing
          </button>
        </div>
      )}
    </div>
  );
};
