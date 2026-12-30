// Unprefixed English URLs keep existing bookmarks. A prefixed URL always wins.
export const languages = { en: "English", es: "Español (Perú)", de: "Deutsch" } as const;
export type Language = keyof typeof languages;
export type Locale = Language | "default";
export type PageProps = { params: Promise<{ lang?: string }> };

export function localeOf({ lang }: { lang?: string }): Locale {
  return lang === "es" || lang === "de" || lang === "en" ? lang : "default";
}
export function language(locale: Locale): Language {
  return locale === "default" ? "en" : locale;
}
// Keep /es and the saved language key stable for all Spanish-speaking visitors.
export function languageTag(locale: Locale) {
  return locale === "es" ? "es-PE" : language(locale);
}

export function localPath(locale: Locale, path: string) {
  return locale === "default" ? path : "/" + locale + (path === "/" ? "" : path.startsWith("/#") ? path.slice(1) : path);
}
export function plainPath(path: string) {
  return path.replace(/^\/(en|es|de)(?=\/|$)/, "") || "/";
}
export function alternates(locale: Locale, path: string) {
  const url = (lang: Locale) => "https://kurtbauer.org" + localPath(lang, path);
  return {
    canonical: url(language(locale) === "en" ? "default" : locale),
    languages: { en: url("en"), es: url("es"), de: url("de"), "x-default": url("default") },
  };
}

// Only the unprefixed layout includes this pre-paint script. Never send
// language preferences to a translation service or infer them from location.
export const detectLanguage = `(function(){
  let lang;
  try { lang=localStorage.getItem('kb-language') } catch {}
  if (!['en','es','de'].includes(lang)) {
    lang=(navigator.languages?.length ? navigator.languages : [navigator.language])
      .map(tag=>tag.toLowerCase().split('-')[0]).find(code=>['en','es','de'].includes(code));
  }
  if(lang==='es'||lang==='de'){
    const url=new URL(location.href);
    url.pathname='/'+lang+(url.pathname==='/'?'':url.pathname);
    location.replace(url.href);
  }
})()`;
