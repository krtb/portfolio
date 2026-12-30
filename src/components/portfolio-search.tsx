"use client";
import { type Locale, localPath } from "@/i18n/locale";
import { translator } from "@/i18n/translate";

import { useEffect, useRef } from "react";
import { bindSearch } from "./search-controls";

function Lens() {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <circle cx="10.5" cy="10.5" r="7.3" /><path d="m16 16 5 5" />
  </svg>;
}

export function SearchButton({ locale }: { locale: Locale }) {
  const t = translator(locale);
  return (
    <button type="button" className="find-open" aria-label={t("Search portfolio")}
      aria-controls="portfolio-search" aria-haspopup="dialog" aria-keyshortcuts="Meta+K Control+K"
      title={t("Search portfolio (⌘ K or Ctrl K)")}>
      <Lens /><span>{t("Search")}</span>
    </button>
  );
}

export function PortfolioSearch({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => bindSearch(ref.current!, href => localPath(locale, href), locale), [locale]);
  return (
    <dialog ref={ref} className="find" id="portfolio-search" aria-label={t("Search portfolio")}>
      <div className="find-body">
        <div className="find-field" role="search">
          <Lens />
          <input type="search" id="find-term" aria-label={t("Search skills, roles, projects and posts")}
            placeholder={t("Skills, roles, projects, posts…")} autoComplete="off" spellCheck={false}
            maxLength={100} enterKeyHint="search" aria-controls="find-results" />
          <button type="button" className="find-close" aria-label={t("Close search")}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="find-scroll">
          <div className="find-topics" role="group" aria-label={t("Suggested searches")}>
            {["Customer engineering", "AI evaluation", "Vue.js", "SQL", "Spanish"].map(topic =>
              <button key={topic} type="button">{t(topic)}</button>)}
          </div>
          <p className="find-count" role="status" aria-live="polite" aria-atomic="true" />
          <ul id="find-results" />
        </div>
        <div className="find-help"><span>{t("↑ ↓ Move · ↵ Open · Esc Close")}</span><span>{t("⌘ K / Ctrl K")}</span></div>
      </div>
    </dialog>
  );
}
