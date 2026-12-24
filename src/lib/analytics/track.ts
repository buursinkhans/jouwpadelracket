import type { AnalyticsEvent } from './events';
import { isInternalVisitor } from './internal';
import { capture } from './posthogClient';

/** Sends an event to PostHog (queued until it has loaded). No-op during server rendering and for own visits. */
export function trackEvent(event: AnalyticsEvent): void {
  if (typeof window === 'undefined' || isInternalVisitor()) return;
  const { name, ...rest } = event;
  const properties: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(rest)) {
    if (value !== undefined) properties[key] = value as string | number | boolean;
  }
  capture(name, properties);
}
