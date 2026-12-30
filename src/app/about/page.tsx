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
          <p>I studied software engineering at Flatiron School in 2018. The next year, EachScape hired me as a junior Android engineer. Our three-person team, including the CEO, worked out of a shared workspace in Union Square. I helped NBC’s product team build the E! News app in React Native.</p>
          <p>In May 2020, early in the COVID-19 pandemic, I joined JW Player, a company of about 200 people. As a technical support engineer, I helped customers troubleshoot video streams and ad delivery, sometimes in the middle of a live soccer match.</p>
          <p>In November 2021, I joined <a className="pendo-name" href="https://www.pendo.io/about/">Pendo</a>, which now has 850+ employees. Over the past five years, I’ve gone from writing JavaScript integrations for individual customers to building tools my fellow engineers use to test the SQL behind churn predictions.</p>
        </div>
      </section>
      <section className="row">
        <h2 id="pendo">Work at <PendoName /></h2>
        <div className="space-y-5">
          <p>I started in Professional Services. When I led a financial services customer’s migration to <PendoName />, I had to piece together a workflow with more than 140 undocumented steps. I rebuilt the workflow in 14 steps.</p>
          <p>I also worked on the migration tool my teammates used to move guides and feature tags between subscriptions. I contributed to the Vue.js interface and added API routes to the Node.js and Express server.</p>
          <p>As a Senior Professional Services Engineer, I developed the customer delivery roadmap for <PendoName /> Data Sync. I’d start with the report a customer wanted and work back to the tables and IDs their engineers needed. One of my first questions was who would load the data into the warehouse. The answer changed how much work the customer had to plan for.</p>
          <p>I started that work on my own. Eventually, I had to figure out what the next consultant would need to run an engagement without me. I pulled together the kickoff materials, technical notes and a handoff guide.</p>
          <p>In July 2026, I joined the <a className="pendo-name" href="https://www.pendo.io/product/pendo-predict/">Pendo Predict</a> team as a Senior Customer Engineer. When a customer flagged as likely to leave renews anyway, I check how old the data was and what counted as churn in the first place.</p>
          <p>Two colleagues wrote the Python tools that generate SQL for our models. I built a repository around those tools so we could define models in YAML and test the generated SQL against saved examples. For example, adding one equals sign can change whether a query includes day 30. My tests flag that change so an engineer can check whether it was intentional. I also wrote the team’s four-stage process for delivering a model.</p>
        </div>
      </section>
      <section className="row">
        <h2 id="learning">Learning to Build with AI</h2>
        <div className="space-y-5">
          <p>Watching AI change how software gets built reminds me of how I felt when I was considering journalism. I’ve always tried to make the leap while I still have a say in where I land.</p>
          <p>I’m learning Python through work and personal projects. For Agent Outcome Harness, I designed the architecture and decided what would count as a successful replacement shipment. I use coding assistants including Claude Code, and AI wrote much of the Python that turns those decisions into repeatable tests.</p>
          <p>In one of those tests, the right call is to hold off on telling a customer something true. I can see in the database that the simulated carrier accepted exactly one replacement shipment. The final check times out, though, so the agent can’t verify what I can see.</p>
        </div>
      </section>
      <section className="row">
        <h2 id="site">About This Site</h2>
        <div className="space-y-5">
          <p>A Firefox theme by <a href="https://addons.mozilla.org/en-US/firefox/user/14645366/">tobythetober</a> gave me the starting colors for Opal, the theme that greets you on your first visit. I softened the page to blue-gray and let the light in the navigation bar warm from blue to plum.</p>
          <p>I’ve relied on <a href="https://developer.mozilla.org/en-US/">MDN Web Docs</a> as an open-source guide to web development throughout my career. I borrowed the rounded corners of its news cards and drew a thin mint line around each project to keep the story and diagram together on a phone.</p>
          <p>In <Link href="/blog/four-pixels-of-depth">Four Pixels of Depth</Link>, you can take the shadows off a diagram one layer at a time and see how I made the light appear to bend.</p>
          <p>I built this site with React, Next.js and TypeScript. Keyboard users can see which project link has focus. On a phone, the résumé shows short contact labels. On paper, it prints the full URLs so readers can still find me.</p>
          <p>For a look at how I test churn predictions, start with <Link className="pendo-name" href="/projects#work-at-pendo">Work at Pendo</Link>.</p>
        </div>
      </section>
    </>
  );
}
