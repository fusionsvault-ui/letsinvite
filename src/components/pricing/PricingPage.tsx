import React from 'react';
import { PricingSection } from '../home/PricingSection';
import { HelpCircle } from 'lucide-react';

interface PricingPageProps {
  onSelectPlan: (planId: string) => void;
  className?: string;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onSelectPlan, className = '' }) => {
  const faqs = [
    {
      q: 'How does the animated video reveal work?',
      a: 'When your guests open your personalized short link, the webpage plays a high-definition cinematic reveal—such as Maroon Velvet ribbons untying or ivory Milad arches parting—before smoothly transitioning into your personalized invitation stationery.',
    },
    {
      q: 'Can guests RSVP and leave wishes?',
      a: 'Yes. Signature, Royal Heirloom, and Custom tiers include interactive RSVP collection where guests confirm attendance, party size, and personal blessings directly into your studio.',
    },
    {
      q: 'How do I share the invitation with guests?',
      a: 'We generate clean, short shareable links like /wedding-md-invite, /maroon-md-invite, /mehendi-md-invite, or /milad-md-invite with instant one-click WhatsApp formatting.',
    },
    {
      q: 'What is included in the Custom Price option?',
      a: 'Our Custom Atelier option lets you commission tailor-made animation colors, bespoke bilingual Urdu/English typography, custom music choreography, and multi-function wedding suites priced around your exact needs.',
    },
  ];

  return (
    <div className={`w-full py-12 ${className}`}>
      {/* Pricing Cards */}
      <PricingSection onSelectPlan={onSelectPlan} />

      {/* Feature Comparison Matrix */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 my-16">
        <h3 className="font-playfair text-2xl font-bold text-[#281914] text-center mb-8">
          Package Feature Comparison
        </h3>

        <div className="overflow-x-auto bg-white rounded-2xl border border-[#e6d7ca] shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#e8d9cb] bg-[#faf5ee]">
                <th className="py-4 px-5 font-playfair font-bold text-[#281914]">Feature</th>
                <th className="py-4 px-4 font-playfair font-bold text-[#381018] text-center">
                  Essential (Rs. 2,000)
                </th>
                <th className="py-4 px-4 font-playfair font-bold text-[#381018] text-center bg-[#f5ebe1]">
                  Signature (Rs. 4,000)
                </th>
                <th className="py-4 px-4 font-playfair font-bold text-[#381018] text-center">
                  Royal (Rs. 6,000)
                </th>
                <th className="py-4 px-4 font-playfair font-bold text-[#381018] text-center">
                  Custom (Quote)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f2e6dc] text-[#553f34]">
              <tr>
                <td className="py-3.5 px-5 font-medium">Cinematic Video Opening</td>
                <td className="py-3.5 px-4 text-center">Included</td>
                <td className="py-3.5 px-4 text-center bg-[#fcf8f3]">Included</td>
                <td className="py-3.5 px-4 text-center">Included</td>
                <td className="py-3.5 px-4 text-center font-semibold text-[#381018]">Bespoke Video</td>
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium">Short Custom Invite URL</td>
                <td className="py-3.5 px-4 text-center">Included</td>
                <td className="py-3.5 px-4 text-center bg-[#fcf8f3]">Included</td>
                <td className="py-3.5 px-4 text-center">Included</td>
                <td className="py-3.5 px-4 text-center">Included</td>
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium">Background Manqabat / Music</td>
                <td className="py-3.5 px-4 text-center text-[#9c8577]">—</td>
                <td className="py-3.5 px-4 text-center bg-[#fcf8f3]">Included</td>
                <td className="py-3.5 px-4 text-center">Included</td>
                <td className="py-3.5 px-4 text-center">Custom Track</td>
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium">Interactive Scratch Card &amp; RSVP</td>
                <td className="py-3.5 px-4 text-center text-[#9c8577]">—</td>
                <td className="py-3.5 px-4 text-center bg-[#fcf8f3]">Included</td>
                <td className="py-3.5 px-4 text-center">Included</td>
                <td className="py-3.5 px-4 text-center">Included</td>
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium">Multi-Event Suite (Milad, Mehendi &amp; Wedding)</td>
                <td className="py-3.5 px-4 text-center text-[#9c8577]">1 Event</td>
                <td className="py-3.5 px-4 text-center bg-[#fcf8f3]">1 Event</td>
                <td className="py-3.5 px-4 text-center font-semibold text-[#381018]">Up to 3 Events</td>
                <td className="py-3.5 px-4 text-center font-semibold text-[#381018]">Unlimited</td>
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium">Online Hosting Duration</td>
                <td className="py-3.5 px-4 text-center">6 Months</td>
                <td className="py-3.5 px-4 text-center bg-[#fcf8f3]">1 Full Year</td>
                <td className="py-3.5 px-4 text-center">2 Full Years</td>
                <td className="py-3.5 px-4 text-center">Lifetime Archive</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 my-16">
        <div className="text-center mb-10">
          <HelpCircle className="w-8 h-8 text-[#381018] mx-auto mb-2" />
          <h3 className="font-playfair text-2xl font-bold text-[#281914]">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="p-6 bg-white rounded-2xl border border-[#e6d7ca] shadow-xs">
              <h4 className="font-playfair text-base font-semibold text-[#381018] mb-2">
                {faq.q}
              </h4>
              <p className="font-lora text-xs sm:text-sm text-[#5d473b] leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
