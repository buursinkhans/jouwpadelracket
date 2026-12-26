'use client';

import { trackEvent } from '@/lib/analytics/track';

/** A partner link to a shop. The URL comes from the shop's feed; the click is counted. */
export function RetailerLink({ href, retailer, racket, label }: { href: string; retailer: string; racket: string; label: string }) {
  return (
    <a
      href={href}
      rel="sponsored nofollow noopener"
      target="_blank"
      className="btn bg-bal text-sm hover:bg-bal-donker"
      onClick={() => trackEvent({ name: 'retailer_click', retailer, racket, placement: 'racketpagina', linkType: 'product' })}
    >
      {label}
    </a>
  );
}
