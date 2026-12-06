import React, { useState } from 'react';
import { ArrowLeft, MessageCircle, Share2, Check } from 'lucide-react';
import { InvitationData, InvitationTemplate } from '../../types';
import { InvitationExperience } from './InvitationExperience';
import {
  generateShareUrl,
  copyTextToClipboard,
  getShortSlugForTemplate,
  getStudioWhatsAppUrl,
} from '../../utils/share';

interface PhonePreviewProps {
  invitation: InvitationData;
  template: InvitationTemplate;
  onBack?: () => void;
  onCustomize?: () => void;
  className?: string;
}

export const PhonePreview: React.FC<PhonePreviewProps> = ({
  invitation,
  template,
  onBack,
  className = '',
}) => {
  const [copied, setCopied] = useState(false);
  const shortSlug = getShortSlugForTemplate(template.id);

  const handleCopyLink = async () => {
    const link = generateShareUrl({ ...invitation, templateId: template.id });
    const ok = await copyTextToClipboard(link);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const customizeWhatsappUrl = getStudioWhatsAppUrl(
    `Salam! I'd like to customize the "${template.title}" invitation design on Let's Invite.`
  );

  return (
    <div
      className={`relative w-full min-h-screen ${className}`}
      style={{
        backgroundColor: template.themeColors.background || '#15100e',
      }}
    >
      {/* Floating Top Left: Back to Gallery Action */}
      {onBack && (
        <div className="fixed top-4 left-4 z-50">
          <button
            onClick={onBack}
            type="button"
            className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-black/70 hover:bg-black/90 text-[#fbe8da] hover:text-white text-xs sm:text-sm font-semibold shadow-2xl backdrop-blur-md border border-white/20 transition-all cursor-pointer active:scale-95"
            aria-label="Back to Gallery"
          >
            <ArrowLeft className="w-4 h-4 text-[#ffd700]" />
            <span>Back to Gallery</span>
          </button>
        </div>
      )}

      {/* Floating Top Actions: Share / Copy Link & Customize on WhatsApp */}
      <div className="fixed bottom-5 right-4 sm:bottom-auto sm:top-4 sm:right-64 z-50 flex items-center gap-2">
        <button
          onClick={handleCopyLink}
          type="button"
          className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-black/80 hover:bg-black/95 text-[#fbe8da] hover:text-white text-xs sm:text-sm font-semibold shadow-2xl backdrop-blur-md border border-white/20 transition-all cursor-pointer hover:scale-105 active:scale-95"
          title={`Copy short invite link (/${shortSlug})`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-300">Copied /{shortSlug}</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5 text-[#ffd700]" />
              <span>Copy Link</span>
            </>
          )}
        </button>

        <a
          href={customizeWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-[#15803d] hover:bg-[#166534] text-white text-xs sm:text-sm font-semibold shadow-2xl backdrop-blur-md border border-white/20 transition-all hover:scale-105 active:scale-95"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Customize on WhatsApp</span>
        </a>
      </div>

      {/* Pure, Immersive, Responsive Full-Screen Invitation Player */}
      <InvitationExperience
        invitation={invitation}
        template={template}
        isStandalone={true}
        onUseTemplate={() => {}}
      />
    </div>
  );
};
