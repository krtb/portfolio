import { DemoLink } from "@/components/demo-link";
import { localeOf, localPath, alternates } from "@/i18n/locale";
import { translator } from "@/i18n/translate";
import { ProjectFigure } from "@/components/project-figure";
import { formatProductText, formatTechnicalText, PendoName } from "@/components/technical-text";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string; lang?: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject({ params }: Props) {
  const { slug } = await params;
  return projects.find(project => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const project = await getProject(props);
  const locale = localeOf(await props.params);
  const t = translator(locale);
  return { title: t(project.title) + ", Kurt Bauer", description: t(project.description),
    alternates: alternates(locale, "/projects/" + project.slug) };
}

export default async function ProjectPage(props: Props) {
  const project = await getProject(props);
  const locale = localeOf(await props.params);
  const t = translator(locale);
  const { discussion, example } = project;
  // Short case studies use their existing outcome paragraph as the figure caption.
  const captionIsDetail = project.useDetailAsCaption;
  const detail = <p>{formatTechnicalText(t(project.detail))}</p>;
  return (
    <article className="mx-auto max-w-[65ch] space-y-6 text-lg">
      <Link href={localPath(locale, "/projects")} className="inline-block text-base">{t("All Projects")}</Link>
      <h1>{formatTechnicalText(t(project.title))}</h1>
      <div className="note">{t(project.team)}{t(" at ")}<PendoName /></div>
      <p>{formatProductText(t(project.description))}</p>
      <DemoLink slug={project.slug} title={t(project.title)} locale={locale} />
      <ProjectFigure locale={locale} slug={project.slug} detail={captionIsDetail ? project.detail : undefined} />
      {discussion && (
        <section className="project-section space-y-5" aria-labelledby="discussion-title">
          <h2 id="discussion-title">{t(discussion.title)}</h2>
          {discussion.paragraphs.map(paragraph => (
            <p key={paragraph}>{formatTechnicalText(t(paragraph))}</p>
          ))}
        </section>
      )}
      {example ? (
        <section className="project-section load-example space-y-5" aria-labelledby="example-title">
          <h2 id="example-title">{t(example.title)}</h2>
          {detail}
          <p>{formatTechnicalText(t(example.intro))}</p>
          <table>
            <caption>{t(example.caption)}</caption>
            <thead>
              <tr>
                {example.columns.map(label => <th key={label} scope="col">{t(label)}</th>)}
              </tr>
            </thead>
            <tbody>
              {example.rows.map(([label, ...counts]) => (
                <tr key={label}>
                  <th scope="row">{t(label)}</th>
                  {counts.map((count, index) => <td key={example.columns[index + 1]}>{count}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <p>{formatTechnicalText(t(example.explanation))}</p>
          <p>{formatTechnicalText(t(example.takeaway))}</p>
        </section>
      ) : captionIsDetail ? null : detail}
    </article>
  );
}
