import { Github, Linkedin, Mail } from "lucide-react";

export default function About() {
  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      <div className="max-w-2xl mx-auto px-6 py-24">
        <h1 className="text-3xl font-bold tracking-tight mb-8">About</h1>

        {/* Bio */}
        <section className="mb-12">
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
            I'm a customer engineer with five years at Pendo. I work on Pendo
            Predict, a machine learning product that scores accounts for churn
            and expansion risk. I write the SQL and Python behind those models
            and check them against actual outcomes. Before that I spent four
            and a half years in professional services, building integrations
            for enterprise customers.
          </p>
        </section>

        {/* Skills */}
        <section className="mb-12">
          <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-500 uppercase tracking-wide mb-4">
            Skills
          </h2>
          <div className="space-y-3 text-zinc-600 dark:text-zinc-400">
            <div>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">Languages: </span>
              JavaScript, TypeScript, Python, SQL, HTML, CSS
            </div>
            <div>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">Frameworks: </span>
              React, Vue, Next.js, Node.js
            </div>
            <div>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">Tools: </span>
              Git, REST APIs, GraphQL, Puppeteer, Webpack, Vite
            </div>
            <div>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">Platforms: </span>
              Salesforce, Pendo, CXone, Vercel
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
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/kurt-bauer"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              <Linkedin size={18} />
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:hikrt@pm.me"
              className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              <Mail size={18} />
              <span>Email</span>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}