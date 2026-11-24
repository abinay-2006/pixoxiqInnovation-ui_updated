import { API_URL } from './api';

// Bump when the cookie policy changes: visitors are asked again
export const COOKIE_POLICY_VERSION = '1.0';

const VISITOR_COOKIE = 'pxq_vid';
const CONSENT_COOKIE = 'pxq_consent';
const MAX_AGE = 60 * 60 * 24 * 180; // 180 days
const OPEN_EVENT = 'pxq:open-cookie-settings';
const CHANGE_EVENT = 'pxq:cookie-consent-changed';

export type ConsentDecision = 'accepted' | 'rejected' | 'custom';
export interface CookiePreferences {
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
}
export interface StoredConsent {
  decision: ConsentDecision;
  preferences: CookiePreferences;
  version: string;
}
export interface ConsentDetails {
  email?: string;
  name?: string;
  phone?: string;
  company?: string;
  marketingOptIn?: boolean;
  website?: string; // honeypot
}

const readCookie = (name: string) =>
  document.cookie
    .split('; ')
    .find((c) => c.startsWith(`${name}=`))
    ?.slice(name.length + 1);

const writeCookie = (name: string, value: string) => {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${value}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;
};

export const getVisitorId = () => {
  let id = readCookie(VISITOR_COOKIE);
  if (!id || !/^[A-Za-z0-9_-]{8,64}$/.test(id)) {
    id = crypto.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}`;
    writeCookie(VISITOR_COOKIE, id);
  }
  return id;
};

/** Saved consent for the current policy version, or null if the visitor must be asked */
export const getStoredConsent = (): StoredConsent | null => {
  try {
    const raw = readCookie(CONSENT_COOKIE);
    if (!raw) return null;
    const parsed = JSON.parse(decodeURIComponent(raw)) as StoredConsent;
    return parsed.version === COOKIE_POLICY_VERSION ? parsed : null;
  } catch {
    return null;
  }
};

/** Check before loading analytics / marketing scripts */
export const hasConsent = (category: keyof CookiePreferences) => getStoredConsent()?.preferences[category] === true;

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT));
export const onOpenCookieSettings = (fn: () => void) => {
  window.addEventListener(OPEN_EVENT, fn);
  return () => window.removeEventListener(OPEN_EVENT, fn);
};

/** Stores the choice locally (works offline) then records it on the server */
export const saveConsent = async (
  decision: ConsentDecision,
  preferences: CookiePreferences,
  details: ConsentDetails = {},
  token?: string | null
) => {
  const stored: StoredConsent = { decision, preferences, version: COOKIE_POLICY_VERSION };
  writeCookie(CONSENT_COOKIE, encodeURIComponent(JSON.stringify(stored)));
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: stored }));

  const res = await fetch(`${API_URL}/public/cookie-consent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify({
      visitorId: getVisitorId(),
      decision,
      preferences,
      ...details,
      policyVersion: COOKIE_POLICY_VERSION,
      page: location.pathname,
      referrer: document.referrer || undefined,
      language: navigator.language,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      screen: `${screen.width}x${screen.height}`,
    }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) {
    throw new Error(json.message || (res.status === 429 ? 'Too many requests, please try again later' : 'Could not save your details'));
  }
};
