import { ProjectList } from "@/components/project-list";

export default function Home() {
  return (
    <>
      <header className="row intro">
        <div>
          <h1>Kurt Bauer</h1>
          <span className="note">Brooklyn, New York</span>
        </div>
        <p>I’m a Senior Customer Engineer at <span className="employer-name"><a className="pendo-name" href="https://www.pendo.io/product/pendo-predict/" aria-label="Pendo Predict">Pendo</a>.</span> I compare churn predictions with actual renewals. When a customer looks likely to leave and renews anyway, I want to know why. Outside work, I test what happens when an AI agent says a job is done and the records tell a different story.</p>
      </header>
      <ProjectList compact />
    </>
  );
}
