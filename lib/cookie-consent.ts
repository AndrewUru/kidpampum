export const COOKIE_CONSENT_STORAGE_KEY = "kidpampum_cookie_consent_v1";
export const COOKIE_CONSENT_EVENT = "kidpampum:cookie-consent-change";
export const COOKIE_CONSENT_DURATION_DAYS = 180;

export type CookieConsentChoice = "accepted" | "rejected";

type StoredCookieConsent = {
  choice: CookieConsentChoice;
  expiresAt: number;
};

export function readCookieConsent(): CookieConsentChoice | null {
  try {
    const rawValue = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!rawValue) return null;

    const stored = JSON.parse(rawValue) as StoredCookieConsent;
    if (
      (stored.choice !== "accepted" && stored.choice !== "rejected") ||
      !Number.isFinite(stored.expiresAt) ||
      stored.expiresAt <= Date.now()
    ) {
      window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
      return null;
    }

    return stored.choice;
  } catch {
    return null;
  }
}
export function saveCookieConsent(choice: CookieConsentChoice) {
  const expiresAt =
    Date.now() + COOKIE_CONSENT_DURATION_DAYS * 24 * 60 * 60 * 1000;

  window.localStorage.setItem(
    COOKIE_CONSENT_STORAGE_KEY,
    JSON.stringify({ choice, expiresAt } satisfies StoredCookieConsent),
  );
  window.dispatchEvent(
    new CustomEvent<CookieConsentChoice>(COOKIE_CONSENT_EVENT, {
      detail: choice,
    }),
  );
}

export function openCookiePreferences() {
  window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
  window.dispatchEvent(
    new CustomEvent<null>(COOKIE_CONSENT_EVENT, { detail: null }),
  );
}
