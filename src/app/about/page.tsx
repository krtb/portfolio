export const metadata = { title: "About, Kurt Bauer" };

export default function About() {
  return (
    <>
      <h1>About</h1>
      <section className="row">
        <h2>From literature to software</h2>
        <div className="space-y-5">
          <p>I earned a degree in English literature at the University of Florida in 2015 and studied software engineering at Flatiron School in 2018.</p>
          <p>My first engineering job was at EachScape, where I worked with NBC’s product team on the E! News app in React Native. At JW Player I moved into technical support for video streaming and mobile integrations.</p>
        </div>
      </section>
      <section className="row">
        <h2>Working with customers</h2>
        <div className="space-y-5">
          <p>I joined Pendo in 2021 and spent four and a half years in professional services. I built JavaScript integrations, ran data migrations and contributed Node.js and Express routes to a shared internal tool.</p>
          <p>In July 2026 I became a Senior Customer Engineer on Pendo Predict. I compare churn scores with actual renewals and check for problems such as outdated data or a mismatch in how we define churn.</p>
        </div>
      </section>
      <section className="row">
        <h2>Building with Python</h2>
        <div className="space-y-5">
          <p>I’m learning Python through my work with predictive models and independent engineering projects. AI tools help me draft SQL and Python. I review the code, run it and investigate unexpected results.</p>
          <p>My latest project, Agent Outcome Harness, explores how to verify an AI agent’s decisions against independent business records.</p>
        </div>
      </section>
    </>
  );
}
