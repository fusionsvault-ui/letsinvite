import { InvitationData } from '../types';

/**
 * Clean, short shareable URL slugs for every invitation template.
 * Produces short links matching each template event type:
 *   /wedding-md-invite, /maroon-md-invite, /navy-md-invite, /mehendi-md-invite, /milad-md-invite
 */
export const TEMPLATE_SHORT_SLUGS: Record<string, string> = {
  'firefly-classic-pearl': 'wedding-md-invite',
  'maroon-moonlight-heirloom': 'maroon-md-invite',
  'midnight-moonlight-heirloom': 'navy-md-invite',
  'mehfil-e-milad': 'milad-md-invite',
  'luxury-mehendi-backdrop': 'mehendi-md-invite',
  'regal-emerald-gold-mehndi': 'emerald-md-invite',
  'ginkgo-silk-veil': 'sage-md-invite',
  'ginkgo-organza-ribbon': 'pearl-md-invite',
  'pakistani-wedding-heritage': 'nikah-md-invite',
  'burgundy-velvet-royal': 'velvet-md-invite',
  'royal-wedding-heritage-hall': 'royal-md-invite',
  'palace-gate-opening': 'palace-md-invite',
  'rose-gold-blush-royal': 'rosegold-md-invite',
};

const SLUG_TO_TEMPLATE_ID: Record<string, string> = {
  // Primary -md-invite slugs
  ...Object.fromEntries(
    Object.entries(TEMPLATE_SHORT_SLUGS).map(([templateId, slug]) => [slug, templateId])
  ),
  // Additional friendly -md-invite aliases
  'ginkgo-md-invite': 'ginkgo-silk-veil',
  'mehndi-md-invite': 'luxury-mehendi-backdrop',
  'emerald-mehendi-md-invite': 'regal-emerald-gold-mehndi',
  'midnight-md-invite': 'midnight-moonlight-heirloom',
  // Legacy -invite slugs & short aliases for full backward compatibility
  'wedding-invite': 'firefly-classic-pearl',
  'maroon-invite': 'maroon-moonlight-heirloom',
  'navy-invite': 'midnight-moonlight-heirloom',
  'midnight-invite': 'midnight-moonlight-heirloom',
  'milad-invite': 'mehfil-e-milad',
  'mehendi-invite': 'luxury-mehendi-backdrop',
  'mehndi-invite': 'luxury-mehendi-backdrop',
  'emerald-invite': 'regal-emerald-gold-mehndi',
  'sage-invite': 'ginkgo-silk-veil',
  'pearl-invite': 'ginkgo-organza-ribbon',
  'nikah-invite': 'pakistani-wedding-heritage',
  'velvet-invite': 'burgundy-velvet-royal',
  'royal-invite': 'royal-wedding-heritage-hall',
  'palace-invite': 'palace-gate-opening',
  'rosegold-invite': 'rose-gold-blush-royal',
  'wedding': 'firefly-classic-pearl',
  'milad': 'mehfil-e-milad',
  'mehendi': 'luxury-mehendi-backdrop',
  'mehndi': 'luxury-mehendi-backdrop',
  'maroon': 'maroon-moonlight-heirloom',
  'navy': 'midnight-moonlight-heirloom',
  'nikah': 'pakistani-wedding-heritage',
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
