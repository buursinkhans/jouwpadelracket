'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/analytics/track';
import type { AnalyticsEvent } from '@/lib/analytics/events';

/** Fires one analytics event when the page is shown. Renders nothing. */
export function TrackOnMount({ event }: { event: AnalyticsEvent }) {
  useEffect(() => {
    trackEvent(event);
    // One event per page view.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
