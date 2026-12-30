import { type PageProps, localeOf, alternates } from "@/i18n/locale";
import { translator } from "@/i18n/translate";
import { ProjectList } from "@/components/project-list";

export async function generateMetadata({ params }: PageProps) {
  const locale = localeOf(await params);
  const t = translator(locale);
  return { title: t("Projects") + ", Kurt Bauer", description: t("Kurt Bauer’s work on predictive models, AI agent evaluation, customer integrations and data migration at Pendo and in personal projects."),
    alternates: alternates(locale, "/projects") };
}

export default async function Projects({ params }: PageProps) {
  const locale = localeOf(await params);
  const t = translator(locale);
  return (
    <>
      <h1>{t("Projects")}</h1>
      <ProjectList locale={locale} />
    </>
  );
}
