import type { Metadata } from "next";
import { Download } from "lucide-react";
import { formatTechnicalText } from "@/components/technical-text";
import { resume } from "@/data/resume";

export const metadata: Metadata = {
  title: "Resume, Kurt Bauer",
  description:
    "Resume of Kurt Bauer, Senior Customer Engineer in Brooklyn, New York. Read it here or download the PDF.",
};

const sectionLabel =
  "text-sm text-zinc-600 dark:text-zinc-400 uppercase tracking-wide mb-4";
const muted = "text-zinc-600 dark:text-zinc-400";
const link =
  "underline underline-offset-4 decoration-zinc-300 dark:decoration-zinc-700 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors";

const companyUrls: Record<string, string> = {
  Pendo: "https://www.pendo.io",
};
const schoolUrls: Record<string, string> = {
  "Flatiron School": "https://flatironschool.com",
  "University of Florida": "https://www.ufl.edu",
};

export default function Resume() {
  return (
    <>
      <div className="resume max-w-[72ch] mx-auto">
        <div className="resume-bar flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-12">
          <h1 className="text-3xl tracking-tight">Resume</h1>
          <a
            href="/Kurt_Bauer_Resume.pdf"
            download
            className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-zinc-200 dark:border-zinc-800 px-4 py-3 text-sm font-medium hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
          >
            <Download size={16} aria-hidden="true" />
            Download PDF
          </a>
        </div>

        {/* Header */}
        <section className="mb-12">
          <h2 className="resume-name text-2xl tracking-tight mb-1">{resume.name}</h2>
          <p className={`resume-subtitle ${muted} mb-4`}>{resume.headline}</p>
          <p className={`resume-contacts ${muted} text-sm flex flex-wrap gap-x-4 gap-y-1 mb-6`}>
            <span>{resume.location}</span>
            <a href={`mailto:${resume.email}`}><span>{resume.email}</span></a>
            <a
              href={`https://${resume.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              <span className="contact-short">LinkedIn <span aria-hidden="true">↗</span></span>
              <span className="contact-full">{resume.linkedin}</span>
            </a>
            <a
              href={`https://${resume.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              <span className="contact-short">GitHub <span aria-hidden="true">↗</span></span>
              <span className="contact-full">{resume.github}</span>
            </a>
          </p>
          <p className={`${muted} leading-relaxed`}>{formatTechnicalText(resume.summary)}</p>
        </section>

        {/* Experience */}
        <section className="mb-12">
          <h2 className={sectionLabel}>Experience</h2>
          <div className="space-y-8">
            {resume.jobs.flatMap((job) =>
              job.roles.map((role) => (
                <div className="role" key={`${job.company}-${role.title}`}>
                  <h3>{role.title}</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                    {companyUrls[job.company] ? (
                      <a
                        href={companyUrls[job.company]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={link}
                      >
                        {formatTechnicalText(job.company)}
                      </a>
                    ) : (
                      formatTechnicalText(job.company)
                    )}
                    , <span className="dates">{role.dates}</span>
                  </p>
                  <ul
                    className={`${muted} list-disc pl-5 space-y-2 leading-relaxed`}
                  >
                    {role.bullets.map((bullet) => (
                      <li key={bullet}>{formatTechnicalText(bullet)}</li>
                    ))}
                  </ul>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Education */}
        <section className="mb-12">
          <h2 className={sectionLabel}>Education</h2>
          <div className="space-y-2">
            {resume.education.map((e) => (
              <p key={e.school} className={muted}>
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  {schoolUrls[e.school] ? (
                    <a
                      href={schoolUrls[e.school]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={link}
                    >
                      {e.school}
                    </a>
                  ) : (
                    e.school
                  )}
                </span>
                , {e.detail}
              </p>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <h2 className={sectionLabel}>Technical skills</h2>
          <div className="space-y-2">
            {resume.skills.map((s) => (
              <p key={s.label} className={muted}>
                <span className="font-medium mr-2 text-zinc-900 dark:text-zinc-100">
                  {s.label}{" "}
                </span>
                {formatTechnicalText(s.items)}
              </p>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
