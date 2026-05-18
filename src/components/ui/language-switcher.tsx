"use client";

import { useLanguage } from "@/contexts/language-context";
import type { Locale } from "@/lib/i18n";

/* const flags: Record<Locale, string> = {
  th: "🇹🇭",
  en: "🇬🇧",
}; */

const labels: Record<Locale, string> = {
  th: "TH",
  en: "EN",
};

export function LanguageSwitcher() {
  const { locale, setLocale, isPending } = useLanguage();
  const next: Locale = locale === "th" ? "en" : "th";

  return (
    <button
      onClick={() => setLocale(next)}
      disabled={isPending}
      title={locale === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}
      className="flex items-center gap-1 rounded-full border border-gray-200 px-4 py-2 text-xs font-medium text-gray-600 hover:border-orange-400 hover:text-orange-500 transition-colors disabled:opacity-50"
    >
      {/* <span>{flags[locale]}</span> */}
      <span>{labels[locale]}</span>
    </button>
  );
}
