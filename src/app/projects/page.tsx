import { ProjectList } from "@/components/project-list";

export const metadata = {
  title: "Projects, Kurt Bauer",
  description: "Kurt Bauer’s work on predictive models, AI agent evaluation, customer integrations and data migration at Pendo and in personal projects.",
};

export default function Projects() {
  return (
    <>
      <h1>Projects</h1>
      <ProjectList />
    </>
  );
}
