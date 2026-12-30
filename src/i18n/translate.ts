import es from "./terms.es.json";
import de from "./terms.de.json";
import { language, type Locale } from "./locale";

export function translator(locale: Locale) {
  const code = language(locale);
  const words: Record<string, string> | null = code === "en" ? null : code === "es" ? es : de;
  return (source: string) => words?.[source] ?? source;
}
