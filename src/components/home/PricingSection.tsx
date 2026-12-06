import React from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { getStudioWhatsAppUrl } from '../../utils/share';

interface PricingSectionProps {
  onSelectPlan?: (planId: string) => void;
  className?: string;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  className = '',
}) => {
  return (
    <section className={`py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2.5 justify-center">
          <span className="h-px w-6 bg-[#c49b4c]" />
          <span className="font-jost text-[11px] uppercase tracking-[0.22em] font-semibold text-[#581825]">
            Transparent Pricing
          </span>
          <span className="h-px w-6 bg-[#c49b4c]" />
        </div>
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-[#281914] mt-2">
          Packages Tailored for Every Celebration
        </h2>
        <p className="font-lora text-xs sm:text-sm text-[#614b40] mt-2 leading-relaxed">
          One-time investment with zero subscriptions—select a package to chat directly on WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {SITE_CONFIG.pricingPlans.map((plan) => {
          const planWhatsappUrl = getStudioWhatsAppUrl(
            plan.isCustom
              ? "Salam! I'm interested in a Custom Price digital invitation package on Let's Invite."
              : `Salam! I'd like to book the ${plan.name} (${plan.price}) digital invitation package on Let's Invite.`
          );

          return (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-6 sm:p-7 bg-white border flex flex-col justify-between transition-all duration-300 ${
                plan.isPopular
                  ? 'border-[#381018] ring-2 ring-[#381018]/15 shadow-xl'
                  : 'border-[#e6d7ca] shadow-xs hover:shadow-lg'
              }`}
            >
              {plan.isPopular && (
                <div className="mb-3 -mt-1">
                  <span className="inline-block font-jost text-[10px] uppercase tracking-[0.2em] font-bold text-[#381018] border-b-2 border-[#c49b4c] pb-0.5">
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <span className="font-playfair text-base uppercase font-bold text-[#381018] tracking-wider block">
                  {plan.name}
                </span>
                <p className="font-lora text-xs text-[#695347] mt-1 mb-4 leading-relaxed min-h-[34px]">
                  {plan.tagline}
                </p>

                <div className="flex items-baseline gap-1.5 my-4 pb-4 border-b border-[#f0e4d8]">
                  <span className="font-playfair text-3xl font-bold text-[#281914]">
                    {plan.price}
                  </span>
                  {!plan.isCustom && (
                    <span className="text-[11px] text-[#8c7467] font-lora">/ event</span>
                  )}
                </div>

                <div className="px-3 py-2 rounded-lg bg-[#faf5ee] border border-[#eee2d6] text-[11px] font-semibold text-[#5c473c] mb-5">
                  {plan.duration}
                </div>

                <ul className="space-y-2.5 text-xs text-[#523d32] mb-7">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#381018] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={planWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-3 rounded-xl font-semibold text-xs sm:text-sm shadow-xs transition-all flex items-center justify-center gap-2 ${
                  plan.isPopular
                    ? 'bg-[#381018] hover:bg-[#4e1823] text-[#FFF6E5]'
                    : 'bg-[#faf4ee] hover:bg-[#efe3d6] text-[#381018] border border-[#d6c2b2]'
                }`}
              >
                <MessageCircle
                  className={`w-4 h-4 ${plan.isPopular ? 'text-[#E8C98B]' : 'text-[#381018]'}`}
                />
                <span>
                  {plan.isCustom ? 'Request Custom Price' : `Choose ${plan.name}`}
                </span>
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
};
