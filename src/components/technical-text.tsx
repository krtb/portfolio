export function PendoName() {
  return <span className="pendo-name">Pendo</span>;
}

// Format visible text only. Links and their destinations belong to each page.
export function formatTechnicalText(text: string) {
  return text.split(/\b(Pendo|MutationObserver)\b/).map((part, index) => {
    if (part === "Pendo") return <PendoName key={index} />;
    if (part === "MutationObserver") return <code key={index}>{part}</code>;
    return part;
  });
}
