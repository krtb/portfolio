import { ProjectList } from "@/components/project-list";

export default function Home() {
  return (
    <>
      <header className="row intro">
        <div>
          <h1>Kurt Bauer</h1>
          <span className="note">Brooklyn, New York</span>
        </div>
        <p>
          I’m a Senior Customer Engineer on the{" "}
          <a className="pendo-name" href="https://www.pendo.io/product/pendo-predict/">
            Pendo Predict
          </a>{" "}
          team. Customer success managers use risk scores to decide who to
          contact before renewal. I work with customers to check the data behind
          those scores and compare predictions with actual renewals. Outside work,
          I test when an AI agent has enough evidence to say a job is done.
        </p>
      </header>
      <ProjectList compact />
    </>
  );
}
