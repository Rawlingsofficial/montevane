// Cookie consent for Google Analytics. Visitors in Europe (EU/EEA, UK, Switzerland)
// are asked first; GA does not load for them until they agree. Everyone else is
// counted as before. The choice is kept in localStorage under "mv_consent".
export const CONSENT_KEY = "mv_consent";
export const CONSENT_OPEN_EVENT = "mv:cookie-settings";

/** Same test as the inline GA snippet: the browser's time zone is in Europe. */
export const EUROPE_TZ_SOURCE = String.raw`^(Europe\/|Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe))`;

export function needsConsent(): boolean {
  try {
    return new RegExp(EUROPE_TZ_SOURCE).test(Intl.DateTimeFormat().resolvedOptions().timeZone || "");
  } catch {
    return false;
  }
}

export type ConsentChoice = "granted" | "denied";

export function readConsent(): ConsentChoice | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {}
  const w = window as unknown as { mvStartGA?: () => void; mvStopGA?: () => void };
  if (choice === "granted") w.mvStartGA?.();
  else w.mvStopGA?.();
}
