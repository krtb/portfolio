import { PendoName } from "@/components/technical-text";

export const metadata = {
  title: "About, Kurt Bauer",
  description: "Kurt Bauer on studying literature and linguistics, moving into software engineering and learning to test AI agents.",
};

export default function About() {
  return (
    <>
      <h1>About</h1>
      <section className="row">
        <h2>From literature to software</h2>
        <div className="space-y-5">
          <p>I graduated from the University of Florida in 2015 with a degree in English literature and a minor in linguistics. I’d been considering a career in journalism.</p>
          <p>Two years earlier, Jeff Bezos had bought <em>The Washington Post</em>. I remember being struck by the idea that an institution I’d assumed would outlive me could change hands like that. Newspapers were cutting jobs, and I was beginning to wonder what kind of living I could make writing for one.</p>
          <p>There was plenty of talk about another tech bubble, too. What appealed to me about software engineering was the chance to earn a good living while developing a skill I could take almost anywhere. I wanted the financial freedom to make my next move while it was still my choice.</p>
          <p>Programming offered another kind of freedom. With a computer, an idea and enough patience, I could get surprisingly far on my own.</p>
          <p>In 2018, I went to Flatiron School to study software engineering. My first engineering job was at EachScape, where I worked with NBC’s product team on the E! News app in React Native. At JW Player, I helped customers troubleshoot video streaming and ad delivery, sometimes in the middle of a live soccer match.</p>
        </div>
      </section>
      <section className="row">
        <h2>Working with customers</h2>
        <div className="space-y-5">
          <p>I joined <PendoName /> in 2021 and spent four and a half years in professional services. I built JavaScript integrations, ran migrations and added routes to a shared internal tool built with Node.js and Express.</p>
          <p>One financial services customer had a workflow with more than 140 undocumented steps. To move it over to <PendoName />, I had to piece together what each step did. I got it down to 14.</p>
          <p>My biggest project was developing the customer delivery roadmap for <PendoName /> Data Sync. I started it on my own. Eventually, I had to figure out what the next consultant would need to run an engagement without me. I pulled together the kickoff materials, technical notes and a handoff guide.</p>
          <p>In July 2026, I joined <PendoName /> Predict as a Senior Customer Engineer. A customer can be at risk of leaving and still renew. When I look into a surprising score, I want to know how old the data was and what counted as churn in the first place.</p>
        </div>
      </section>
      <section className="row">
        <h2>Learning to build with AI</h2>
        <div className="space-y-5">
          <p>Watching AI change how software gets built reminds me of how I felt when I was considering journalism. I’ve always tried to make the leap while I still have a say in where I land.</p>
          <p>I’m learning Python at work and through projects of my own. For Agent Outcome Harness, I designed the architecture and decided what would count as a successful replacement shipment. AI coding assistants wrote much of the Python that turned those ideas into repeatable experiments.</p>
          <p>In one of those tests, the right call is to hold off on telling a customer something true. I can see in the database that the simulated carrier accepted exactly one replacement shipment. The final check times out, though, so the agent can’t verify what I can see.</p>
        </div>
      </section>
    </>
  );
}
