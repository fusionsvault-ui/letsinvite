import { InvitationData, InvitationTemplate } from '../types';
import { getShortSlugForTemplate, getSeoPathForPage } from './share';

interface SeoPayload {
  title: string;
  description: string;
  imagePath?: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return;
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string) {
  if (typeof document === 'undefined') return;
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function clampTitle(raw: string): string {
  if (raw.length <= 60) return raw;
  return `${raw.slice(0, 57).trim()}...`;
}

function clampDescription(raw: string): string {
  if (raw.length <= 160) return raw;
  return `${raw.slice(0, 157).trim()}...`;
}

export function buildSeoForRoute(
  page: string,
  categoryFilter: string,
  template?: InvitationTemplate,
  invitation?: InvitationData
): SeoPayload {
  if (page === 'invite' && template) {
    const isMilad = template.id === 'mehfil-e-milad';
    const isMehendi =
      template.id === 'luxury-mehendi-backdrop' ||
      template.id === 'regal-emerald-gold-mehndi';

    const title = isMilad
      ? `Mehfil-e-Milad Digital Invitation | Let's Invite`
      : isMehendi
      ? `${invitation?.brideName || 'Mehendi'} Digital Invitation | Let's Invite`
      : clampTitle(`${template.title} | Let's Invite`);

    const description = isMilad
      ? clampDescription(
          `Join our blessed Mehfil-e-Milad gathering at ${invitation?.venueName || 'our venue'}. Animated Islamic digital invitation by Let's Invite Pakistan.`
        )
      : isMehendi
      ? clampDescription(
          `Animated Mehendi digital invitation card for ${invitation?.brideName || 'our celebration'} in Pakistan. View program timings, venue map & RSVP.`
        )
      : clampDescription(
          `${template.title} — luxury animated digital wedding invitation in Pakistan with venue maps, scratch card reveal, audio & WhatsApp RSVP.`
        );

    return {
      title,
      description,
      imagePath: template.thumbnailPath,
    };
  }

  if (page === 'preview' && template) {
    return {
      title: clampTitle(`Preview: ${template.title} | Let's Invite`),
      description: clampDescription(
        `Live interactive preview of ${template.title} by Let's Invite Pakistan. Customize names, audio, venue maps & WhatsApp invite link.`
      ),
      imagePath: template.thumbnailPath,
    };
  }

  if (page === 'gallery') {
    if (categoryFilter === 'Royal') {
      return {
        title: `Royal Wedding Digital Invitations | Let's Invite PK`,
        description:
          'Explore Royal Barat, Walima & Palace Gate animated wedding invitation cards in Pakistan. Customize with couple names, audio & WhatsApp sharing.',
      };
    }
    if (categoryFilter === 'Classic') {
      return {
        title: `Nikah, Mehendi & Milad E-Invites | Let's Invite PK`,
        description:
          'Browse Maroon Velvet, Sage Ginkgo, Mehfil-e-Milad & Emerald Mehendi digital invitation templates crafted for Pakistani celebrations.',
      };
    }
    if (categoryFilter === 'Premium') {
      return {
        title: `Luxury Floral Digital Wedding Cards | Let's Invite PK`,
        description:
          'Discover rose gold and satin silk animated digital wedding invitations in Pakistan with interactive scratch cards and instant RSVP tracking.',
      };
    }
    return {
      title: `Digital Wedding Invitation Templates | Let's Invite`,
      description:
        'Browse 13 animated Pakistani wedding invitation cards for Nikah, Barat, Walima, Mehendi & Milad. Preview live and customize via WhatsApp.',
    };
  }

  if (page === 'pricing') {
    return {
      title: `Digital Wedding Card Prices Pakistan | Let's Invite`,
      description:
        'Digital wedding invitation prices in Pakistan starting at Rs. 2,000, Rs. 4,000, Rs. 6,000 & Custom Atelier designs with direct WhatsApp order.',
    };
  }

  if (page === 'saved') {
    return {
      title: `Saved Invitations & Guest RSVPs | Let's Invite`,
      description:
        "Manage your customized Pakistani digital wedding invitations, track guest RSVPs, and copy your short WhatsApp invite links with Let's Invite.",
    };
  }

  return {
    title: `Let's Invite – Digital Wedding Invitations Pakistan`,
    description:
      'Luxury animated digital wedding invitations in Pakistan. Order Nikah, Barat, Walima, Mehendi & Milad e-invites with RSVP and WhatsApp sharing.',
    imagePath: '/assets/thumbnails/maroon_bow_envelope_start.jpg',
  };
}

function resolveCanonicalOrigin(): string {
  if (typeof window === 'undefined') return 'https://invite.letscreatea.com';
  const host = window.location.hostname.toLowerCase();
  if (host === 'invite.letscreatea.com' || host === 'www.invite.letscreatea.com') {
    return 'https://invite.letscreatea.com';
  }
  return window.location.origin;
}

function resolveCanonicalPath(
  page: string,
  categoryFilter: string,
  template?: InvitationTemplate
): string {
  if ((page === 'invite' || page === 'preview') && template) {
    return `/${getShortSlugForTemplate(template.id)}`;
  }
  if (typeof window !== 'undefined') {
    const rawPath = window.location.pathname.toLowerCase();
    if (rawPath === '/custom-wedding-invitation-design-pakistan' || rawPath === '/custom-design') {
      return '/custom-wedding-invitation-design-pakistan';
    }
  }
  return getSeoPathForPage(page, categoryFilter);
}

export function applyPageSeo(
  page: string,
  categoryFilter: string,
  template?: InvitationTemplate,
  invitation?: InvitationData
) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const { title, description, imagePath } = buildSeoForRoute(
    page,
    categoryFilter,
    template,
    invitation
  );
  const origin = resolveCanonicalOrigin();
  const canonicalPath = resolveCanonicalPath(page, categoryFilter, template);
  const canonicalUrl = `${origin}${canonicalPath}`;
  const fullImageUrl = `${origin}${
    imagePath || '/assets/thumbnails/maroon_bow_envelope_start.jpg'
  }`;

  document.title = title;
  upsertMeta('name', 'description', description);
  upsertMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', fullImageUrl);
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', fullImageUrl);
  upsertCanonical(canonicalUrl);
}
