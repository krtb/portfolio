export const personalProjects = [
  {
    title: "Agent Outcome Harness",
    status: "Python · SQLite",
    description: "A customer asks for one replacement. What if the carrier accepts a second shipment just before the AI agent replies? I built a simulator to test whether a final check catches the duplicate.",
    url: "https://github.com/krtb/agent-outcome-harness",
  },
  {
    title: "Second Reader",
    status: "Early development",
    description: "I’m building a test for AI code reviews. I want to see which problems a reviewer catches with a checklist and how often it raises false alarms.",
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
    slug: "visitor-id-remapping",
    title: "Visitor ID remapping",
    description: "I remapped visitor IDs for an online university.",
    detail: "The migration included 44 merges in which multiple old IDs mapped to a single new one. The university confirmed the result.",
  },
  {
    slug: "salesforce-embedded-chat",
    title: "Salesforce Embedded Chat",
    description: "I added Salesforce Embedded Chat to the Pendo Resource Center and passed metadata into each chat.",
    detail: "I worked with one customer over several engagements. My JavaScript supplied the metadata before a conversation started and used MutationObserver to track changes in the chat interface. Later chat integrations drew on this work.",
  },
  {
    slug: "salesforce-knowledge",
    title: "Salesforce Knowledge",
    description: "I brought Salesforce Knowledge articles into the Pendo Resource Center.",
    detail: "I built this integration in JavaScript as a Senior Professional Services Engineer. It was a separate project from my earlier work on Embedded Chat.",
  },
  {
    slug: "android-compliance",
    title: "Android open source compliance",
    description: "I took Pendo’s Android SDK through a device manufacturer’s open source review covering 48 dependencies.",
    detail: "The manufacturer accepted the package after seven revisions.",
  },
];
