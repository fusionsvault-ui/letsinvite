import React from 'react';
import { Sparkles, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { TEMPLATES } from '../../data/templates';
import { getStudioWhatsAppUrl, STUDIO_WHATSAPP_DISPLAY, getSeoPathForPage } from '../../utils/share';

interface FooterProps {
  onNavigate: (page: string, categoryFilter?: string) => void;
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, className = '' }) => {
  const whatsappUrl = getStudioWhatsAppUrl(
    "Salam! I'd like to customize an invitation on Let's Invite."
  );

  return (
    <footer className={`bg-[#201412] text-[#e8dbd1] border-t border-[#3a2824] ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-1 space-y-4">
            <span className="font-playfair text-2xl font-bold tracking-tight text-[#fbe8da] block">
              {SITE_CONFIG.brandName}
            </span>
            <p className="font-lora text-xs sm:text-sm text-[#c9b7aa] leading-relaxed">
              Bespoke digital wedding &amp; celebration stationery studio. Animated envelope reveals,
              botanical bordered cards, interactive scratch surprises, and guest RSVP tracking.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#E8C98B]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Handcrafted for Weddings, Milad &amp; Mehendi</span>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-playfair text-sm font-semibold tracking-wider uppercase text-[#fbe8da] mb-4">
              Collections
            </h4>
            <ul className="space-y-2.5 text-xs text-[#c9b7aa]">
              <li>
                <a
                  href={getSeoPathForPage('gallery', 'Classic')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('gallery', 'Classic');
                  }}
                  className="hover:text-[#fbe8da] transition-colors cursor-pointer"
                >
                  Maroon Velvet, Ginkgo &amp; Milad
                </a>
              </li>
              <li>
                <a
                  href={getSeoPathForPage('gallery', 'Royal')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('gallery', 'Royal');
                  }}
                  className="hover:text-[#fbe8da] transition-colors cursor-pointer"
                >
                  Royal Palace &amp; Velvet Gates
                </a>
              </li>
              <li>
                <a
                  href={getSeoPathForPage('gallery', 'Premium')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('gallery', 'Premium');
                  }}
                  className="hover:text-[#fbe8da] transition-colors cursor-pointer"
                >
                  Premium Silk &amp; Floral Arches
                </a>
              </li>
              <li>
                <a
                  href={getSeoPathForPage('gallery', 'All')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('gallery', 'All');
                  }}
                  className="hover:text-[#fbe8da] transition-colors cursor-pointer"
                >
                  View All {TEMPLATES.length} Unique Templates
                </a>
              </li>
            </ul>
          </div>

          {/* Studio & Packages */}
          <div>
            <h4 className="font-playfair text-sm font-semibold tracking-wider uppercase text-[#fbe8da] mb-4">
              Studio &amp; Packages
            </h4>
            <ul className="space-y-2.5 text-xs text-[#c9b7aa]">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#fbe8da] transition-colors"
                >
                  Customize Design on WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={getSeoPathForPage('pricing')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('pricing');
                  }}
                  className="hover:text-[#fbe8da] transition-colors cursor-pointer"
                >
                  Packages (Rs. 2,000 – Rs. 6,000 &amp; Custom)
                </a>
              </li>
              <li>
                <a
                  href={getSeoPathForPage('saved')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('saved');
                  }}
                  className="hover:text-[#fbe8da] transition-colors cursor-pointer"
                >
                  Saved Invitations &amp; Guest RSVPs
                </a>
              </li>
            </ul>
          </div>

          {/* Direct WhatsApp & Concierge */}
          <div>
            <h4 className="font-playfair text-sm font-semibold tracking-wider uppercase text-[#fbe8da] mb-4">
              Direct WhatsApp Chat
            </h4>
            <p className="font-lora text-xs text-[#c9b7aa] leading-relaxed mb-3">
              Message us on WhatsApp to customize any template, create a design to your
              requirements, or share your design inspiration.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#15803d] hover:bg-[#166534] text-white text-xs font-semibold transition-colors mb-3"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Chat: {STUDIO_WHATSAPP_DISPLAY}</span>
            </a>
            <div className="flex items-center gap-2 text-xs text-[#fbe8da]">
              <Mail className="w-3.5 h-3.5 text-[#E8C98B]" />
              <span>{SITE_CONFIG.supportEmail}</span>
            </div>
            <p className="font-lora text-[11px] text-[#9b8577] mt-3">
              Karachi · Lahore · Dubai · London
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-[#3a2824] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9b8577]">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-[#e8dbd1] transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span>·</span>
            <span className="hover:text-[#e8dbd1] transition-colors cursor-pointer">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
