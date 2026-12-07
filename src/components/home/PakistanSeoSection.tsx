import React, { useState } from 'react';
import { ChevronDown, MapPin, MessageCircle } from 'lucide-react';
import { getStudioWhatsAppUrl, STUDIO_WHATSAPP_DISPLAY } from '../../utils/share';

interface PakistanSeoSectionProps {
  className?: string;
}

export const PakistanSeoSection: React.FC<PakistanSeoSectionProps> = ({ className = '' }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How much does a digital wedding invitation cost in Pakistan?',
      a: "Our transparent packages start at Rs. 2,000 for an Essential single-event card, Rs. 4,000 for our Signature interactive suite with Manqabat/music and guest RSVP, Rs. 6,000 for multi-function wedding celebrations (Milad, Mehendi & Barat), and Custom Price options for bespoke designs.",
    },
    {
      q: 'Can I share one short link for Nikah, Barat, Walima, Mehendi, or Milad on WhatsApp?',
      a: 'Yes. Every design comes with a clean short invite URL such as /wedding-md-invite, /mehendi-md-invite, /milad-md-invite, or /barat-md-invite, complete with formatted Urdu/English WhatsApp invite text and direct Google Maps venue pin.',
    },
    {
      q: 'Can you create a completely new custom design from my inspiration?',
      a: `Yes. Simply message us on WhatsApp (${STUDIO_WHATSAPP_DISPLAY}) with your color theme, card photo, or design inspiration, and our studio will craft an original animated video reveal and stationery layout to match your exact requirements.`,
    },
    {
      q: 'Which cities in Pakistan do you design digital invitations for?',
      a: 'We serve families across Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Hyderabad, and overseas Pakistani celebrations in Dubai, UK, Canada, and the USA—all managed smoothly over WhatsApp.',
    },
  ];

  const cities = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Multan', 'Faisalabad', 'Overseas Pakistani Families'];

  return (
    <section
      aria-label="Digital Wedding Invitations Pakistan Overview and FAQ"
      className={`py-16 sm:py-22 bg-[#f5ede4] border-t border-[#e4d3c3] ${className}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial SEO Narrative for Pakistan */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#c49b4c]" />
              <span className="font-jost text-[11px] uppercase tracking-[0.22em] font-semibold text-[#581825]">
                Pakistan&apos;s Digital Stationery Studio
              </span>
            </div>

            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-[#281914] leading-tight">
              Online Shadi Cards &amp; Animated E-Invites Across Pakistan
            </h2>

            <p className="font-lora text-sm text-[#574137] leading-relaxed">
              Let&apos;s Invite brings luxury printed-stationery artistry to modern WhatsApp wedding
              invitations across Pakistan. Whether you are hosting an intimate Nikah, vibrant
              Mehendi night, blessed Mehfil-e-Milad, grand Barat, or Walima reception, your guests
              open a smooth cinematic reveal tailored to your family&apos;s traditions.
            </p>

            <div className="pt-1">
              <p className="font-jost text-[11px] uppercase tracking-[0.18em] font-semibold text-[#581825] mb-2.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#864e3c]" />
                <span>Serving Families Nationwide &amp; Abroad</span>
              </p>
              <p className="font-lora text-xs sm:text-sm text-[#614b40] leading-relaxed">
                {cities.join(' · ')}
              </p>
            </div>

            <div className="pt-2">
              <a
                href={getStudioWhatsAppUrl(
                  "Salam! I'm exploring digital wedding invitations in Pakistan on Let's Invite."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#381018] hover:bg-[#4e1823] text-[#FFF6E5] font-playfair font-semibold text-xs sm:text-sm shadow-sm transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#E8C98B]" />
                <span>Order via WhatsApp ({STUDIO_WHATSAPP_DISPLAY})</span>
              </a>
            </div>
          </div>

          {/* Right Clean Accordion FAQs */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-[#e5d5c6] shadow-2xs overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#fcf8f3] transition-colors"
                  >
                    <h3 className="font-playfair text-base sm:text-lg font-semibold text-[#281914]">
                      {faq.q}
                    </h3>
                    <ChevronDown
                      className={`w-4 h-4 text-[#581825] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-0.5 font-lora text-xs sm:text-sm text-[#5c463b] leading-relaxed border-t border-[#f3e8de]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
