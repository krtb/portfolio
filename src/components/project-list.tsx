import { DemoLink } from "@/components/demo-link";
import { type Locale, localPath } from "@/i18n/locale";
import { translator } from "@/i18n/translate";
import { narrative } from "@/i18n/narrative";
import { ProjectFigure } from "@/components/project-figure";
import Link from "next/link";
import { formatProductText, formatTechnicalText, PendoName } from "@/components/technical-text";
import { personalProjects, projects } from "@/data/projects";

export function ProjectList({ compact = false, locale }: { compact?: boolean; locale: Locale }) {
  const t = translator(locale);
  const say = narrative(locale);
  const personal = personalProjects.filter(project => !compact || project.featured);
  return (
    <>
      <section className="row project-group">
        <h2>{t(personal.length === 1 ? "Personal Project" : "Personal Projects")}</h2>
        <div className="space-y-9">
          {personal.map(({ slug, title, status, description, url }) => (
            <article key={slug} id={slug} className="project-entry" data-project={slug}>
              <div>
                <div id={slug === "report-integrity-toolkit" ? "second-reader" : undefined} className="flex flex-wrap items-baseline gap-x-4">
                  <h3>{url ? <a href={url}>{title}</a> : title}</h3>
                  <span className="note">{t(status)}</span>
                </div>
                <p>{formatTechnicalText(t(description))}</p>
              </div>
              <ProjectFigure locale={locale} slug={slug} />
            </article>
          ))}
        </div>
      </section>
      <section className="row project-group">
        <h2 id="work-at-pendo" className="scroll-mt-8">{t("Work at ")}<PendoName /></h2>
        <div className={compact ? "space-y-6" : "space-y-9"}>
          {compact && (
            <div className="pendo-story max-w-[72ch] space-y-5">
              <p>{say("I joined {0} in Professional Services. I built JavaScript integrations so people could read a help article or talk to support without leaving the app.", <PendoName />)}</p>
              <p>{say("Why would a {0} disappear on refresh? I found that CXone had restored the conversation, but the help panel had opened a blank chat form over it. I added a check for an active session so the conversation stayed in view.", <Link href={localPath(locale, "/projects/salesforce-embedded-chat")}>{t("support chat")}</Link>)}</p>
              <p>{say("Five pages in a customer’s app were missing article suggestions from {0}. I compared the rows our integration read with the customer’s spreadsheet. Four entries were past the row limit. I raised it and verified the fix in production. The fifth page was missing from the spreadsheet.", <Link href={localPath(locale, "/projects/salesforce-knowledge")}>Salesforce Knowledge</Link>)}</p>
              <p>{say("On one {0} project a data engineer wanted to load only new clicks. A click from Tuesday can arrive on Thursday, still stamped Tuesday. I recommended replacing Tuesday’s batch with the corrected export so the warehouse would count each click once.", <Link href={localPath(locale, "/projects/data-sync")}>Data Sync</Link>)}</p>
              <p>{say("Today I build tools for the Predict team. My tests flag when a SQL change shifts a churn model’s cutoff from “after day 30” to “on or after day 30.”")}</p>
            </div>
          )}
          {projects.map(({ slug, title, description, useDetailAsCaption, detail }) => (
            <article key={slug} className="project-entry" data-project={slug}>
              <div>
                <h3>
                  <Link href={localPath(locale, `/projects/${slug}`)}>
                    {formatTechnicalText(t(title.replace(/^Pendo /, "")))}
                  </Link>
                </h3>
                <p>{formatProductText(t(description))}</p>
                <DemoLink slug={slug} title={t(title)} locale={locale} />
              </div>
              <ProjectFigure locale={locale} slug={slug} detail={useDetailAsCaption ? detail : undefined} />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
