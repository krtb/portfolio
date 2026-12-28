import Link from "next/link";
import { personalProjects, projects } from "@/data/projects";

export function ProjectList({ compact = false }: { compact?: boolean }) {
  return (
    <>
      <section className="row">
        <h2>Personal projects</h2>
        <div className="space-y-9">
          {personalProjects.map(({ title, status, description, url }) => (
            <article key={title}>
              <div className="flex flex-wrap items-baseline gap-x-4">
                <h3>{url ? <a href={url}>{title}</a> : title}</h3>
                <span className="note">{status}</span>
              </div>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="row">
        <h2>Work at Pendo</h2>
        <div className={compact ? "space-y-6" : "space-y-9"}>
          {projects.map(({ slug, title, description }) => (
            <article key={slug}>
              <h3><Link href={`/projects/${slug}`}>{title}</Link></h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
