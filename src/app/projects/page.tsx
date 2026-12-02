type Project = {
  title: string;
  description: string;
  tags?: string[];
};

export default function Projects() {
  const projects: Project[] = [
    {
      title: "Visitor ID Remap",
      description:
        "Ran a remap of about one million visitor IDs for a large online university. I validated the customer's mapping files, resolved 44 cases where several old IDs merged into one, and submitted the result for processing.",
    },
  ];

  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      <div className="max-w-2xl mx-auto px-6 py-24">
        <h1 className="text-3xl font-bold tracking-tight mb-4">Projects</h1>
        <p className="text-zinc-600 dark:text-zinc-400 mb-12">
          A selection of integration and tooling work from my time in
          professional services.
        </p>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
            >
              <h2 className="text-xl font-medium mb-2">{project.title}</h2>
              <p
                className={`text-zinc-600 dark:text-zinc-400${
                  project.tags?.length ? " mb-4" : ""
                }`}
              >
                {project.description}
              </p>
              {project.tags && project.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}