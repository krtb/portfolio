import { ProjectFigure } from "@/components/project-figure";
import { ProjectArt } from "@/components/project-art";
import { formatProductText, formatTechnicalText, PendoName } from "@/components/technical-text";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject({ params }: Props) {
  const { slug } = await params;
  return projects.find(project => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const project = await getProject(props);
  return { title: project.title + ", Kurt Bauer", description: project.description };
}

export default async function ProjectPage(props: Props) {
  const project = await getProject(props);
  const { discussion, example } = project;
  // Short case studies use their existing outcome paragraph as the figure caption.
  const captionIsDetail = project.useDetailAsCaption;
  const detail = <p>{formatTechnicalText(project.detail)}</p>;
  return (
    <article className="mx-auto max-w-[65ch] space-y-6 text-lg">
      <Link href="/projects" className="inline-block text-base">All Projects</Link>
      <h1>{formatTechnicalText(project.title)}</h1>
      <div className="note">{project.team} at <PendoName /></div>
      <p className="case-intro"><ProjectArt slug={project.slug} />{formatProductText(project.description)}</p>
      <ProjectFigure slug={project.slug} detail={captionIsDetail ? project.detail : undefined} />
      {discussion && (
        <section className="project-section space-y-5" aria-labelledby="discussion-title">
          <h2 id="discussion-title">{discussion.title}</h2>
          {discussion.paragraphs.map(paragraph => (
            <p key={paragraph}>{formatTechnicalText(paragraph)}</p>
          ))}
        </section>
      )}
      {example ? (
        <section className="project-section load-example space-y-5" aria-labelledby="example-title">
          <h2 id="example-title">{example.title}</h2>
          {detail}
          <p>{formatTechnicalText(example.intro)}</p>
          <table>
            <caption>{example.caption}</caption>
            <thead>
              <tr>
                {example.columns.map(label => <th key={label} scope="col">{label}</th>)}
              </tr>
            </thead>
            <tbody>
              {example.rows.map(([label, ...counts]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {counts.map((count, index) => <td key={example.columns[index + 1]}>{count}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <p>{formatTechnicalText(example.explanation)}</p>
          <p>{formatTechnicalText(example.takeaway)}</p>
        </section>
      ) : captionIsDetail ? null : detail}
    </article>
  );
}
