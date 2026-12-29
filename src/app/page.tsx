import { ProjectList } from "@/components/project-list";

export default function Home() {
  return (
    <>
      <header className="row intro">
        <div>
          <h1>Kurt Bauer</h1>
          <span className="note">Brooklyn, New York</span>
        </div>
        <p>I’m a Senior Customer Engineer at Pendo. I compare churn predictions with actual renewals and investigate why they differ. Outside work, I build tools to evaluate whether AI systems accomplish what they claim.</p>
      </header>
      <ProjectList compact />
    </>
  );
}
