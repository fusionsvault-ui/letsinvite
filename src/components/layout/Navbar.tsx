import React, { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { getStudioWhatsAppUrl, STUDIO_WHATSAPP_DISPLAY, getSeoPathForPage } from '../../utils/share';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string, categoryFilter?: string) => void;
  className?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  className = '',
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: string, category?: string) => {
    onNavigate(page, category);
    setMobileMenuOpen(false);
  };

  const whatsappChatUrl = getStudioWhatsAppUrl(
    "Salam! I'd like to discuss customizing a digital invitation on Let's Invite."
  );

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[#faf7f2]/95 backdrop-blur-md border-b border-[#e8d9cb] ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <button
          onClick={() => handleNavClick('home')}
          type="button"
          className="font-playfair text-2xl sm:text-[28px] font-bold tracking-tight text-[#381018] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity cursor-pointer"
        >
          {SITE_CONFIG.brandName}
        </button>

        {/* Clean Single-Line Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5c473c]">
          <a
            href={getSeoPathForPage('home')}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentPage === 'home'
                ? 'text-[#381018] font-semibold border-b-2 border-[#381018] pb-0.5'
                : 'hover:text-[#381018]'
            }`}
          >
            Home
          </a>

          <a
            href={getSeoPathForPage('gallery', 'All')}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('gallery', 'All');
            }}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentPage === 'gallery'
                ? 'text-[#381018] font-semibold border-b-2 border-[#381018] pb-0.5'
                : 'hover:text-[#381018]'
            }`}
          >
            Invitations
          </a>

          <a
            href={getSeoPathForPage('gallery', 'Classic')}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('gallery', 'Classic');
            }}
            className="whitespace-nowrap shrink-0 hover:text-[#381018] transition-colors cursor-pointer"
          >
            Heirloom &amp; Milad
          </a>

          <a
            href={getSeoPathForPage('gallery', 'Royal')}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('gallery', 'Royal');
            }}
            className="whitespace-nowrap shrink-0 hover:text-[#381018] transition-colors cursor-pointer"
          >
            Royal Collection
          </a>

          <a
            href={getSeoPathForPage('pricing')}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('pricing');
            }}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentPage === 'pricing'
                ? 'text-[#381018] font-semibold border-b-2 border-[#381018] pb-0.5'
                : 'hover:text-[#381018]'
            }`}
          >
            Pricing
          </a>

          <a
            href={getSeoPathForPage('saved')}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('saved');
            }}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentPage === 'saved'
                ? 'text-[#381018] font-semibold border-b-2 border-[#381018] pb-0.5'
                : 'hover:text-[#381018]'
            }`}
          >
            Saved Cards
          </a>
        </nav>

        {/* Direct WhatsApp Chat & Customize CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={whatsappChatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-xs sm:text-sm shadow-xs transition-all active:scale-98 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Chat</span>
          </a>

          <a
            href={getStudioWhatsAppUrl(
              "Salam! I want to customize an invitation design on Let's Invite."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#381018] hover:bg-[#4e1823] text-[#FFF6E5] font-semibold text-xs sm:text-sm shadow-sm transition-all active:scale-98 whitespace-nowrap"
          >
            <span>Customize Design</span>
          </a>

          {/* Mobile menu toggle button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg text-[#381018] hover:bg-[#f1e6dc] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#e8d9cb] bg-[#faf7f2] px-6 py-5 space-y-3 animate-fadeIn">
          <button
            onClick={() => handleNavClick('home')}
            type="button"
            className="block w-full text-left py-2 font-medium text-sm text-[#392922]"
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('gallery', 'All')}
            type="button"
            className="block w-full text-left py-2 font-medium text-sm text-[#392922]"
          >
            Browse Invitations
          </button>
          <button
            onClick={() => handleNavClick('gallery', 'Classic')}
            type="button"
            className="block w-full text-left py-1.5 pl-4 text-xs font-semibold text-[#581825]"
          >
            · Maroon Velvet, Ginkgo &amp; Milad
          </button>
          <button
            onClick={() => handleNavClick('gallery', 'Royal')}
            type="button"
            className="block w-full text-left py-1.5 pl-4 text-xs font-semibold text-[#581825]"
          >
            · Royal Collection
          </button>
          <button
            onClick={() => handleNavClick('gallery', 'Premium')}
            type="button"
            className="block w-full text-left py-1.5 pl-4 text-xs font-semibold text-[#581825]"
          >
            · Premium Silk &amp; Flora
          </button>
          <button
            onClick={() => handleNavClick('pricing')}
            type="button"
            className="block w-full text-left py-2 font-medium text-sm text-[#392922]"
          >
            Pricing &amp; Packages
          </button>
          <button
            onClick={() => handleNavClick('saved')}
            type="button"
            className="block w-full text-left py-2 font-medium text-sm text-[#392922]"
          >
            Saved Invitations &amp; RSVPs
          </button>

          <div className="pt-3 border-t border-[#e8d9cb] space-y-2.5">
            <a
              href={whatsappChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-xl bg-[#15803d] text-white font-semibold text-sm shadow-sm text-center flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Chat ({STUDIO_WHATSAPP_DISPLAY})</span>
            </a>

            <a
              href={getStudioWhatsAppUrl(
                "Salam! I want to customize an invitation design on Let's Invite."
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-xl bg-[#381018] text-[#FFF6E5] font-semibold text-sm shadow-sm text-center block"
            >
              Customize Design on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
