import React, { useState } from 'react';
import { ArrowRight, Play, Check, MessageCircle } from 'lucide-react';
import { getTemplateById } from '../../data/templates';
import { InvitationTemplate } from '../../types';
import { getStudioWhatsAppUrl, STUDIO_WHATSAPP_DISPLAY } from '../../utils/share';

interface HeroProps {
  onExplore: () => void;
  onViewDemo: () => void;
  onSelectTemplate?: (template: InvitationTemplate) => void;
  className?: string;
}

export const Hero: React.FC<HeroProps> = ({
  onExplore,
  onViewDemo,
  onSelectTemplate,
  className = '',
}) => {
  const maroonTemplate = getTemplateById('maroon-moonlight-heirloom');
  const ginkgoSilkTemplate = getTemplateById('ginkgo-silk-veil');
  const ginkgoOrganzaTemplate = getTemplateById('ginkgo-organza-ribbon');

  const showcases = [
    {
      key: 'maroon',
      label: 'Maroon Velvet',
      subtitle: 'Candlelit Roses & Moonlight Bow',
      template: maroonTemplate,
      names: { groom: 'Dr Mohammad Danyal Bawa', bride: 'Dr. Maham Fatima' },
      eventLine: 'Wedding Ceremony · Grand Palace',
      accentBg: '#381018',
      accentText: '#E8C98B',
    },
    {
      key: 'ginkgo',
      label: 'Sage Ginkgo',
      subtitle: 'Silk Veil & Gold Wax Seal',
      template: ginkgoSilkTemplate,
      names: { groom: 'Zainab & Bilal', bride: 'Sage Ginkgo Suite' },
      eventLine: 'Heirloom Nikah & Reception',
      accentBg: '#2D3828',
      accentText: '#D9DFC8',
    },
    {
      key: 'ginkgo-organza',
      label: 'Ginkgo Organza',
      subtitle: 'Pearl Ribbon & Embossed Arch',
      template: ginkgoOrganzaTemplate,
      names: { groom: 'Amina & Hamza', bride: 'Botanical Relief' },
      eventLine: 'Signature Celebration Card',
      accentBg: '#2B3526',
      accentText: '#E5EAD8',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeShowcase = showcases[activeIndex] || showcases[0];

  const handlePreviewActive = () => {
    if (onSelectTemplate && activeShowcase.template) {
      onSelectTemplate(activeShowcase.template);
    } else {
      onViewDemo();
    }
  };

  const customizeWhatsappUrl = getStudioWhatsAppUrl(
    `Salam! I'd like to customize the "${activeShowcase.template?.title || activeShowcase.label}" invitation design on Let's Invite.`
  );

  const directChatUrl = getStudioWhatsAppUrl(
    "Salam! I'm interested in booking a digital invitation on Let's Invite."
  );

  // Secondary card behind primary phone shows the alternate Maroon / Ginkgo template
  const secondaryShowcase = activeIndex === 0 ? showcases[1] : showcases[0];

  return (
    <section className={`relative w-full overflow-hidden bg-wedding-texture py-14 lg:py-22 ${className}`}>
      {/* Subtle ambient background warmth */}
      <div className="absolute -top-24 right-0 w-[440px] h-[440px] bg-[#ead7c7]/45 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#c49b4c]/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Clean Editorial Luxury Copy */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            {/* Clean Editorial Hairline Eyebrow */}
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <span className="h-px w-8 bg-[#c49b4c]" />
              <span className="font-jost text-[11px] sm:text-xs tracking-[0.26em] uppercase font-semibold text-[#581825]">
                Bespoke Digital Stationery · Let&apos;s Invite
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#281914] leading-[1.12] tracking-tight">
              Luxury Animated Invitations{' '}
              <span className="text-[#581825] italic font-serif font-normal">Crafted for Timeless</span>{' '}
              Celebrations
            </h1>

            {/* Subtitle */}
            <p className="font-lora text-base sm:text-lg text-[#5d473c] leading-relaxed max-w-xl mx-auto lg:mx-0">
              Choose your favorite reveal—from Maroon Velvet &amp; Moonlight Roses to Sage Ginkgo
              Silk—or share your own design inspiration on WhatsApp and we will craft any custom
              invitation tailored to your exact requirements.
            </p>

            {/* Clean Value Points */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs sm:text-sm font-medium text-[#543f35] pt-1">
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#864e3c]" />
                <span>Cinematic Envelope Reveals</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#864e3c]" />
                <span>Custom Design From Your Inspiration</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#864e3c]" />
                <span>Direct WhatsApp Customization</span>
              </span>
            </div>

            {/* Action Buttons: Customize via WhatsApp, Preview Live Card, Direct WhatsApp Chat */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href={customizeWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#381018] hover:bg-[#4e1823] text-[#FFF6E5] font-playfair font-semibold text-sm shadow-lg hover:shadow-xl active:scale-98 transition-all flex items-center justify-center gap-2 group"
              >
                <MessageCircle className="w-4 h-4 text-[#E8C98B]" />
                <span>Customize {activeShowcase.label}</span>
                <ArrowRight className="w-4 h-4 text-[#E8C98B] group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={handlePreviewActive}
                type="button"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-[#faf4ee] border border-[#d6c2b2] text-[#381018] font-playfair font-semibold text-sm shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-[#381018]" />
                <span>Preview Live Card</span>
              </button>

              <a
                href={directChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#15803d] hover:bg-[#166534] text-white font-playfair font-semibold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp ({STUDIO_WHATSAPP_DISPLAY})</span>
              </a>
            </div>

            {/* Subtle Trust Line */}
            <p className="text-[11px] sm:text-xs text-[#7c6558] font-lora pt-1">
              Starting from Rs. 2,000 · Direct WhatsApp support ({STUDIO_WHATSAPP_DISPLAY}) · Instant sharing
            </p>
          </div>

          {/* Right Column: Dual Showcase highlighting Maroon Velvet & Sage Ginkgo */}
          <div className="lg:col-span-6 flex flex-col items-center">
            {/* Editorial Flagship Switcher Bar */}
            <div className="inline-flex items-center bg-white/90 border border-[#e5d5c6] rounded-xl p-1 shadow-xs mb-6">
              {showcases.map((item, idx) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    activeIndex === idx
                      ? 'bg-[#381018] text-[#FFF6E5] shadow-xs'
                      : 'text-[#614b40] hover:text-[#381018]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Dual Frame Display: Secondary Ginkgo/Maroon Card tucked cleanly beside Primary Mobile Preview */}
            <div className="relative flex items-center justify-center w-full max-w-[460px]">
              {/* Secondary Preview Card (Ginkgo / Maroon Companion) visible on tablet+ */}
              <div
                onClick={() => setActiveIndex(activeIndex === 0 ? 1 : 0)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setActiveIndex(activeIndex === 0 ? 1 : 0);
                  }
                }}
                title={`Switch showcase to ${secondaryShowcase.label}`}
                className="hidden sm:block absolute -right-4 lg:-right-6 top-14 w-[210px] h-[360px] rounded-[28px] overflow-hidden border-2 border-[#d8c3b2] shadow-xl bg-[#1e1714] cursor-pointer hover:-translate-y-1 transition-transform duration-300 z-10"
              >
                <img
                  src={secondaryShowcase.template.thumbnailPath}
                  alt={secondaryShowcase.template.title}
                  decoding="async"
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-4 inset-x-4 text-left text-white">
                  <span className="font-jost text-[9px] uppercase tracking-[0.2em] text-[#E8C98B] block">
                    Also Featured
                  </span>
                  <p className="font-playfair text-sm font-bold leading-snug mt-0.5">
                    {secondaryShowcase.label}
                  </p>
                  <p className="font-lora text-[11px] text-[#F5E6D3]/85 line-clamp-1">
                    Click to feature
                  </p>
                </div>
              </div>

              {/* Primary Centerpiece Smartphone Showcase */}
              <div className="relative z-20 w-full max-w-[310px] sm:max-w-[330px] sm:-translate-x-10">
                <div className="absolute -inset-4 bg-gradient-to-tr from-[#381018]/18 to-[#c49b4c]/20 rounded-[52px] blur-xl -z-10" />

                <div className="relative rounded-[42px] p-2.5 bg-[#1b1412] shadow-2xl border-4 border-[#352721] ring-1 ring-white/10">
                  {/* Speaker notch */}
                  <div className="absolute top-4.5 inset-x-0 mx-auto w-22 h-3 rounded-full bg-black z-30" />

                  <div className="relative w-full h-[520px] rounded-[32px] overflow-hidden bg-[#24090F] flex flex-col justify-between p-5 text-center">
                    <img
                      src={activeShowcase.template.thumbnailPath}
                      alt={activeShowcase.template.title}
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/80 z-10" />

                    {/* Top hairline caption */}
                    <div className="relative z-20 pt-7">
                      <span className="font-jost text-[10px] tracking-[0.22em] uppercase text-[#FFF6E5]/90 border-b border-[#E8C98B]/50 pb-1">
                        {activeShowcase.subtitle}
                      </span>
                    </div>

                    {/* Central Calligraphy Showcase */}
                    <div className="relative z-20 my-auto px-2">
                      {activeIndex === 0 ? (
                        <>
                          <h2 className="font-pinyon text-3xl sm:text-[34px] text-[#FFF6E5] leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                            {activeShowcase.names.groom}
                          </h2>
                          <span className="font-pinyon text-2xl text-[#E8C98B] block my-0.5">&amp;</span>
                          <h2 className="font-pinyon text-3xl sm:text-[34px] text-[#FFF6E5] leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                            {activeShowcase.names.bride}
                          </h2>
                        </>
                      ) : (
                        <>
                          <h2 className="font-pinyon text-4xl text-[#FFF6E5] leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                            {activeShowcase.names.groom}
                          </h2>
                          <p className="font-cormorant text-sm text-[#E8C98B] tracking-widest uppercase mt-1 drop-shadow">
                            {activeShowcase.names.bride}
                          </p>
                        </>
                      )}
                      <p className="font-cormorant text-xs sm:text-sm text-[#F5E6D3] mt-2 font-medium drop-shadow-md">
                        {activeShowcase.eventLine}
                      </p>
                    </div>

                    {/* Bottom Card Action */}
                    <div className="relative z-20 pb-2 flex flex-col gap-2">
                      <button
                        onClick={handlePreviewActive}
                        type="button"
                        className="w-full py-2.5 rounded-xl font-playfair font-semibold text-xs text-[#FFF6E5] shadow-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer border border-[#E8C98B]/40"
                        style={{ backgroundColor: activeShowcase.accentBg }}
                      >
                        <Play className="w-3.5 h-3.5 fill-current text-[#E8C98B]" />
                        <span>Experience {activeShowcase.label}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Link to Explore All Designs */}
            <a
              href="/digital-wedding-invitations-pakistan"
              onClick={(e) => {
                e.preventDefault();
                onExplore();
              }}
              className="mt-5 text-xs font-semibold text-[#581825] hover:text-[#381018] underline underline-offset-4 cursor-pointer"
            >
              Explore Full Invitation Collection →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
