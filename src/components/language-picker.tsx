"use client";

import { language, languages, languageTag, localPath, plainPath, type Language, type Locale } from "@/i18n/locale";

// A native picker keeps the iOS sheet, keyboard controls and OS focus management.
export function LanguagePicker({ locale }: { locale: Locale }) {
  const current = language(locale);
  const name = { en: "Language", es: "Idioma", de: "Sprache" }[current];

  function choose(next: Language) {
    const url = new URL(location.href);
    url.pathname = localPath(next, plainPath(url.pathname));
    try { localStorage.setItem("kb-language", next); } catch { /* URL keeps the choice. */ }
    location.assign(url.href);
  }

  return (
    <label className="language" title={name}>
      <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.45" aria-hidden="true">
        <circle cx="10" cy="10" r="8.3" />
        <ellipse cx="10" cy="10" rx="3.6" ry="8.3" />
        <path d="M2 10h16" />
      </svg>
      <span aria-hidden="true">{current.toUpperCase()}</span>
      <span aria-hidden="true">{languages[current]}</span>
      <select aria-label={name} value={current} onChange={e => choose(e.target.value as Language)}>
        {Object.entries(languages).map(([code, label]) =>
          <option lang={languageTag(code as Language)} key={code} value={code}>{label}</option>)}
      </select>
    </label>
  );
}
