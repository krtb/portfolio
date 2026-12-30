import { type Locale } from "@/i18n/locale";

const demos: Record<string, string> = {
  "salesforce-embedded-chat": "chat",
  "salesforce-knowledge": "knowledge",
  "data-sync": "data-sync",
};

export function DemoLink({ slug, title, locale }: { slug: string; title: string; locale: Locale }) {
  const demo = demos[slug];
  if (!demo) return null;
  const label = locale === "es" ? "Abrir demo" : locale === "de" ? "Demo starten" : "Launch demo";
  const note = locale === "es" ? "En inglés" : locale === "de" ? "Auf Englisch" : "";
  const suffix = locale === "default" ? "" : "?lang=" + locale;

  // These are static, independent browser demos. Keep native history and link controls.
  return (
    <div className="demo-action">
      <a className="demo-launch" href={`/demos/${demo}.html${suffix}`}
        aria-label={`${label} · ${title}${note ? " · " + note : ""}`}>
        {label}<span aria-hidden="true" />
      </a>
      {note && <small>{note}</small>}
    </div>
  );
}
