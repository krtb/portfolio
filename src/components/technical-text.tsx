export function PendoName() {
  return <span className="pendo-name">Pendo</span>;
}

const productDocs = new Map([
  ["Salesforce Knowledge", "https://help.salesforce.com/s/articleView?id=service.knowledge_whatis.htm&type=5"],
  ["Salesforce Enhanced Chat", "https://help.salesforce.com/s/articleView?id=service.reimagine_miaw.htm&language=en_US&type=5"],
  ["NiCE CXone", "https://help.nice-incontact.com/content/acd/digital/chat/chatchannels.htm"],
]);

const productName = new RegExp("\\b(" + Array.from(productDocs.keys()).join("|") + ")\\b");

// Only descriptions and experience bullets link out. Project titles stay internal.
export function formatProductText(text: string) {
  return text.split(productName).map((part, index) => {
    const href = productDocs.get(part);
    return href
      ? <a className="product-doc" href={href} key={index}>{part}</a>
      : formatTechnicalText(part);
  });
}

// Format visible text only. Links and their destinations belong to each page.
export function formatTechnicalText(text: string) {
  return text.split(/\b(Pendo|MutationObserver)\b/).map((part, index) => {
    if (part === "Pendo") return <PendoName key={index} />;
    if (part === "MutationObserver") return <code key={index}>{part}</code>;
    return part;
  });
}
