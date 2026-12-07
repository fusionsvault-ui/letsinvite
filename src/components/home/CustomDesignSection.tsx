import React from 'react';
import { Sparkles, Palette, Image as ImageIcon, MessageCircle, ArrowRight } from 'lucide-react';
import { getStudioWhatsAppUrl, STUDIO_WHATSAPP_DISPLAY } from '../../utils/share';

interface CustomDesignSectionProps {
  className?: string;
}

export const CustomDesignSection: React.FC<CustomDesignSectionProps> = ({ className = '' }) => {
  const customInspirationUrl = getStudioWhatsAppUrl(
    "Salam! I'd like to share my design inspiration and request a custom invitation design on Let's Invite."
  );

  const pillars = [
    {
      icon: Palette,
      title: 'Tailored to Your Requirements',
      description:
        'From color palettes and floral borders to custom animations, bilingual Urdu & English calligraphy, and soundtracks—every detail is built around your event.',
    },
    {
      icon: ImageIcon,
      title: 'Inspired by Your Reference',
      description:
        'Have a card photo, wedding theme, outfit shade, or Pinterest inspiration? Show us your reference and we will create a bespoke animated invite to match it.',
    },
    {
      icon: Sparkles,
      title: 'Any Function or Celebration',
      description:
        'Whether it is a royal Nikah, Barat, Walima, Dholki, Mehendi, or Mehfil-e-Milad, we design exclusive stationery crafted solely for your family.',
    },
  ];

  return (
    <section
      id="custom-design-studio"
      className={`py-16 sm:py-22 bg-[#2b0c13] text-[#FFF6E5] border-y border-[#4a1c27] relative overflow-hidden ${className}`}
    >
      {/* Subtle warm ambient highlights */}
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#c49b4c]/12 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#864e3c]/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center justify-center lg:justify-start gap-2.5">
              <span className="h-px w-7 bg-[#E8C98B]" />
              <span className="font-jost text-[11px] uppercase tracking-[0.24em] font-semibold text-[#E8C98B]">
                Bespoke Design Studio
              </span>
            </div>

            <h2 className="font-playfair text-3xl sm:text-4xl font-bold leading-tight text-[#FFF6E5]">
              Any Custom Design, Crafted From Your{' '}
              <span className="italic font-serif font-normal text-[#E8C98B]">
                Vision &amp; Inspiration
              </span>
            </h2>

            <p className="font-lora text-sm sm:text-base text-[#f0dfd0]/90 leading-relaxed">
              Looking for something beyond our signature templates? We can create any custom
              digital invitation as per your exact requirements—or simply show us your design
              inspiration, and our studio will craft it to match your style.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <a
                href={customInspirationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#E8C98B] hover:bg-[#f1d8a3] text-[#281014] font-playfair font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 group"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Share Your Design Inspiration</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <p className="font-lora text-xs text-[#d6beae]">
              Direct studio WhatsApp: {STUDIO_WHATSAPP_DISPLAY} · Send screenshots, moodboards, or ideas
            </p>
          </div>

          {/* Right 3 Bespoke Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-5 sm:p-6 rounded-2xl bg-white/[0.06] border border-[#E8C98B]/20 backdrop-blur-xs flex flex-col lg:flex-row items-start gap-4 hover:bg-white/[0.09] transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#3d131d] border border-[#E8C98B]/35 text-[#E8C98B] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-lg font-bold text-[#FFF6E5]">
                      {item.title}
                    </h3>
                    <p className="font-lora text-xs sm:text-sm text-[#e8d6c7]/90 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
