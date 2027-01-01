import { type PageProps, localeOf, localPath, alternates } from "@/i18n/locale";
import { translator } from "@/i18n/translate";
import { narrative } from "@/i18n/narrative";
import Link from "next/link";
import { PendoName } from "@/components/technical-text";

export async function generateMetadata({ params }: PageProps) {
  const locale = localeOf(await params);
  const t = translator(locale);
  return { title: t("About") + ", Kurt Bauer", description: t("How Kurt Bauer went from studying literature to building apps at EachScape, supporting live video at JW Player and testing churn predictions at Pendo."),
    alternates: alternates(locale, "/about") };
}

export default async function About({ params }: PageProps) {
  const locale = localeOf(await params);
  const t = translator(locale);
  const say = narrative(locale);
  return (
    <>
      <h1>{t("About")}</h1>
      <section className="row">
        <h2>{say("From Literature to Software")}</h2>
        <div className="space-y-5">
          <p>{say("I graduated from the University of Florida in 2015 with a degree in English literature and a minor in linguistics. I’d been considering a career in journalism.")}</p>
          <p>{say("Two years earlier, Jeff Bezos had bought {0}. I remember being struck by the idea that an institution I’d assumed would outlive me could change hands like that. Newspapers were cutting jobs, and I was beginning to wonder what kind of living I could make writing for one.", <em>The Washington Post</em>)}</p>
          <p>{say("There was plenty of talk about another tech bubble, too. What appealed to me about software engineering was the chance to earn a good living while developing a skill I could take almost anywhere. I wanted the financial freedom to make my next move while it was still my choice.")}</p>
          <p>{say("Programming offered another kind of freedom. With a computer, an idea and enough patience, I could get surprisingly far on my own.")}</p>
          <p>{say("I studied software engineering at Flatiron School in 2018. The next year, EachScape hired me as a junior Android engineer. Our three-person team, including the CEO, worked out of a shared workspace in Union Square. I helped NBC’s product team build the E! News app in React Native.")}</p>
          <p>{say("In May 2020, early in the COVID-19 pandemic, I joined JW Player, a company of about 200 people. As a technical support engineer, I helped customers troubleshoot video streams and ad delivery, sometimes in the middle of a live soccer match.")}</p>
          <p>{say("In November 2021, I joined {0}, which now has 850+ employees. Over the past five years, I’ve gone from writing JavaScript integrations for individual customers to building tools my fellow engineers use to test the SQL behind churn predictions.", <a className="pendo-name" href="https://www.pendo.io/about/">Pendo</a>)}</p>
        </div>
      </section>
      <section className="row">
        <h2 id="pendo">{say("Work at {0}", <PendoName />)}</h2>
        <div className="space-y-5">
          <p>{say("I joined {0} in Professional Services. Before I scoped a chat or knowledge base integration, I wanted to see what happened on the customer’s screen. How did someone open the chat? Where did the article come from? If access rules changed later, whose code would we have to change?", <PendoName />)}</p>
          <p>{say("For one migration, I ran a script on the customer’s export to count the steps in each guide. The results didn’t match the customer’s list. When I asked how they’d put it together, we found the two sources grouped the same content differently. I used the step counts to estimate the import and flagged what we’d have to rebuild by hand.")}</p>
          <p>{say("I also worked on the tool our team used to move guides and feature tags between Pendo subscriptions. I contributed to the Vue.js interface and added API routes to the Node.js and Express server.")}</p>
          <p>{say("As a Senior Professional Services Engineer, I led {0} Data Sync projects. I’d ask customers to show me the report they wanted, then work back to the tables and IDs their data engineers needed. One of my first questions was who would load the data into the warehouse.", <PendoName />)}</p>
          <p>{say("When another consultant joined me on Data Sync, I pulled together our kickoff materials, technical notes and a handoff guide so they could run an engagement on their own.")}</p>
          <p>{say("In July 2026, I joined the {0} team as a Senior Customer Engineer. When a customer flagged as likely to leave renews anyway, I check how old the data was and what counted as churn in the first place.", <a className="pendo-name" href="https://www.pendo.io/product/pendo-predict/">Pendo Predict</a>)}</p>
          <p>{say("Two colleagues wrote the Python tools that generate SQL for our models. I built a repository around those tools so we could define models in YAML and test the generated SQL against saved examples. For example, adding one equals sign can change whether a query includes day 30. My tests flag that change so an engineer can check whether it was intentional. I also documented the four stages our team follows to deliver a model.")}</p>
        </div>
      </section>
      <section className="row">
        <h2 id="learning">{say("Learning to Build with AI")}</h2>
        <div className="space-y-5">
          <p>{say("Watching AI change how software gets built reminds me of how I felt when I was considering journalism. I’ve always tried to make the leap while I still have a say in where I land.")}</p>
          <p>{say("I’m learning Python through work and personal projects. For Agent Outcome Harness, I designed the architecture and decided what would count as a successful replacement shipment. I use coding assistants including Claude Code, and AI wrote much of the Python that turns those decisions into repeatable tests.")}</p>
          <p>{say("In one of those tests, the right call is to hold off on telling a customer something true. I can see in the database that the simulated carrier accepted exactly one replacement shipment. The final check times out, though, so the agent can’t verify what I can see.")}</p>
        </div>
      </section>
      <section className="row">
        <h2 id="site">{say("About This Site")}</h2>
        <div className="space-y-5">
          <p>{say("A Firefox theme by {0} gave me the starting colors for Opal, the theme that greets you on your first visit. I softened the page to blue-gray and let the light in the navigation bar warm from blue to plum.", <a href="https://addons.mozilla.org/en-US/firefox/user/14645366/">tobythetober</a>)}</p>
          <p>{say("I’ve relied on {0} as an open-source guide to web development throughout my career. I borrowed the rounded corners of its news cards and drew a thin mint line around each project to keep the story and diagram together on a phone.", <a href="https://developer.mozilla.org/en-US/">MDN Web Docs</a>)}</p>
          <p>{say("In {0}, you can take the shadows off a diagram one layer at a time and see how I made the light appear to bend.", <Link href={localPath(locale, "/blog/four-pixels-of-depth")}>{t("Four Pixels of Depth")}</Link>)}</p>
          <p>{say("I built this site with React, Next.js and TypeScript. Keyboard users can see which project link has focus. On a phone, the resume shows short contact labels. On paper, it prints the full URLs so readers can still find me.")}</p>
          <p>{say("For a look at how I test churn predictions, start with {0}.", <Link className="pendo-name" href={localPath(locale, "/projects#work-at-pendo")}>{t("Work at Pendo")}</Link>)}</p>
        </div>
      </section>
    </>
  );
}
