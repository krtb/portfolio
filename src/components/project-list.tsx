import Link from "next/link";
import { formatProductText, formatTechnicalText, PendoName } from "@/components/technical-text";
import { personalProjects, projects } from "@/data/projects";

export function ProjectList({ compact = false }: { compact?: boolean }) {
  const personal = personalProjects.filter(project => !compact || project.featured);
  return (
    <>
      <section className="row">
        <h2>{personal.length === 1 ? "Personal Project" : "Personal Projects"}</h2>
        <div className="space-y-9">
          {personal.map(({ title, status, description, url }) => (
            <article key={title}>
              <div className="flex flex-wrap items-baseline gap-x-4">
                <h3>{url ? <a href={url}>{title}</a> : title}</h3>
                <span className="note">{status}</span>
              </div>
              <p>{formatTechnicalText(description)}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="row">
        <h2 id="work-at-pendo" className="scroll-mt-8">Work at <PendoName /></h2>
        <div className={compact ? "space-y-6" : "space-y-9"}>
          {projects.map(({ slug, title, description }) => (
            <article key={slug}>
              <h3>
                <Link href={`/projects/${slug}`}>
                  {formatTechnicalText(title.replace(/^Pendo /, ""))}
                </Link>
              </h3>
              <p>{formatProductText(description)}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
