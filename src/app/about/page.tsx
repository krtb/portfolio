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
        <h2>From Literature to Software</h2>
        <div className="space-y-5">
          <p>I graduated from the University of Florida in 2015 with a degree in English literature and a minor in linguistics. I’d been considering a career in journalism.</p>
          <p>Two years earlier, Jeff Bezos had bought <em>The Washington Post</em>. I remember being struck by the idea that an institution I’d assumed would outlive me could change hands like that. Newspapers were cutting jobs, and I was beginning to wonder what kind of living I could make writing for one.</p>
          <p>There was plenty of talk about another tech bubble, too. What appealed to me about software engineering was the chance to earn a good living while developing a skill I could take almost anywhere. I wanted the financial freedom to make my next move while it was still my choice.</p>
          <p>Programming offered another kind of freedom. With a computer, an idea and enough patience, I could get surprisingly far on my own.</p>
          <p>In 2018, I went to Flatiron School to study software engineering. My first engineering job was at EachScape, where I worked with NBC’s product team on the E! News app in React Native. At JW Player, I helped customers troubleshoot video streaming and ad delivery, sometimes in the middle of a live soccer match.</p>
        </div>
      </section>
      <section className="row">
        <h2>Working with Customers</h2>
        <div className="space-y-5">
          <p>I joined <PendoName /> in 2021 and spent four and a half years in professional services. I built JavaScript integrations and ran customer migrations. I also worked on the tool my teammates used for migrations, contributing to the Vue.js interface and adding API routes to the Node.js and Express server.</p>
          <p>One financial services customer had a workflow with more than 140 undocumented steps. To move it over to <PendoName />, I had to piece together what each step did. I got it down to 14.</p>
          <p>My biggest project was developing the customer delivery roadmap for <PendoName /> Data Sync. I’d start with the report a customer wanted and work back to the tables and IDs their engineers needed. One of my first questions was who would load the data into the warehouse. The answer changed how much work the customer had to plan for.</p>
          <p>I started that work on my own. Eventually, I had to figure out what the next consultant would need to run an engagement without me. I pulled together the kickoff materials, technical notes and a handoff guide.</p>
          <p>In July 2026, I joined <PendoName /> Predict as a Senior Customer Engineer. When a customer flagged as likely to leave renews anyway, I check how old the data was and what counted as churn in the first place.</p>
          <p>Two colleagues had written Python tools to generate queries. I built a repository around them so customer engineers could describe a model in YAML and compare generated output with a saved example. I also wrote the four-stage process for delivering a model.</p>
        </div>
      </section>
      <section className="row">
        <h2>Learning to Build with AI</h2>
        <div className="space-y-5">
          <p>Watching AI change how software gets built reminds me of how I felt when I was considering journalism. I’ve always tried to make the leap while I still have a say in where I land.</p>
          <p>I’m learning Python through work and personal projects. For Agent Outcome Harness, I designed the architecture and decided what would count as a successful replacement shipment. I use coding assistants including Claude Code, and AI wrote much of the Python that turns those decisions into repeatable tests.</p>
          <p>In one of those tests, the right call is to hold off on telling a customer something true. I can see in the database that the simulated carrier accepted exactly one replacement shipment. The final check times out, though, so the agent can’t verify what I can see.</p>
        </div>
      </section>
      <section className="row">
        <h2>About This Site</h2>
        <div className="space-y-5">
          <p>I built this site with React, Next.js and TypeScript. Keyboard users can see which project link has focus. On a phone, the résumé shows short contact labels. On paper, it prints the full URLs so readers can still find me.</p>
        </div>
      </section>
    </>
  );
}
