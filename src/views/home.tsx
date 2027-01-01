import { type PageProps, localeOf, alternates } from "@/i18n/locale";
import { translator } from "@/i18n/translate";
import { narrative } from "@/i18n/narrative";
export async function generateMetadata({ params }: PageProps) {
  const locale = localeOf(await params);
  const t = translator(locale);
  return { title: "Kurt Bauer, Senior Customer Engineer", description: t("Kurt Bauer is a Senior Customer Engineer in Brooklyn. He helps customers evaluate churn models at Pendo and builds tools to check AI agents’ claims against business records."),
    alternates: alternates(locale, "/") };
}
import { ProjectList } from "@/components/project-list";

export default async function Home({ params }: PageProps) {
  const locale = localeOf(await params);
  const t = translator(locale);
  const say = narrative(locale);
  return (
    <>
      <header className="row intro">
        <div>
          <h1>Kurt Bauer</h1>
          <span className="note">Brooklyn, New York</span>
        </div>
        <div className="intro-copy">
          <p>{say("I’m a Senior Customer Engineer at Pendo. I’ve built integrations for support teams, worked on migration tools and helped data engineers account for late events. Today I work with {0} customers to see how well our churn predictions hold up at renewal. On my own time, I test when an AI agent has enough evidence to say a job is done.", <a className="pendo-name" href="https://www.pendo.io/product/pendo-predict/">Pendo Predict</a>)}</p>
          <p id="spoken" className="spoken">{t("I speak English, Spanish and German.")}</p>
        </div>
      </header>
      <ProjectList compact locale={locale} />
    </>
  );
}
