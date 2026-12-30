export const personalProjects = [
  {
    title: "Agent Outcome Harness",
    status: "Python · SQLite",
    featured: true,
    description: "A customer asks for one replacement. What if the carrier accepts a second shipment just before the agent replies? I designed a harness to replay nine simulated scenarios using recorded actions from one local Qwen run. In one case, the last check before the reply caught a duplicate that arrived after the first check.",
    url: "https://github.com/krtb/agent-outcome-harness",
  },
  {
    title: "Second Reader",
    status: "Early development",
    featured: false,
    description: "My first script calls the Claude API and reports token usage and estimated cost. Next I’ll test whether a checklist helps an AI reviewer catch more defects and how often it raises false alarms.",
    url: "https://github.com/krtb/second-reader",
  },
];

export type Project = {
  slug: string;
  team: "Customer Engineering" | "Professional Services" | "Customer Engineering and Professional Services";
  title: string;
  description: string;
  detail: string;
  discussion?: {
    title: string;
    paragraphs: string[];
  };
  example?: {
    title: string;
    intro: string;
    caption: string;
    columns: [string, string, string, string];
    rows: [string, number, number, number][];
    explanation: string;
    takeaway: string;
  };
};

export const projects: Project[] = [
  {
    team: "Customer Engineering",
    slug: "predict-model-delivery",
    title: "Predict Model Delivery",
    description: "I built a repository that brings model specifications, SQL generation and tests together for customer engineers working on Predict.",
    detail: "Two colleagues wrote the Python query generators. I added YAML model specifications, a SQL catalog generator and golden-file tests. When a change affects the generated output, the tests show how it differs from a saved example. To check whether a churn prediction makes sense, I also look at how the customer defined churn and what happened at renewal.",
  },
  {
    team: "Customer Engineering and Professional Services",
    slug: "data-sync",
    title: "Pendo Data Sync",
    description: "I developed the customer delivery roadmap for Pendo Data Sync. I also advised a bank’s engineers in Spanish on how to show contact center agents where callers got stuck in the app.",
    discussion: {
      title: "What Happened Before the Call?",
      paragraphs: [
        "If a customer calls the bank minutes after getting stuck, last night’s export misses the very steps the agent needs to see. The bank wanted to spare callers the trouble of retracing those steps.",
        "I joined the presales call as the Data Sync specialist. I asked the bank’s AI and infrastructure engineers how they planned to use the data. Their modeling plans were still open, so we started with the agent’s immediate question.",
        "We explored using Pendo MCP to look up recent app activity during a call. For historical analysis, I explained how the team could join daily Data Sync exports with the bank’s own records in AWS.",
        "I asked our engineering manager to clarify what happens when an admin edits a tag. Renaming a feature updates its label. Changing the matching rule can change which past clicks count.",
        "A direct warehouse sync handles those corrections. With Amazon S3, the bank’s pipeline would need to load them. I recommended that admins notify the data team before changing rules and offered starter SQL queries for loading the exports.",
      ],
    },
    detail: "In my delivery work, a data engineer wanted to keep warehouse costs down by loading only what had changed. Which timestamp could they use? A click from Tuesday can arrive on Thursday and still carry Tuesday’s timestamp. A loader looking for clicks after Wednesday would miss it. Raw events have no last-updated field, so I recommended replacing recent data by day. Each export’s bill of materials identifies the days and items it covers.",
    example: {
      title: "One Day, Three Exports",
      intro: "Suppose Tuesday’s first export contains 100 events. Three more arrive late. The final export includes all 103. If the warehouse appends that batch, Tuesday’s report shows 203 events. Replacing that app’s raw events for Tuesday gives the correct count of 103.",
      caption: "Illustrative counts for Tuesday after each load",
      columns: ["Measure", "First", "Final", "Retagged"],
      rows: [
        ["Raw events", 100, 103, 103],
        ["Print matches", 12, 12, 0],
        ["Save matches", 7, 7, 7],
      ],
      explanation: "Now an analyst narrows the rule for the Print button to count only clicks on the invoice page. All 12 clicks happened elsewhere. The next export includes an entry for Print on Tuesday with an empty list of files. The loader should clear those 12 matches. Skipping the entry would leave them in the report.",
      takeaway: "That same export omits raw events and matches for the Save button. Those records stay put. The analyst can still see all 103 events and seven Save matches, even though the invoice report now shows zero prints.",
    },
  },
  {
    team: "Professional Services",
    slug: "migration-tools",
    title: "Customer Migration Tools",
    description: "My team used an internal tool to move guides and feature tags between Pendo subscriptions. I worked on its Vue.js interface and added API routes to its Node.js and Express server.",
    detail: "Imagine two Save buttons, one on the billing page and one in account settings. A customer wants to count clicks on the first one. The feature tag refers to the billing page by ID, and that ID changes across subscriptions. The tool has to find or create the billing page in the new subscription and link the tag to it. After the move, only clicks on the billing page should count.",
  },
  {
    team: "Professional Services",
    slug: "salesforce-knowledge",
    title: "Salesforce Knowledge",
    description: "I brought Salesforce Knowledge into the Pendo Resource Center so people could search, read and follow links between articles without leaving the app.",
    detail: "The panel suggested articles based on the page someone was viewing. The customer’s content team matched pages to search terms in a spreadsheet. When five page mappings didn’t work, I traced four of them to a limit on how many rows the integration read. I raised the limit and verified the fix in production. The fifth page was missing from the spreadsheet itself.",
  },
  {
    team: "Professional Services",
    slug: "salesforce-embedded-chat",
    title: "Support Chat Integrations",
    description: "I connected the Pendo Resource Center to NiCE CXone, Salesforce Enhanced Chat and an AI support widget.",
    detail: "I first tried embedding Salesforce chat in the help panel. Reopening the panel could start the chat script twice. I adapted a pattern I’d used with CXone. The panel closed while chat ran on the page and returned when the user minimized or closed chat. I worked with engineers on what data the APIs could provide and where new endpoints might help. AI assistants drafted much of the code for Salesforce chat and the support widget. I tested both in the browser.",
  },
  {
    team: "Professional Services",
    slug: "visitor-id-remapping",
    title: "Visitor ID Remapping",
    description: "I remapped visitor IDs for a large online university.",
    detail: "In 44 cases, several old IDs mapped to a single new one. I handled those merges as part of the migration, and the university confirmed the result.",
  },
  {
    team: "Professional Services",
    slug: "android-compliance",
    title: "Android Open-Source Compliance",
    description: "I took Pendo’s Android SDK through a device manufacturer’s open-source compliance review.",
    detail: "The manufacturer reviewed the SDK’s dependencies and accepted the compliance package after seven revisions.",
  },
];
