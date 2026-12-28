import { ProjectList } from "@/components/project-list";

export default function Home() {
  return (
    <>
      <header className="row intro">
        <div>
          <h1>Kurt Bauer</h1>
          <span className="note">Brooklyn, New York</span>
        </div>
        <p>I’m a Senior Customer Engineer at Pendo. I compare churn predictions with actual renewals and investigate why they differ. AI tools draft much of the SQL and Python behind the models. I direct the work, review the code and run it.</p>
      </header>
      <ProjectList compact />
    </>
  );
}
