export const personalProjects = [
  {
    title: "Agent Outcome Harness",
    status: "Python · SQLite",
    description: "A customer asks for one replacement. What if the carrier accepts a second shipment just before the agent replies? I designed a harness to replay nine simulated cases using recorded actions from one local Qwen run. Checking the records after each write let one false confirmation through. Checking again before the reply caught it.",
    url: "https://github.com/krtb/agent-outcome-harness",
  },
  {
    title: "Second Reader",
    status: "Early development",
    description: "I want to see whether a checklist helps an AI code reviewer catch more bugs and how often it raises false alarms. So far, my script calls Claude, reports token usage and estimates the cost. The checklist comparison comes next.",
    url: "https://github.com/krtb/second-reader",
  },
];

export type Project = {
  slug: string;
  title: string;
  description: string;
  detail: string;
};

export const projects: Project[] = [
  {
    slug: "data-sync",
    title: "Pendo Data Sync",
    description: "I developed the customer delivery roadmap for Pendo Data Sync and helped engineers plan how to load usage data into their warehouses.",
    detail: "I started with the report a customer wanted to build and worked back to the tables and IDs they’d need. One question was what to do when a second file arrived for a day they’d already loaded. It could contain both the original events and some that arrived late. I advised engineers to replace that day’s event records so they wouldn’t count the same activity twice.",
  },
  {
    slug: "salesforce-knowledge",
    title: "Salesforce Knowledge",
    description: "I brought Salesforce Knowledge into the Pendo Resource Center so people could search, read and follow links between articles without leaving the app.",
    detail: "The panel suggested articles based on the page someone was viewing. The customer’s content team matched pages to search terms in a spreadsheet. When five page mappings didn’t work, I traced four of them to a limit on how many rows the integration read. I raised the limit and verified the fix in production. The fifth page was missing from the spreadsheet itself.",
  },
  {
    slug: "salesforce-embedded-chat",
    title: "Support chat integrations",
    description: "I connected the Pendo Resource Center to NICE CXone, Salesforce Enhanced Chat and an AI support widget.",
    detail: "I first tried embedding Salesforce chat in the help panel. Reopening the panel could start the chat script twice. I adapted a pattern I’d used with CXone. The panel closed while chat ran on the page and returned when the user minimized or closed chat. I worked with engineers on what data the APIs could provide and where new endpoints might help. AI assistants drafted much of the code for Salesforce chat and the support widget. I tested both in the browser.",
  },
  {
    slug: "visitor-id-remapping",
    title: "Visitor ID remapping",
    description: "I remapped visitor IDs for a large online university.",
    detail: "In 44 cases, several old IDs mapped to a single new one. I handled those merges as part of the migration, and the university confirmed the result.",
  },
  {
    slug: "android-compliance",
    title: "Android open-source compliance",
    description: "I took Pendo’s Android SDK through a device manufacturer’s open-source compliance review.",
    detail: "The manufacturer reviewed the SDK’s dependencies and accepted the compliance package after seven revisions.",
  },
];
