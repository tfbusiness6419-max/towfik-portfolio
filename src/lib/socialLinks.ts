import { BioData } from '../types';

export const DEFAULT_SOCIAL_LINKS = {
  linkedinUrl: 'https://www.linkedin.com/',
  facebookUrl: 'https://www.facebook.com/',
  instagramUrl: 'https://www.instagram.com/',
  whatsapp: 'https://wa.me/8801000000000',
} as const;

/**
 * Normalizes a web/social profile URL and falls back to `fallback` when empty.
 */
export function normalizeSocialUrl(raw?: string, fallback = ''): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return fallback;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed.replace(/^\/+/, '')}`;
}

/**
 * Converts local/international phone numbers (e.g. `01XXXXXXXXX` or `+8801XXXXXXXXX`)
 * to `https://wa.me/8801XXXXXXXXX`, or preserves direct `wa.me` / `https://` links.
 */
export function normalizeWhatsAppUrl(
  raw?: string,
  fallback: string = DEFAULT_SOCIAL_LINKS.whatsapp
): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return fallback;

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  if (/^(wa\.me|api\.whatsapp\.com)\//i.test(trimmed)) {
    return `https://${trimmed}`;
  }

  // Strip spaces, dashes, parentheses, and leading +
  const digitsOnly = trimmed.replace(/[^\d]/g, '');
  if (!digitsOnly) return fallback;

  // Convert Bangladesh 11-digit local number (01XXXXXXXXX) -> 8801XXXXXXXXX
  if (digitsOnly.startsWith('01') && digitsOnly.length === 11) {
    return `https://wa.me/88${digitsOnly}`;
  }

  // Handle 00-prefixed international numbers (e.g. 008801XXXXXXXXX)
  if (digitsOnly.startsWith('00') && digitsOnly.length > 4) {
    return `https://wa.me/${digitsOnly.slice(2)}`;
  }

  return `https://wa.me/${digitsOnly}`;
}

/**
 * Resolves all four Contact & Social URLs from BioData with clean defaults.
 */
export function resolveSocialLinks(bio: Partial<BioData>) {
  return {
    linkedinUrl: normalizeSocialUrl(bio.linkedinUrl, DEFAULT_SOCIAL_LINKS.linkedinUrl),
    facebookUrl: normalizeSocialUrl(bio.facebookUrl, DEFAULT_SOCIAL_LINKS.facebookUrl),
    instagramUrl: normalizeSocialUrl(bio.instagramUrl, DEFAULT_SOCIAL_LINKS.instagramUrl),
    whatsappUrl: normalizeWhatsAppUrl(bio.whatsapp, DEFAULT_SOCIAL_LINKS.whatsapp),
  };
}
