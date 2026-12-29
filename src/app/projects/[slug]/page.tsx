import { formatTechnicalText, PendoName } from "@/components/technical-text";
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
  return (
    <article className="mx-auto max-w-[65ch] space-y-6 text-lg">
      <Link href="/projects" className="inline-block text-base">All projects</Link>
      <h1>{formatTechnicalText(project.title)}</h1>
      <div className="note">Professional services at <PendoName /></div>
      <p>{formatTechnicalText(project.description)}</p>
      <p>{formatTechnicalText(project.detail)}</p>
    </article>
  );
}
