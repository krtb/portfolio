import { ProjectList } from "@/components/project-list";

export const metadata = {
  title: "Projects, Kurt Bauer",
  description: "Kurt Bauer’s projects in AI evaluation, customer integrations and data migration, with examples from his work at Pendo.",
};

export default function Projects() {
  return (
    <>
      <h1>Projects</h1>
      <ProjectList />
    </>
  );
}
