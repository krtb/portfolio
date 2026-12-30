"use client";
import { type Locale, language } from "@/i18n/locale";
import { translator } from "@/i18n/translate";

import { useTheme } from "next-themes";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

const choices = ["dark", "opal", "light"] as const;
type Theme = (typeof choices)[number];

function ThemeIcon({ mode }: { mode: Theme }) {
  return (
    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {mode === "dark" ? (
        <path d="M20.6 14.2A9 9 0 0 1 9.8 3.4a7.5 7.5 0 0 0 10.8 10.8Z" />
      ) : (
        <>
          <path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.58 4.58 6 6m12 12 1.42 1.42M4.58 19.42 6 18M18 6l1.42-1.42" />
          <circle cx="12" cy="12" r="5.4" fill={mode === "light" ? "currentColor" : "none"} />
          {mode === "opal" && (
            <>
              <path d="M12 6.6a5.4 5.4 0 0 1 0 10.8Z" fill="currentColor" stroke="none" />
              <path className="glint" d="M9 10.2a3.5 3.5 0 0 1 1.6-1.4" strokeWidth="1.2" />
            </>
          )}
        </>
      )}
    </svg>
  );
}

export function ThemePicker({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const selection = useRef<HTMLButtonElement>(null);
  const active = choices.find(mode => mode === theme) ?? "opal";

  useEffect(() => {
    if (theme === "sepia" || theme === "system") setTheme("opal");
  }, [theme, setTheme]);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    selection.current?.focus({ preventScroll: true });
    function dismiss(event: Event) {
      if (event.target instanceof Node && !box.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (!open) return;
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("[data-theme]"));
    const index = items.findIndex(item => item === document.activeElement);
    if (index < 0) return;
    const step = ["ArrowRight", "ArrowDown"].includes(event.key) ? 1
      : ["ArrowLeft", "ArrowUp"].includes(event.key) ? -1 : 0;
    if (!step && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1
      : (index + step + items.length) % items.length;
    items[next].focus({ preventScroll: true });
  }

  if (!mounted) return <div className="theme-picker" aria-hidden="true" />;
  return (
    <div className="theme-picker" ref={box} onKeyDown={navigate}>
      <button type="button" ref={trigger} className="theme-trigger"
        title={t("Change theme")} aria-label={language(locale) === "en" ? `Change theme, currently ${active}` : t("Change theme") + ", " + t(active)}
        aria-expanded={open} aria-controls="theme-choices" onClick={() => setOpen(!open)}>
        <ThemeIcon mode={active} />
      </button>
      <div id="theme-choices" className="theme-choices" role="group" aria-label={t("Theme")} hidden={!open}>
        {choices.map(mode => (
          <button type="button" key={mode} data-theme={mode} aria-pressed={active === mode}
            ref={active === mode ? selection : null} onClick={() => { setTheme(mode); close(); }}>
            <ThemeIcon mode={mode} />
            {language(locale) === "en" ? mode[0].toUpperCase() + mode.slice(1) : t(mode)}
          </button>
        ))}
      </div>
    </div>
  );
}
