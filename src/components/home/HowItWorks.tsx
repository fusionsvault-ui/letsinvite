import React from 'react';
import { Palette, MessageCircle, Smartphone, Share2 } from 'lucide-react';
import { TEMPLATES } from '../../data/templates';
import { SITE_CONFIG } from '../../config/site';
import { STUDIO_WHATSAPP_DISPLAY } from '../../utils/share';

interface HowItWorksProps {
  className?: string;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ className = '' }) => {
  const steps = [
    {
      step: '01',
      title: 'Choose a Design',
      description: `Browse ${TEMPLATES.length} curated digital invitations spanning Maroon Velvet, Sage Ginkgo silk, Mehfil-e-Milad gates, and Royal palace themes.`,
      icon: Palette,
    },
    {
      step: '02',
      title: 'Chat on WhatsApp',
      description: `Tap Customize on any design to message us directly on WhatsApp (${STUDIO_WHATSAPP_DISPLAY}) with your couple names, event schedule, and venue—no login required.`,
      icon: MessageCircle,
    },
    {
      step: '03',
      title: 'Preview Animation & Card',
      description:
        'Review your opening cinematic reveal gliding seamlessly into your bordered stationery card in real-time mobile preview.',
      icon: Smartphone,
    },
    {
      step: '04',
      title: 'Share Short Link & Track RSVPs',
      description:
        'Send clean short invite links (/wedding-md-invite, /mehendi-md-invite, /milad-md-invite) on WhatsApp and receive guest RSVPs instantly.',
      icon: Share2,
    },
  ];

  return (
    <section className={`py-16 sm:py-24 bg-white border-t border-[#e6d7ca] ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2.5 justify-center">
            <span className="h-px w-6 bg-[#c49b4c]" />
            <span className="font-jost text-[11px] uppercase tracking-[0.22em] font-semibold text-[#581825]">
              Effortless Elegance
            </span>
            <span className="h-px w-6 bg-[#c49b4c]" />
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-[#281914] mt-2">
            How {SITE_CONFIG.brandName} Works
          </h2>
          <p className="font-lora text-xs sm:text-sm text-[#614b40] mt-2 leading-relaxed">
            Create an unforgettable first impression for your guests in four simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div key={idx} className="relative flex flex-col items-center text-center group">
                <div className="w-14 h-14 rounded-2xl bg-[#faf5ee] border border-[#e4d2c4] text-[#381018] flex items-center justify-center mb-6 shadow-xs group-hover:scale-105 group-hover:bg-[#381018] group-hover:text-[#FFF6E5] transition-all duration-300">
                  <Icon className="w-6 h-6 stroke-[1.75]" />
                </div>

                <span className="text-xs font-mono font-bold tracking-widest text-[#c49b4c] mb-1">
                  {s.step}
                </span>

                <h3 className="font-playfair text-lg sm:text-xl font-bold text-[#281914] mb-2">
                  {s.title}
                </h3>

                <p className="font-lora text-xs sm:text-sm text-[#675145] leading-relaxed">
                  {s.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
