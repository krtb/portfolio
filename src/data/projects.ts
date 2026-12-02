export type Project = {
  title: string;
  description: string;
  tags?: string[];
};

// Wording and numbers come from public-profile-facts.md. Each card is work done
// for an employer. Replace a card when a public project with a repository and
// measured numbers exists.
export const projects: Project[] = [
  {
    title: "Visitor ID remap",
    description:
      "Ran a visitor ID remap of more than one million records for a large online university, including 44 many-to-one merges. Done for my employer, Pendo.",
  },
  {
    title: "Android SDK open-source compliance review",
    description:
      "Took the Pendo Android SDK through a device manufacturer's open-source compliance review covering 48 dependencies. It was accepted after seven revisions. Done for my employer, Pendo.",
  },
  {
    title: "Salesforce Embedded Chat and Knowledge integrations",
    description:
      "Built production integrations in JavaScript for Salesforce Embedded Chat and Salesforce Knowledge inside the Pendo Resource Center. Done for my employer, Pendo.",
    tags: ["JavaScript", "Salesforce"],
  },
];
