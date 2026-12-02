import { Github, Linkedin, Mail } from "lucide-react";

export default function About() {
  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      <div className="max-w-2xl mx-auto px-6 py-24">
        <h1 className="text-3xl font-bold tracking-tight mb-8">About</h1>

        {/* Bio */}
        <section className="mb-12">
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
            I'm a senior customer engineer, forward deployed, with five years at Pendo. I work on Pendo
            Predict, a machine learning product that scores accounts for churn
            and expansion risk. I build and maintain the SQL and Python behind
            those models with Claude Code, and check them against actual
            outcomes. Before that I spent four
            and a half years in professional services, building integrations
            for enterprise customers.
          </p>
        </section>

        {/* Skills */}
        <section className="mb-12">
          <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-500 uppercase tracking-wide mb-4">
            Skills
          </h2>
          <div className="space-y-6 text-zinc-600 dark:text-zinc-400">
            <div>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">Languages: </span>
              Python, SQL, JavaScript, TypeScript, HTML, CSS
              <p className="text-sm leading-relaxed mt-2">
                I maintain a Python and SQL repository for churn model builds and direct Claude Code to extend it. Before that I built customer integrations in JavaScript, HTML and CSS. This site is written in TypeScript.
              </p>
            </div>
            <div>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">Data and models: </span>
              Snowflake, model evaluation
              <p className="text-sm leading-relaxed mt-2">
                I review and run SQL against customers' Snowflake data to build model training tables. I check those models against actual renewal outcomes with label audits and leakage tests.
              </p>
            </div>
            <div>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">Integrations: </span>
              Salesforce, NICE CXone, Node.js, REST APIs
              <p className="text-sm leading-relaxed mt-2">
                I built browser integrations in JavaScript for enterprise customers, including Salesforce Embedded Chat, Salesforce Knowledge and NICE CXone. I also contributed Node.js and Express server routes to a shared internal tool in 2022 and 2023.
              </p>
            </div>
            <div>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">Frameworks: </span>
              React Native, React, Next.js, Tailwind CSS
              <p className="text-sm leading-relaxed mt-2">
                I built mobile apps in React Native at EachScape. I built this site with React, Next.js and Tailwind CSS.
              </p>
            </div>
            <div>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">Tools: </span>
              Claude Code, Git, Vercel
              <p className="text-sm leading-relaxed mt-2">
                I use Claude Code every day with custom agent instructions, reusable skills and commit hooks. A separate reviewer agent must pass every change. This site deploys on Vercel from GitHub.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section>
          <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-500 uppercase tracking-wide mb-4">
            Contact
          </h2>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://github.com/krtb"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              <Github size={18} />
              <span>krtb</span>
            </a>
            <a
              href="https://linkedin.com/in/kurt-bauer"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              <Linkedin size={18} />
              <span>kurt-bauer</span>
            </a>
            <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
              <Mail size={18} />
              <span>elkrtb@pm.me</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}