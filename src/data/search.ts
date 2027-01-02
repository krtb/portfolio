import { type Locale } from "@/i18n/locale";
import { translator } from "@/i18n/translate";
import { personalProjects, projects } from "./projects";
import { posts } from "./posts";
import { resume } from "./resume";

type Entry = {
  title: string;
  kind: string;
  href: string;
  terms: string;
  lines: string[];
};

// These are lookup terms, never title or job claims. Results show the work itself.
const topics: Record<string, string> = {
  "agent-outcome-harness": "AI evaluation evaluación de IA KI Tests agent evals LLM reliability LLM evaluation AI agents agent safety applied AI testing retry timeout duplicate detection verification tool calling scenario replay agentic AI",
  "report-integrity-toolkit": "SQL SQLite Python Cohort Diff user IDs data reconciliation score delivery conciliación Datenabgleich",
  "predict-model-delivery": "predictive analytics ML machine learning evaluation data science predictive modeling retention churn risk labels customer success SQL testing model validation forward deployed engineer FDE applied AI",
  "data-sync": "presales solutions engineering customer facing consulting implementation ETL ELT data engineering integration data pipeline batch warehouse Avro Snowflake bilingual español spanisch forward deployed engineer FDE",
  "migration-tools": "full stack web development frontend backend JavaScript Vue.js Node.js REST APIs Express endpoints internal tools developer tooling",
  "salesforce-knowledge": "SFDC KB knowledge base CRM customer integration resource center search contextual help troubleshooting production debugging",
  "salesforce-embedded-chat": "SFDC embedded service CXone CRM JavaScript DOM integration session recovery support chat live chat",
  "visitor-id-remapping": "identity migration deduplication data migration ID mapping many to one",
  "android-compliance": "mobile SBOM OSS open source software bill of materials dependency review",
};

const entries: Entry[] = [
  {
    title: "Calling Card", kind: "Contact", href: "/card",
    terms: "multipass multi pass offline vcard vcf QR code scan business card save contact networking events share email contacto tarjeta de visita tarjeta de presentación visitenkarte kontakt",
    lines: ["Open MULTIPASS to save Kurt Bauer’s contact details or share his QR code."],
  },
  {
    title: "Kurt Bauer", kind: "Profile", href: "/#spoken",
    terms: "spoken languages idiomas sprachen alemán german deutsch",
    lines: ["I speak English, Spanish and German."],
  },
  ...projects.map(p => ({
    title: p.title.replace(/^Pendo /, ""),
    kind: "Case study",
    href: "/projects/" + p.slug,
    terms: [topics[p.slug], p.team, "Pendo"].join(" "),
    lines: [
      p.description, p.detail, ...(p.discussion ? [p.discussion.title, ...p.discussion.paragraphs] : []),
      ...(p.example ? [p.example.title, p.example.intro, p.example.explanation, p.example.takeaway] : []),
    ],
  })),
  ...personalProjects.map(p => ({
    title: p.title, kind: "Personal project", href: "/projects#" + p.slug,
    terms: [topics[p.slug], p.status].join(" "),
    lines: [resume.projects.find(item => item.url === p.url)?.description ?? p.description, p.description, p.status],
  })),
  {
    title: "Resume", kind: "Profile", href: "/resume",
    terms: "contact CV currículum curriculum vitae hoja de vida PDF download hiring recruiter email LinkedIn GitHub New York NYC enterprise",
    lines: [resume.headline + " · " + resume.location, resume.summary, resume.name + " · " + resume.email],
  },
  {
    title: "Technical Skills", kind: "Resume", href: "/resume#technical-skills",
    terms: "conocimientos técnicos technische kenntnisse stack technologies tools frameworks programming languages competencies",
    lines: resume.skills.map(s => s.label + " · " + s.items),
  },
  {
    title: "Experience", kind: "Resume", href: "/resume#experience",
    terms: "job history work history employment background positions career",
    lines: [resume.jobs.map(job => job.company).join(" · ")],
  },
  ...resume.jobs.flatMap(job => job.roles.map(role => ({
    title: role.title, kind: "Resume · " + job.company,
    href: "/resume#" + roleId(job.company, role.title),
    terms: job.company + " career employment experience " + role.dates +
      (role.title === resume.headline ? " enterprise customer facing client facing solutions engineering pre sales machine learning" : ""),
    lines: [...role.bullets],
  }))),
  {
    title: "Education", kind: "Resume", href: "/resume#education",
    terms: "college degree bootcamp", lines: resume.education.map(s => s.school + " · " + s.detail),
  },
  {
    title: "Selected Projects", kind: "Resume", href: "/resume#selected-projects",
    terms: "personal projects accessibility responsive frontend",
    lines: resume.projects.map(p => p.title + " · " + p.description),
  },
  {
    title: "Projects", kind: "Portfolio", href: "/projects",
    terms: "work examples case studies portfolio", lines: ["Personal projects and case studies from my work at Pendo."],
  },
  {
    title: "From Literature to Software", kind: "About", href: "/about",
    terms: "Kurt Bauer background biography career history deutsch alemán german journalism covid NBC EachScape JW Player",
    lines: ["How I went from studying English literature to building apps and supporting live video."],
  },
  {
    title: "Work at Pendo", kind: "About", href: "/about#pendo",
    terms: "customer engineering professional services consulting technical documentation onboarding",
    lines: ["How I moved from customer migrations and Data Sync to testing churn predictions."],
  },
  {
    title: "Blog", kind: "Portfolio", href: "/blog",
    terms: "articles writing posts", lines: ["Notes on designing, building and testing software."],
  },
  ...posts.map(post => ({
    title: post.title, kind: "Blog · Post " + post.number, href: post.href,
    terms: post.terms, lines: [post.description],
  })),
  {
    title: "Learning to Build with AI", kind: "About", href: "/about#learning",
    terms: "LLM agent evaluation coding assistants Claude Code Python",
    lines: ["Why a timeout can keep an agent from confirming a shipment that really happened."],
  },
  {
    title: "About This Site", kind: "About", href: "/about#site",
    terms: "frontend keyboard navigation portfolio accessibility a11y Firefox theme Opal design web development",
    lines: ["I built this site with React, Next.js and TypeScript.", "Keyboard focus, mobile contact links and the print layout."],
  },
];

export function roleId(company: string, title: string) {
  return (company + " " + title).toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

// Preserve short technical words such as AI, ID and JS. Match longer prefixes as you type.
function normalize(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/\b(front|back)[ -]end\b/g, "$1end")
    .replace(/\bfullstack\b/g, "full stack")
    .replace(/\bpre[ -]sales\b/g, "presales")
    .replace(/\breact\.?js\b/g, "react")
    .replace(/\b(node|vue|next)\.?js\b/g, "$1 js")
    .replace(/\bjavascript\b/g, "javascript js")
    .replace(/\btypescript\b/g, "typescript ts")
    .replace(/\bfull[ -]stack\b/g, "full stack")
    .replace(/\bsfdc\b/g, "salesforce")
    .replace(/\b(apis|engineers|models|tests|cases|integrations|projects|agents|pipelines|roles|evals|llms)\b/g, word => word.slice(0, -1))
    .replace(/\bengineering\b/g, "engineer")
    .replace(/\b(sr|sr\.)\b/g, "senior")
    .replace(/\b(ps|pse)\b/g, "professional services")
    .replace(/\b(predictive|predictions?)\b/g, "predict")
    .replace(/\beval(uations?)?\b/g, "evaluation")
    .replace(/[^a-z0-9]+/g, " ").trim();
}

function localize(entry: Entry, locale: Locale): Entry {
  const t = translator(locale);
  const line = (text: string) => text.split(" · ").map(t).join(" · ");
  return {
    ...entry, title: t(entry.title),
    kind: line(entry.kind).replace("Blog · Post ", "Blog · " + t("Post") + " "),
    lines: entry.lines.map(line),
    terms: [entry.terms, entry.title, ...entry.lines].join(" "),
  };
}

function index(locale: Locale) {
  return entries.map(original => localize(original, locale)).map(entry => ({
  entry, title: normalize(entry.title), tags: normalize(entry.terms + " " + entry.kind),
  lines: entry.lines.map(normalize),
  }));
}

const indexes = new Map<Locale, ReturnType<typeof index>>();

const shortcuts = ["/resume#experience", "/resume#technical-skills", "/projects", "/resume"];

function excerpt(text: string, words: string[]) {
  if (text.length <= 145) return text;
  const parts = text.split(/\s+/);
  const at = parts.findIndex(token => normalize(token).split(" ").some(word => words.includes(word)));
  let start = Math.max(0, at - 6);
  if (parts.slice(start).join(" ").length < 105) start = Math.max(0, parts.length - 17);
  let end = start + 1;
  while (end < parts.length && parts.slice(start, end + 1).join(" ").length <= 141) end++;
  return (start ? "… " : "") + parts.slice(start, end).join(" ") + (end < parts.length ? "…" : "");
}

export function searchPortfolio(input: string, locale: Locale = "default") {
  const t = translator(locale);
  const records = indexes.get(locale) ?? index(locale);
  indexes.set(locale, records);
  const query = normalize(input);
  if (!query) return input.trim() ? [] : shortcuts.map(href => {
    const { entry } = records.find(e => e.entry.href === href)!;
    return { title: entry.title, kind: entry.kind, href, snippet: "" };
  });
  const words = Array.from(new Set(query.split(" "))).filter(word => !["and", "with", "in", "at", "for", "the", "de", "del", "la", "el", "en", "der", "die", "das", "und", "fur", "von"].includes(word));
  if (!words.length) return [];
  const matches = (text: string, word: string) => text.split(" ").some(part =>
    part === word || (word.length >= 3 && !["sql", "rest", "aws", "api", "git"].includes(word) && part.startsWith(word)));
  return records.flatMap(({entry, title, tags, lines}) => {
    let score = query === title ? 80 : title.startsWith(query) ? 22 : 0;
    if ((" " + tags + " ").includes(" " + query + " ")) score += words.length > 1 ? 16 : 4;
    if (entry.href === "/card" && ["contact","contact card","qr","multipass","multi pass"].includes(query)) score += 50;
    if (entry.href === "/resume" && ["pdf","linkedin","email","github","kurt bauer"].includes(query)) score += 28;
    for (const word of words) {
      if (matches(title, word)) score += 15;
      else if (lines.some(line => matches(line, word))) score += 6;
      else if (matches(tags, word)) score += 4;
      else return [];
    }
    if (entry.kind === t("Case study") || entry.kind === t("Personal project")) score += 6;
    const weights = lines.map(line => words.filter(word => matches(line, word)).length + (line.includes(query) ? 1 : 0));
    const best = Math.max(...weights);
    score += best;
    const text = entry.lines[weights.indexOf(best)];
    if (entry.href === "/projects#agent-outcome-harness" && (words.includes("evaluation") || ["ai", "ia", "ki"].includes(query))) score += 18;
    if (title.endsWith(" " + query)) score += 12;
    return [{score, title: entry.title, kind: entry.kind, href: entry.href, snippet: excerpt(text, words)}];
  }).sort((a,b) => b.score - a.score);
}
