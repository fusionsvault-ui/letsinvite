import { InvitationData } from '../types';

/**
 * Clean, short shareable URL slugs using event names (zero color names):
 *   /wedding-md-invite, /milad-md-invite, /mehendi-md-invite, /barat-md-invite, /nikah-md-invite
 */
export const TEMPLATE_SHORT_SLUGS: Record<string, string> = {
  'maroon-moonlight-heirloom': 'wedding-md-invite',
  'mehfil-e-milad': 'milad-md-invite',
  'luxury-mehendi-backdrop': 'mehendi-md-invite',
  'regal-emerald-gold-mehndi': 'mehndi-md-invite',
  'firefly-classic-pearl': 'ceremony-md-invite',
  'midnight-moonlight-heirloom': 'barat-md-invite',
  'ginkgo-silk-veil': 'nikah-md-invite',
  'ginkgo-organza-ribbon': 'reception-md-invite',
  'pakistani-wedding-heritage': 'walima-md-invite',
  'burgundy-velvet-royal': 'royal-wedding-md-invite',
  'royal-wedding-heritage-hall': 'grand-wedding-md-invite',
  'palace-gate-opening': 'banquet-md-invite',
  'rose-gold-blush-royal': 'valima-md-invite',
};

const SLUG_TO_TEMPLATE_ID: Record<string, string> = {
  // Primary event-based -md-invite slugs
  ...Object.fromEntries(
    Object.entries(TEMPLATE_SHORT_SLUGS).map(([templateId, slug]) => [slug, templateId])
  ),
  // Additional friendly event aliases
  'shadi-md-invite': 'firefly-classic-pearl',
  'dawat-md-invite': 'ginkgo-organza-ribbon',
  'royal-md-invite': 'royal-wedding-heritage-hall',
  'palace-md-invite': 'palace-gate-opening',
  // Legacy color / older slugs kept for full backward compatibility
  'maroon-md-invite': 'maroon-moonlight-heirloom',
  'navy-md-invite': 'midnight-moonlight-heirloom',
  'midnight-md-invite': 'midnight-moonlight-heirloom',
  'emerald-md-invite': 'regal-emerald-gold-mehndi',
  'emerald-mehendi-md-invite': 'regal-emerald-gold-mehndi',
  'sage-md-invite': 'ginkgo-silk-veil',
  'ginkgo-md-invite': 'ginkgo-silk-veil',
  'pearl-md-invite': 'ginkgo-organza-ribbon',
  'velvet-md-invite': 'burgundy-velvet-royal',
  'rosegold-md-invite': 'rose-gold-blush-royal',
  'wedding-invite': 'maroon-moonlight-heirloom',
  'maroon-invite': 'maroon-moonlight-heirloom',
  'navy-invite': 'midnight-moonlight-heirloom',
  'midnight-invite': 'midnight-moonlight-heirloom',
  'milad-invite': 'mehfil-e-milad',
  'mehendi-invite': 'luxury-mehendi-backdrop',
  'mehndi-invite': 'luxury-mehendi-backdrop',
  'emerald-invite': 'regal-emerald-gold-mehndi',
  'sage-invite': 'ginkgo-silk-veil',
  'pearl-invite': 'ginkgo-organza-ribbon',
  'nikah-invite': 'ginkgo-silk-veil',
  'velvet-invite': 'burgundy-velvet-royal',
  'royal-invite': 'royal-wedding-heritage-hall',
  'palace-invite': 'palace-gate-opening',
  'rosegold-invite': 'rose-gold-blush-royal',
  'wedding': 'maroon-moonlight-heirloom',
  'milad': 'mehfil-e-milad',
  'mehendi': 'luxury-mehendi-backdrop',
  'mehndi': 'luxury-mehendi-backdrop',
  'barat': 'midnight-moonlight-heirloom',
  'nikah': 'ginkgo-silk-veil',
  'walima': 'pakistani-wedding-heritage',
};

export function getShortSlugForTemplate(templateId: string): string {
  return TEMPLATE_SHORT_SLUGS[templateId] || 'wedding-md-invite';
}

export function resolveTemplateIdFromPath(pathname: string): string | null {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = pathname;
  }
  const normalized = decoded
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  if (!normalized) return null;
  return SLUG_TO_TEMPLATE_ID[normalized] || null;
}

export function generateShareUrl(invitation: InvitationData): string {
  if (typeof window === 'undefined') return '';
  const slug = getShortSlugForTemplate(invitation.templateId);
  return `${window.location.origin}/${slug}`;
}

/**
 * Reliable cross-browser & iframe-safe clipboard copy helper.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }

  if (typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      textarea.style.top = '0';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }

  return false;
}

export function generateWhatsAppShareText(invitation: InvitationData, shareUrl: string): string {
  const isMilad = invitation.templateId === 'mehfil-e-milad';
  const isMehendi =
    invitation.templateId === 'luxury-mehendi-backdrop' ||
    invitation.templateId === 'regal-emerald-gold-mehndi';
  const isBrideFirstWedding =
    invitation.templateId === 'firefly-classic-pearl' ||
    invitation.templateId === 'maroon-moonlight-heirloom' ||
    invitation.templateId === 'midnight-moonlight-heirloom';

  const couple = isBrideFirstWedding
    ? `${invitation.brideName} & ${invitation.groomName}`
    : `${invitation.groomName} & ${invitation.brideName}`;

  const parsedDate = new Date(invitation.eventDate);
  const dateFormatted = Number.isNaN(parsedDate.getTime())
    ? invitation.eventDate
    : parsedDate.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });

  const heading = isMilad
    ? `✨ *Mehfil-e-Milad Invitation* ✨`
    : isMehendi
    ? `✨ *Mehendi Invitation: ${couple}* ✨`
    : `✨ *Wedding Invitation: ${couple}* ✨`;

  const intro = isMilad
    ? `You are warmly invited to join us for a blessed gathering of Mehfil-e-Milad.`
    : isMehendi
    ? `You are joyfully invited to celebrate our Mehendi ceremony.`
    : `We are delighted to invite you to celebrate our special day.`;

  const cleanVenueName = (invitation.venueName || '').trim();
  const cleanVenueAddress = (invitation.venueAddress || '').trim();
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

  let locationText = cleanVenueAddress || cleanVenueName;
  if (cleanVenueName && cleanVenueAddress) {
    if (norm(cleanVenueAddress).includes(norm(cleanVenueName))) {
      locationText = cleanVenueAddress;
    } else {
      locationText = `${cleanVenueName}, ${cleanVenueAddress}`;
    }
  }

  return (
    `${heading}\n\n` +
    `${intro}\n\n` +
    `🗓 *Date:* ${dateFormatted}\n` +
    `📍 *Venue:* ${locationText}\n\n` +
    `Kindly view our interactive digital invitation card and RSVP here:\n` +
    `${shareUrl}\n\n` +
    `_With love and prayers._`
  );
}

export function getWhatsAppShareLink(invitation: InvitationData, shareUrl: string): string {
  const text = generateWhatsAppShareText(invitation, shareUrl);
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
}

export const STUDIO_WHATSAPP_NUMBER = '923212969353';
export const STUDIO_WHATSAPP_DISPLAY = '0321-2969353';

export function getStudioWhatsAppUrl(message?: string): string {
  const text =
    message ||
    "Salam! I'd like to customize a digital invitation design on Let's Invite.";
  return `https://api.whatsapp.com/send?phone=${STUDIO_WHATSAPP_NUMBER}&text=${encodeURIComponent(
    text
  )}`;
}
