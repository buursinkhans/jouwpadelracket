import type { Metadata } from 'next';

export const SITE_URL = 'https://jouwpadelracket.nl';
export const SITE_NAME = 'jouwpadelracket.nl';
export const CONTACT_EMAIL = 'info@jouwpadelracket.nl';
export const BRAND_PAYOFF = 'Eerlijk racketadvies op maat';

export const DEFAULT_TITLE = 'jouwpadelracket.nl — vind het padelracket dat bij je past';
export const DEFAULT_DESCRIPTION =
  'Advies voor een padelracket die past bij niveau, speelstijl en budget. Winkelvergoedingen tellen niet mee. Per racket zie je redenen en bronnen.';

const MAX_TITLE_LENGTH = 60;
export const MAX_DESCRIPTION_LENGTH = 158;

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:—-]+$/, '')}…`;
}

/** Per-page metadata with a canonical URL and matching Open Graph tags. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const canonical = absoluteUrl(path);
  const shortTitle = title ? truncate(title, MAX_TITLE_LENGTH) : undefined;
  const shortDescription = truncate(description, MAX_DESCRIPTION_LENGTH);
  return {
    ...(shortTitle ? { title: shortTitle } : {}),
    description: shortDescription,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      locale: 'nl_NL',
      siteName: SITE_NAME,
      url: canonical,
      ...(shortTitle ? { title: shortTitle } : {}),
      description: shortDescription,
    },
  };
}
