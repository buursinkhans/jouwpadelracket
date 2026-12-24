// Relative: next.config.ts loads this file, where the @/ alias does not resolve.
import { SITE_URL } from '../site';
import { cleanValue } from './sensitiveUrls';

/**
 * PostHog (EU cloud). This site has its own PostHog project, separate from jouwhockeystick.nl, so the
 * statistics never mix. The key is public by design (it ends up in every page) and comes from
 * NEXT_PUBLIC_POSTHOG_KEY; without it nothing is sent.
 */
export const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY ?? '';
/** Measurements go through our own domain (reverse proxy, next.config.ts) so ad blockers do not stop them. */
export const POSTHOG_PROXY_PATH = '/p8k';
export const POSTHOG_API_HOST = POSTHOG_PROXY_PATH;
export const POSTHOG_INGEST_ORIGIN = 'https://eu.i.posthog.com';
export const POSTHOG_ASSETS_ORIGIN = 'https://eu-assets.i.posthog.com';
export const POSTHOG_UI_HOST = 'https://eu.posthog.com';

const SITE_HOST = new URL(SITE_URL).hostname;
const TRACKED_HOSTS: ReadonlySet<string> = new Set([SITE_HOST, `www.${SITE_HOST}`]);

/** Only the production site counts: previews and local runs stay out of the statistics. */
export function isTrackedHost(hostname: string): boolean {
  return TRACKED_HOSTS.has(hostname.toLowerCase());
}

/** Cleans every value of an event before PostHog sends it (private query strings, see sensitiveUrls.ts). */
export function withoutSharedAnswers<T extends { properties: Record<string, unknown> }>(
  event: T | null,
): T | null {
  if (!event) return event;
  return cleanValue(event) as T;
}

/** Cookieless: no cookies, no storage, no session recordings and no person profiles: no consent banner needed. */
export const POSTHOG_INIT_OPTIONS = {
  api_host: POSTHOG_API_HOST,
  ui_host: POSTHOG_UI_HOST,
  cookieless_mode: 'always',
  person_profiles: 'identified_only',
  capture_pageview: 'history_change',
  capture_pageleave: true,
  autocapture: { url_ignorelist: ['/zoeken'] as string[] },
  enable_heatmaps: true,
  capture_dead_clicks: true,
  disable_session_recording: true,
  disable_surveys: true,
  disable_compression: true,
  before_send: withoutSharedAnswers,
} as const;
