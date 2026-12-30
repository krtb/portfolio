import { type Locale } from "@/i18n/locale";
import { translator } from "@/i18n/translate";
import { searchPortfolio } from "../data/search";

// The native dialog manages background interaction and keyboard focus. The
// result list is intentionally empty in the initial HTML on every route.
export function bindSearch(dialog: HTMLDialogElement, destination = (href: string) => href, locale: Locale = "default") {
  const t = translator(locale);
  const input = dialog.querySelector<HTMLInputElement>("#find-term")!;
  const results = dialog.querySelector<HTMLUListElement>("#find-results")!;
  const count = dialog.querySelector<HTMLElement>(".find-count")!;
  const topics = dialog.querySelector<HTMLElement>(".find-topics")!;
  const scroll = dialog.querySelector<HTMLElement>(".find-scroll")!;
  const opener = document.querySelector<HTMLButtonElement>(".nav-tools .find-open")!;
  const drawer = document.querySelector<HTMLDialogElement>("#nav-drawer");
  const controller = new AbortController();
  const options = { signal: controller.signal };
  let restore: HTMLElement | null = null;

  // Highlight literal matches only. A related search term may never appear
  // in the source, so never insert it into a quote or label.
  function showText(node: HTMLElement, text: string, query: string) {
    const start = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
    if (start === -1) { node.textContent = text; return; }
    const mark = document.createElement("mark");
    mark.textContent = text.slice(start, start + query.length);
    node.append(text.slice(0, start), mark, text.slice(start + query.length));
  }

  function update() {
    const query = input.value.trim();
    const hits = searchPortfolio(query, locale);
    topics.hidden = Boolean(query && hits.length);
    count.textContent = !query ? t("Quick links") : hits.length === 0
      ? t("No matches. Try a shorter term or choose a suggestion.")
      : hits.length === 1 ? t("1 result") : hits.length + t(" results");
    const list = document.createDocumentFragment();
    for (const {href, title, kind, snippet} of hits) {
      const row = document.createElement("li");
      const link = document.createElement("a");
      link.href = destination(href);
      const heading = document.createElement("strong");
      showText(heading, title, query);
      const source = document.createElement("small");
      source.textContent = kind;
      link.append(heading, source);
      if (snippet) {
        const detail = document.createElement("span");
        showText(detail, snippet, query);
        link.append(detail);
      }
      row.append(link);
      list.append(row);
    }
    results.replaceChildren(list);
    scroll.scrollTop = 0;
  }

  function fitKeyboard() {
    if (!dialog.open) return;
    const height = window.visualViewport?.height ?? window.innerHeight;
    dialog.style.setProperty("--available", Math.floor(height) + "px");
  }
  window.visualViewport?.addEventListener("resize", fitKeyboard, options);

  function openSearch() {
    if (dialog.open) { input.focus(); input.select(); return; }
    restore = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (restore?.closest(".theme-choices")) restore = document.querySelector<HTMLButtonElement>(".theme-trigger");
    if (drawer?.open) { drawer.close(); restore = opener; }
    input.value = "";
    update();
    dialog.showModal();
    fitKeyboard();
    input.focus({preventScroll: true});
  }

  function closeSearch(follow = false) {
    dialog.close();
    if (!follow) (restore && restore !== document.body ? restore : opener).focus({preventScroll:true});
  }

  document.querySelectorAll<HTMLButtonElement>(".find-open").forEach(button => {
    button.addEventListener("click", () => { button.focus({preventScroll:true}); openSearch(); }, options);
  });
  document.addEventListener("keydown", event => {
    if (!event.isComposing && (event.metaKey || event.ctrlKey) && !event.altKey &&
        !event.shiftKey && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openSearch();
    }
  }, options);
  input.addEventListener("input", update, options);
  topics.addEventListener("click", event => {
    if (!(event.target instanceof HTMLButtonElement)) return;
    input.value = event.target.textContent ?? "";
    input.focus();
    update();
  }, options);
  dialog.addEventListener("cancel", e => { e.preventDefault(); closeSearch(); }, options);
  dialog.addEventListener("click", e => {
    if (e.target === dialog || (e.target instanceof Element && e.target.closest(".find-close"))) closeSearch();
  }, options);
  results.addEventListener("click", event => {
    if (!(event.target instanceof Element) || !event.target.closest("a")) return;
    if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) closeSearch(true);
  }, options);
  dialog.addEventListener("keydown", event => {
    if (event.isComposing || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const links = Array.from(results.querySelectorAll("a"));
    const at = links.findIndex(link => link === document.activeElement);
    if (at < 0 && event.target !== input) return;
    if (event.key === "Escape") { event.preventDefault(); closeSearch(); return; }
    if (!links.length) return;
    if (event.key === "Enter" && event.target === input) {
      event.preventDefault();
      links[0].click();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = at + (event.key === "ArrowDown" ? 1 : -1);
      if (next === -1 || next === links.length) { input.focus(); scroll.scrollTop = 0; }
      else { const link = links[next < 0 ? links.length - 1 : next]; link.focus(); link.scrollIntoView({block:"nearest"}); }
    }
  }, options);
  return () => controller.abort();
}
