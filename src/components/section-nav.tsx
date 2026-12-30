"use client";
import { type Locale, localPath, plainPath } from "@/i18n/locale";
import { translator } from "@/i18n/translate";

import { LanguagePicker } from "./language-picker";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PortfolioSearch, SearchButton } from "./portfolio-search";
import { ThemePicker } from "./theme-picker";

const paths = {
  Projects: "M3 4h7v6H3zM14 4h7v6h-7zM3 14h7v6H3zM14 14h7v6h-7z",
  Blog: "M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14",
  Resume: "M5 2.5h9l5 5v14H5zM14 2.5V8h5M9 12h6m-6 4h4",
  About: "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4.5 20c.8-7.5 14.2-7.5 15 0",
  side: "M5 4h14q3 0 3 3v10q0 3-3 3H5q-3 0-3-3V7q0-3 3-3ZM8.5 4v16",
  top: "M5 4h14q3 0 3 3v10q0 3-3 3H5q-3 0-3-3V7q0-3 3-3ZM2 10h20",
  expand: "m9 6 6 6-6 6",
  collapse: "m15 6-6 6 6 6",
  menu: "M3 5h18M3 12h18M3 19h18",
  close: "M5 5l14 14M19 5 5 19",
};

function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg width="21" height="21" aria-hidden="true" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

function CallingCardLink({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const active = plainPath(usePathname()) === "/card";
  return (
    <a href={localPath(locale, "/card")} className="card-shortcut" aria-label={t("Calling Card")}
      aria-current={active ? "page" : undefined}>
      <span className="card-rotor" aria-hidden="true">
        <span className="card-side card-id">
          <svg width="24" height="17" viewBox="0 0 24 17" fill="currentColor" aria-hidden="true">
            <circle cx="6.8" cy="6.1" r="2.5" />
            <path d="M2.8 13.2c.15-4.9 7.85-4.9 8 0z" />
            <path d="M13.5 6h7m-7 4.5h4.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </span>
        <span className="card-side card-monogram">KB</span>
      </span>
      <span className="card-label" aria-hidden="true">{t("Calling Card")}</span>
    </a>
  );
}

function Sections({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const path = plainPath(usePathname());
  return (
    <>
      {(["Projects", "Blog", "Resume", "About"] as const).map(label => {
        const href = "/" + label.toLowerCase();
        const current = path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined;
        return (
          <a key={href} href={localPath(locale, href)} aria-current={current} className="section-link" title={t(label)}>
            <Icon name={label} /><span>{t(label)}</span>
          </a>
        );
      })}
    </>
  );
}

type Position = "top" | "rail" | "wide";
const desktop = "(min-width: 900px) and (min-height: 480px)";

export function SectionNav({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const [position, setPosition] = useState<Position>("top");
  const side = position !== "top";
  const expanded = position === "wide";
  const drawer = useRef<HTMLDialogElement>(null);
  const layoutButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const layoutLabel = side ? "Use top navigation" : "Use side navigation";
  const sizeLabel = expanded ? "Collapse sidebar" : "Expand sidebar";

  useEffect(() => {
    const saved = document.documentElement.dataset.nav;
    if (saved === "rail" || saved === "wide") setPosition(saved);
    const query = window.matchMedia(desktop);
    function onResize() {
      if (query.matches && drawer.current?.open) {
        drawer.current.close();
        layoutButton.current?.focus({ preventScroll: true });
      }
    }
    query.addEventListener("change", onResize);
    return () => query.removeEventListener("change", onResize);
  }, []);

  function choose(next: Position) {
    setPosition(next);
    if (next === "top") delete document.documentElement.dataset.nav;
    else document.documentElement.dataset.nav = next;
    try { localStorage.setItem("kb-nav", next); } catch { /* This tab still works. */ }
  }

  function togglePosition() {
    if (side) {
      drawer.current?.close();
      choose("top");
      layoutButton.current?.focus({ preventScroll: true });
    } else {
      choose("rail");
      if (!window.matchMedia(desktop).matches) {
        menuButton.current?.focus({ preventScroll: true });
        drawer.current?.showModal();
      }
    }
  }

  return (
    <>
      <nav className="site-nav" aria-label={t("Main")}>
        <div className="wrap nav-row">
          <button type="button" ref={menuButton} className="drawer-open" aria-label={t("Open navigation")}
            aria-haspopup="dialog" aria-controls="nav-drawer" onClick={() => drawer.current?.showModal()}>
            <Icon name="menu" />
          </button>
          <a href={localPath(locale, "/")} aria-label={t("Kurt Bauer, home")} className="brand">
            <span className="badge" aria-hidden="true">KB</span>
            <span className="brand-name">Kurt Bauer</span>
          </a>
          <button type="button" className="resize-rail" title={t(sizeLabel)} aria-label={t(sizeLabel)}
            aria-expanded={expanded} onClick={() => choose(expanded ? "rail" : "wide")}>
            <Icon name={expanded ? "collapse" : "expand"} />
          </button>
          <div className="nav-links"><Sections locale={locale} /></div>
          <div className="nav-tools">
            <CallingCardLink locale={locale} />
            <SearchButton locale={locale} />
            <LanguagePicker locale={locale} />
            <ThemePicker locale={locale} />
            <button type="button" ref={layoutButton} className="layout-toggle" title={t(layoutLabel)}
              aria-label={t(layoutLabel)} onClick={togglePosition}>
              <Icon name={side ? "top" : "side"} />
              <span>{t("Top navigation")}</span>
            </button>
          </div>
        </div>
        <dialog className="nav-drawer" id="nav-drawer" aria-label={t("Navigation")} ref={drawer}
          onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
          <div className="drawer-panel">
            <div className="drawer-heading">
              <a className="brand" href={localPath(locale, "/")}><span className="badge" aria-hidden="true">KB</span>Kurt Bauer</a>
              <button type="button" aria-label={t("Close navigation")} onClick={() => drawer.current?.close()}>
                <Icon name="close" />
              </button>
            </div>
            <CallingCardLink locale={locale} />
            <SearchButton locale={locale} />
            <Sections locale={locale} />
            <LanguagePicker locale={locale} />
            <button type="button" className="drawer-return" onClick={togglePosition}>
              <Icon name="top" />{t("Use top navigation")}
            </button>
          </div>
        </dialog>
      </nav>
      <PortfolioSearch locale={locale} />
    </>
  );
}
