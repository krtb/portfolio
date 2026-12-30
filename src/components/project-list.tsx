import { ProjectFigure } from "@/components/project-figure";
import Link from "next/link";
import { formatProductText, formatTechnicalText, PendoName } from "@/components/technical-text";
import { personalProjects, projects } from "@/data/projects";

export function ProjectList({ compact = false }: { compact?: boolean }) {
  const personal = personalProjects.filter(project => !compact || project.featured);
  return (
    <>
      <section className="row project-group">
        <h2>{personal.length === 1 ? "Personal Project" : "Personal Projects"}</h2>
        <div className="space-y-9">
          {personal.map(({ slug, title, status, description, url }) => (
            <article key={slug} id={slug} className="project-entry" data-project={slug}>
              <div>
                <div className="flex flex-wrap items-baseline gap-x-4">
                  <h3>{url ? <a href={url}>{title}</a> : title}</h3>
                  <span className="note">{status}</span>
                </div>
                <p>{formatTechnicalText(description)}</p>
              </div>
              <ProjectFigure slug={slug} />
            </article>
          ))}
        </div>
      </section>
      <section className="row project-group">
        <h2 id="work-at-pendo" className="scroll-mt-8">Work at <PendoName /></h2>
        <div className={compact ? "space-y-6" : "space-y-9"}>
          {compact && (
            <p className="max-w-[72ch]">
              I’ve spent five years at <PendoName />, a software company with <a href="https://www.pendo.io/about/">850+ employees</a>.
              In Professional Services, I cut one customer’s workflow from more than 140 steps to 14.
              Today I build tools that help other engineers check the SQL behind churn predictions.
            </p>
          )}
          {projects.map(({ slug, title, description, useDetailAsCaption, detail }) => (
            <article key={slug} className="project-entry" data-project={slug}>
              <div>
                <h3>
                  <Link href={`/projects/${slug}`}>
                    {formatTechnicalText(title.replace(/^Pendo /, ""))}
                  </Link>
                </h3>
                <p>{formatProductText(description)}</p>
              </div>
              <ProjectFigure slug={slug} detail={useDetailAsCaption ? detail : undefined} />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
