import { type PageProps, localeOf, alternates } from "@/i18n/locale";
import { translator } from "@/i18n/translate";
import { Multipass } from "./multipass";
import { resume } from "@/data/resume";
import { ShareCard } from "./share-card";

export async function generateMetadata({ params }: PageProps) {
  const locale = localeOf(await params);
  const t = translator(locale);
  return {
  alternates: alternates(locale, "/card"),
  title: t("Calling Card") + " · Kurt Bauer",
  description: t("Save Kurt Bauer’s contact details or share his calling card."),
  openGraph: {
    title: "Kurt Bauer · Senior Customer Engineer",
    description: t("Scan the card or save the contact."),
    images: [{ url: "https://kurtbauer.org/Kurt-Bauer-Calling-Card.png", width: 1200, height: 1686, alt: t("Kurt Bauer’s calling card") }],
  },
  };
}

export default async function CallingCard({ params }: PageProps) {
  const locale = localeOf(await params);
  const t = translator(locale);
  return (
    <section className="calling-pass" aria-labelledby="pass-title">
      <Multipass locale={locale} />
      <div className="pass-panel">
        <div className="pass-signals" aria-hidden="true">
          <i /><i /><i /><i /><i />
        </div>
        <h1 id="pass-title">{t("Calling Card")}</h1>
        <p className="pass-name">{resume.name} <span>{resume.headline}</span></p>
        <div className="pass-actions">
          <a className="pass-save" download="Kurt-Bauer.vcf" href="/Kurt-Bauer.vcf"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><circle cx="9" cy="7" r="3.35"/><path d="M2.5 20v-1.5c0-3.1 2.4-5.5 5.6-5.5h1.8c2.9 0 5.1 1.8 5.5 4.7M18.5 7.5v6m-3-3h6"/></svg>{t("Save contact")}</a>
          <ShareCard locale={locale} />
        </div>
        <a className="pass-offline" href={locale === "default" ? "/multipass/pass.html" : "/multipass/pass.html?lang=" + locale} aria-label={t("Open offline MULTIPASS")}>
          <span className="pass-wordmark"><span className="pass-stripes" aria-hidden="true"></span><b>MULTIPASS</b></span>
          <span className="pass-launch">{t("Open offline")}<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span>
        </a>
        <div className="pass-links pass-image" role="group" aria-label={t("Downloads and contact links")}>
          <a className="pass-download" download="Kurt-Bauer-Calling-Card.png" href="/Kurt-Bauer-Calling-Card.png" aria-label={t("Save image as a PNG")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d="M12 2.8v12m-4.6-4.5 4.6 4.6 4.6-4.6M3.5 14.5V18a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-3.5"/></svg>{t("Save image")}</a>
          <a href={"mailto:" + resume.email} title={resume.email} aria-label={t("Email Kurt Bauer at ") + resume.email}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><rect x="2.4" y="4.5" width="19.2" height="15" rx="3"/><path d="m3 6.4 7.7 6a2.2 2.2 0 0 0 2.6 0l7.7-6"/></svg>{t("Email")}</a>
          <a href={"https://" + resume.linkedin}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path fill="currentColor" stroke="none" fillRule="evenodd" d="M4.4 2h15.2A2.4 2.4 0 0 1 22 4.4v15.2a2.4 2.4 0 0 1-2.4 2.4H4.4A2.4 2.4 0 0 1 2 19.6V4.4A2.4 2.4 0 0 1 4.4 2ZM5.1 9.8h2.95v9H5.1zM6.58 5a1.71 1.71 0 1 0 0 3.42 1.71 1.71 0 1 0 0-3.42ZM10 9.8h2.8v1.24c.6-.96 1.52-1.54 2.91-1.54 2.55 0 3.38 1.57 3.38 4.35v4.95h-2.98v-4.63c0-1.31-.26-2.22-1.5-2.22-1.3 0-1.64.9-1.64 2.22v4.63H10Z"/></svg>LinkedIn</a>
          <a href={"https://" + resume.github}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path fill="currentColor" stroke="none" d="M12 1.2a10.95 10.95 0 0 0-3.46 21.34c.57.1.75-.25.75-.54v-2.1c-3.07.67-3.72-1.29-3.72-1.29-.52-1.3-1.24-1.64-1.24-1.64-.97-.65.08-.66.08-.66 1.08.06 1.68 1.11 1.68 1.11.98 1.73 2.56 1.23 3.2.94.11-.69.39-1.16.72-1.45-2.45-.27-5.03-1.23-5.03-5.41 0-1.15.42-2.16 1.14-2.93-.12-.28-.49-1.39.11-2.9 0 0 .92-.3 3.03 1.12a10.46 10.46 0 0 1 5.48 0c2.1-1.42 3.03-1.12 3.03-1.12.6 1.51.23 2.62.11 2.9.73.77 1.14 1.78 1.14 2.93 0 4.2-2.58 5.14-5.04 5.41.43.38.76 1.05.76 2.08V22c0 .3.17.64.76.54A10.95 10.95 0 0 0 12 1.2Z"/></svg>GitHub</a>
        </div>
      </div>
    </section>
  );
}
