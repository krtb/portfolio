import Link from "next/link";
import { PendoName } from "@/components/technical-text";

export const metadata = {
  title: "About, Kurt Bauer",
  description: "How Kurt Bauer went from studying literature to building apps at EachScape, supporting live video at JW Player and testing churn predictions at Pendo.",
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
          <p>I studied software engineering at Flatiron School in 2018. The next year, EachScape hired me as a junior Android engineer. There were three of us on the team, including the CEO. I worked with NBC’s product team on the E! News app in React Native.</p>
          <p>In May 2020, early in the COVID-19 pandemic, I joined JW Player, a company of about 200 people. As a technical support engineer, I helped customers troubleshoot video streams and ad delivery, sometimes in the middle of a live soccer match.</p>
          <p>Today, I’m a Senior Customer Engineer on the <a className="pendo-name" href="https://www.pendo.io/product/pendo-predict/">Pendo Predict</a> team.</p>
        </div>
      </section>
      <section className="row">
        <h2>Work at <PendoName /></h2>
        <div className="space-y-5">
          <p>I joined the professional services team in November 2021. Over the next four and a half years, I built JavaScript integrations and ran customer migrations. I also worked on the tool my teammates used for migrations, contributing to the Vue.js interface and adding API routes to the Node.js and Express server.</p>
          <p>One financial services customer had a workflow with more than 140 undocumented steps. To move it over to <PendoName />, I had to piece together what each step did. I got it down to 14.</p>
          <p>My biggest project was developing the customer delivery roadmap for <PendoName /> Data Sync. I’d start with the report a customer wanted and work back to the tables and IDs their engineers needed. One of my first questions was who would load the data into the warehouse. The answer changed how much work the customer had to plan for.</p>
          <p>I started that work on my own. Eventually, I had to figure out what the next consultant would need to run an engagement without me. I pulled together the kickoff materials, technical notes and a handoff guide.</p>
          <p>I moved to Predict in July 2026. When a customer flagged as likely to leave renews anyway, I check how old the data was and what counted as churn in the first place.</p>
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
          <p>A Firefox theme by <a href="https://addons.mozilla.org/en-US/firefox/user/14645366/">tobythetober</a> inspired this site’s teal and purple palette.</p>
          <p>For a look at how I test churn predictions, start with <Link className="pendo-name" href="/projects#work-at-pendo">Work at Pendo</Link>.</p>
        </div>
      </section>
    </>
  );
}
