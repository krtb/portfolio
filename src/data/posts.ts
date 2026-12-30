// Keep the articles in app/blog/<slug>/page.tsx. Only this small index is
// shared with portfolio search, so the article stays out of the search bundle.
export const fourPixels = {
  title: "Four Pixels of Depth",
  href: "/blog/four-pixels-of-depth",
  number: "01",
  date: "2026-12-29",
  displayDate: "December 29, 2026",
  description: "How I built Opal from a Firefox theme, a terminal prompt and a glint of light on a metal chain. Try the CSS shadows one layer at a time.",
  terms: "design CSS gradients box shadow lighting UI accessibility reduced motion SVG animation mint MDN Firefox",
};

// Newest first. A post keeps its original number and URL as the list grows.
export const posts = [fourPixels];
