import { type PageProps, localeOf, alternates } from "@/i18n/locale";
import { translator } from "@/i18n/translate";
import { Download } from "lucide-react";
import { formatProductText, formatTechnicalText } from "@/components/technical-text";
import { roleId } from "@/data/search";
import { resume } from "@/data/resume";

export async function generateMetadata({ params }: PageProps) {
  const locale = localeOf(await params);
  const t = translator(locale);
  return { title: t("Resume") + ", Kurt Bauer", description: t("Resume of Kurt Bauer, Senior Customer Engineer in Brooklyn, New York. Read it here or download the PDF."),
    alternates: alternates(locale, "/resume") };
}

const muted = "text-zinc-600 dark:text-zinc-400";

const companyUrls: Record<string, string> = {
  Pendo: "https://www.pendo.io",
};
const schoolUrls: Record<string, string> = {
  "Flatiron School": "https://flatironschool.com",
  "University of Florida": "https://www.ufl.edu",
};

export default async function Resume({ params }: PageProps) {
  const locale = localeOf(await params);
  const t = translator(locale);
  return (
    <>
      <div className="resume max-w-[72ch] mx-auto">
        <div className="resume-bar">
          <h1>{t("Resume")}</h1>
          <a
            href="/Kurt_Bauer_Resume.pdf"
            download hrefLang="en"
            className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium"
          >
            <Download size={16} aria-hidden="true" />
            {t("Download PDF")}
          </a>
        </div>

        {/* Header */}
        <section className="mb-12">
          <h2 className="resume-name text-2xl tracking-tight mb-1">{resume.name}</h2>
          <p className={`resume-subtitle ${muted} mb-4`}>{resume.headline}</p>
          <p className="resume-contacts text-sm flex flex-wrap">
            <span>{resume.location}</span>
            <a href={`mailto:${resume.email}`}><span>{resume.email}</span></a>
            <a
              href={`https://${resume.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-short">LinkedIn <span aria-hidden="true">↗</span></span>
              <span className="contact-full">{resume.linkedin}</span>
            </a>
            <a
              href={`https://${resume.github}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-short">GitHub <span aria-hidden="true">↗</span></span>
              <span className="contact-full">{resume.github}</span>
            </a>
          </p>
          <p className={`${muted} leading-relaxed`}>{formatTechnicalText(t(resume.summary))}</p>
        </section>

        {/* Experience */}
        <section className="mb-12">
          <h2 className="resume-heading" id="experience">{t("Experience")}</h2>
          <div className="space-y-8">
            {resume.jobs.flatMap((job) =>
              job.roles.map((role) => (
                <div className="role" id={roleId(job.company, role.title)} key={`${job.company}-${role.title}`}>
                  <h3>{role.title}</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                    {companyUrls[job.company] ? (
                      <a
                        href={companyUrls[job.company]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={job.company === "Pendo" ? "pendo-name" : undefined}
                      >
                        {job.company}
                      </a>
                    ) : (
                      formatTechnicalText(t(job.company))
                    )}
                    , <span className="dates">{t(role.dates)}</span>
                  </p>
                  <ul
                    className={`${muted} list-disc pl-5 space-y-2 leading-relaxed`}
                  >
                    {role.bullets.map((bullet) => (
                      <li key={bullet}>{formatProductText(t(bullet))}</li>
                    ))}
                  </ul>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Public work */}
        <section className="mb-12">
          <h2 className="resume-heading" id="selected-projects">{t("Selected Projects")}</h2>
          <div className="space-y-5">
            {resume.projects.map(({ title, url, description }) => (
              <div key={url}>
                <h3><a href={url}>{t(title)}</a></h3>
                <p className={muted}>{t(description)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mb-12">
          <h2 className="resume-heading" id="education">{t("Education")}</h2>
          <div className="space-y-2">
            {resume.education.map((e) => (
              <p key={e.school} className={muted}>
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  {schoolUrls[e.school] ? (
                    <a
                      href={schoolUrls[e.school]}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {e.school}
                    </a>
                  ) : (
                    e.school
                  )}
                </span>
                , {t(e.detail)}
              </p>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <h2 className="resume-heading" id="technical-skills">{t("Technical Skills")}</h2>
          <dl className="resume-skills">
            {resume.skills.map(({ label, items }) => (
              <div key={t(label)}>
                <dt>{t(label)}</dt>
                <dd>{formatTechnicalText(t(items))}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
