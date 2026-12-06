import { InvitationData } from '../types';

/**
 * Clean, short shareable URL slugs for every invitation template.
 * Produces short links like:
 *   /wedding-invite, /maroon-invite, /navy-invite, /mehendi-invite, /milad-invite
 */
export const TEMPLATE_SHORT_SLUGS: Record<string, string> = {
  'firefly-classic-pearl': 'wedding-invite',
  'maroon-moonlight-heirloom': 'maroon-invite',
  'midnight-moonlight-heirloom': 'navy-invite',
  'mehfil-e-milad': 'milad-invite',
  'luxury-mehendi-backdrop': 'mehendi-invite',
  'regal-emerald-gold-mehndi': 'emerald-invite',
  'ginkgo-silk-veil': 'sage-invite',
  'ginkgo-organza-ribbon': 'pearl-invite',
  'pakistani-wedding-heritage': 'nikah-invite',
  'burgundy-velvet-royal': 'velvet-invite',
  'royal-wedding-heritage-hall': 'royal-invite',
  'palace-gate-opening': 'palace-invite',
  'rose-gold-blush-royal': 'rosegold-invite',
};

const SLUG_TO_TEMPLATE_ID: Record<string, string> = {
  ...Object.fromEntries(
    Object.entries(TEMPLATE_SHORT_SLUGS).map(([templateId, slug]) => [slug, templateId])
  ),
  // Friendly short aliases (including space-encoded or hyphenless variants)
  'wedding': 'firefly-classic-pearl',
  'wedding invite': 'firefly-classic-pearl',
  'mehendi': 'luxury-mehendi-backdrop',
  'mehendi invite': 'luxury-mehendi-backdrop',
  'mehndi': 'luxury-mehendi-backdrop',
  'mehndi-invite': 'luxury-mehendi-backdrop',
  'mehndi invite': 'luxury-mehendi-backdrop',
  'milad': 'mehfil-e-milad',
  'milad invite': 'mehfil-e-milad',
  'maroon': 'maroon-moonlight-heirloom',
  'maroon invite': 'maroon-moonlight-heirloom',
  'navy': 'midnight-moonlight-heirloom',
  'navy invite': 'midnight-moonlight-heirloom',
  'midnight': 'midnight-moonlight-heirloom',
  'midnight-invite': 'midnight-moonlight-heirloom',
  'nikah': 'pakistani-wedding-heritage',
};

export function getShortSlugForTemplate(templateId: string): string {
  return TEMPLATE_SHORT_SLUGS[templateId] || 'wedding-invite';
}

export function resolveTemplateIdFromPath(pathname: string): string | null {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = pathname;
  }
  const cleaned = decoded.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!cleaned) return null;
  return SLUG_TO_TEMPLATE_ID[cleaned] || null;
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
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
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

  return (
    `${heading}\n\n` +
    `${intro}\n\n` +
    `🗓 *Date:* ${dateFormatted}\n` +
    `📍 *Venue:* ${invitation.venueName}, ${invitation.venueAddress}\n\n` +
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

