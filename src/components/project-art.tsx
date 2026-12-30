const descriptions: Record<string, string> = {
  "agent-outcome-harness": "Two parcels and a warning about a duplicate shipment",
  "second-reader": "A checklist and a magnifying glass over source code",
  "predict-model-delivery": "A chip projecting a model trend line",
  "data-sync": "Records moving between two databases",
  "migration-tools": "A feature tag moving between subscriptions",
  "salesforce-knowledge": "A magnifying glass illuminating an open reference book",
  "salesforce-embedded-chat": "Two conversation bubbles inside a support headset",
  "visitor-id-remapping": "Several visitor profiles converging on one identity",
  "android-compliance": "A phone with a compliance check and a gear",
};

export function ProjectArt({ slug }: { slug: string }) {
  if (!descriptions[slug]) return null;
  return <span className="project-art" data-project={slug} role="img" aria-label={descriptions[slug]} />;
}
