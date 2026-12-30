"use client";

import { useEffect, useRef } from "react";
import { bindSearch } from "./search-controls";

function Lens() {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <circle cx="10.5" cy="10.5" r="7.3" /><path d="m16 16 5 5" />
  </svg>;
}

export function SearchButton() {
  return (
    <button type="button" className="find-open" aria-label="Search portfolio"
      aria-controls="portfolio-search" aria-haspopup="dialog" aria-keyshortcuts="Meta+K Control+K"
      title="Search portfolio (⌘ K or Ctrl K)">
      <Lens /><span>Search</span>
    </button>
  );
}

export function PortfolioSearch() {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => bindSearch(ref.current!), []);
  return (
    <dialog ref={ref} className="find" id="portfolio-search" aria-label="Search portfolio">
      <div className="find-body">
        <div className="find-field" role="search">
          <Lens />
          <input type="search" id="find-term" aria-label="Search skills, roles, projects and posts"
            placeholder="Skills, roles, projects, posts…" autoComplete="off" spellCheck={false}
            maxLength={100} enterKeyHint="search" aria-controls="find-results" />
          <button type="button" className="find-close" aria-label="Close search">
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="find-scroll">
          <div className="find-topics" role="group" aria-label="Suggested searches">
            {["Customer engineering", "AI evaluation", "Vue.js", "SQL", "Spanish"].map(topic =>
              <button key={topic} type="button">{topic}</button>)}
          </div>
          <p className="find-count" role="status" aria-live="polite" aria-atomic="true" />
          <ul id="find-results" />
        </div>
        <div className="find-help"><span>↑ ↓ Move &nbsp; ↵ Open &nbsp; Esc Close</span><span>⌘ K / Ctrl K</span></div>
      </div>
    </dialog>
  );
}
