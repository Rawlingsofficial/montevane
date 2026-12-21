"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { CONSENT_OPEN_EVENT, needsConsent, readConsent, saveConsent, type ConsentChoice } from "@/lib/consent";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/config";

const COPY: Record<Locale, { title: string; body: string; privacy: string; accept: string; decline: string }> = {
  en: {
    title: "Cookies",
    body: "We use Google Analytics to see how visitors find and use our site, so we can make it better. It only runs if you agree. No advertising cookies.",
    privacy: "Privacy policy",
    accept: "Accept",
    decline: "Decline",
  },
  de: {
    title: "Cookies",
    body: "Wir nutzen Google Analytics, um zu sehen, wie Besucher unsere Website finden und nutzen – so können wir sie verbessern. Das läuft nur mit Ihrer Zustimmung. Werbe-Cookies setzen wir nicht ein.",
    privacy: "Datenschutz",
    accept: "Zustimmen",
    decline: "Ablehnen",
  },
  uz: {
    title: "Cookie fayllar",
    body: "Saytimizni qanday topishingiz va ishlatishingizni ko'rish uchun Google Analytics'dan foydalanamiz. U faqat roziligingiz bilan ishlaydi. Reklama cookie fayllari yo'q.",
    privacy: "Maxfiylik siyosati",
    accept: "Roziman",
    decline: "Rad etish",
  },
};

/** Asks visitors in Europe before Google Analytics loads. Reopened from the footer. */
export function CookieBanner({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Shown a moment after load, so it never holds up the first paint.
    const timer = setTimeout(() => {
      if (needsConsent() && !readConsent()) setOpen(true);
    }, 800);
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => {
      clearTimeout(timer);
      window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
    };
  }, []);

  if (!open) return null;
  const c = COPY[locale];
  const choose = (choice: ConsentChoice) => {
    saveConsent(choice);
    setOpen(false);
  };
  const button = "min-h-11 flex-1 px-5 text-xs tracking-[0.15em] uppercase transition-opacity hover:opacity-80 sm:flex-none";

  return (
    <div role="dialog" aria-live="polite" aria-labelledby="cookie-title" className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:inset-x-auto sm:right-4 sm:bottom-4 sm:max-w-md sm:p-0">
      <div className="border border-border bg-white p-5 text-foreground shadow-xl">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden>
            <rect x="3" y="11" width="5" height="10" rx="2.5" fill="#F9AB00" />
            <rect x="9.5" y="3" width="5" height="18" rx="2.5" fill="#F9AB00" />
            <circle cx="19" cy="18.5" r="2.5" fill="#E37400" />
          </svg>
          <p id="cookie-title" className="font-heading text-xl">
            {c.title}
          </p>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-foreground/80">
          {c.body}{" "}
          <Link href={localePath(locale, "/privacy")} className="underline underline-offset-4">
            {c.privacy}
          </Link>
        </p>
        <div className="mt-4 flex gap-3">
          <button type="button" onClick={() => choose("denied")} className={`${button} border border-foreground`}>
            {c.decline}
          </button>
          <button type="button" onClick={() => choose("granted")} className={`${button} border border-foreground bg-foreground text-background`}>
            {c.accept}
          </button>
        </div>
      </div>
    </div>
  );
}

/** Footer link that reopens the banner so a choice can be changed at any time. */
export function CookieSettingsLink({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))} className="underline-offset-4 hover:underline">
      {label}
    </button>
  );
}
