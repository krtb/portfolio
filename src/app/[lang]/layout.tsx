export { default } from "@/views/shell";

import { languages } from "@/i18n/locale";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(languages).map(lang => ({ lang }));
}
