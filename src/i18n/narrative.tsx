import { Fragment, type ReactNode } from "react";
import es from "./stories.es.json";
import de from "./stories.de.json";
import { language, type Locale } from "./locale";

// Translate whole paragraphs. Named links, emphasis and code remain React nodes.
export function narrative(locale: Locale) {
  const code = language(locale);
  const story: Record<string, string> | null = code === "en" ? null : code === "es" ? es : de;
  return (source: keyof typeof es, ...nodes: ReactNode[]) => {
    const text = story?.[source] ?? source;
    return text.split(/\{(\d+)\}/g).map((part, i) =>
      i % 2 ? <Fragment key={part}>{nodes[Number(part)]}</Fragment> : part);
  };
}
