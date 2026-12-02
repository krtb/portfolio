import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      <div className="max-w-2xl mx-auto px-6 py-24">
        {/* Header */}
        <header className="mb-16">
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            Kurt Bauer
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-4">
            Senior Customer Engineer (Forward Deployed), Applied Machine Learning and AI
          </p>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Forward deployed engineer for applied machine learning. I take churn
            and expansion models from training data SQL to the executive
            readout. Based in Brooklyn, New York.
          </p>
        </header>

        {/* Links */}
        <section className="mb-16">
          <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-500 uppercase tracking-wide mb-4">
            Connect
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

        {/* Projects Preview */}
        <section className="mb-16">
          <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-500 uppercase tracking-wide mb-4">
            Projects
          </h2>
          <div className="space-y-6">
            <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <h3 className="font-medium mb-1">Visitor ID Remap</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Ran a remap of about one million visitor IDs for a large online university. I validated the customer's mapping files, resolved 44 cases where several old IDs merged into one, and submitted the result for processing.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-sm text-zinc-500 dark:text-zinc-600">
          © {new Date().getFullYear()} Kurt Bauer
        </footer>
      </div>
    </main>
  );
}