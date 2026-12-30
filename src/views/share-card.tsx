"use client";
import { type Locale, localPath } from "@/i18n/locale";
import { translator } from "@/i18n/translate";

import { useEffect, useRef, useState } from "react";

export function ShareCard({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const image = useRef<File | null>(null);
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (typeof navigator.canShare !== "function") return;
    const controller = new AbortController();
    const file = "Kurt-Bauer-Calling-Card.png";
    fetch("/" + file, { signal: controller.signal })
      .then(res => res.ok ? res.blob() : null)
      .then(blob => {
        if (blob?.type === "image/png" && !controller.signal.aborted) {
          image.current = new File([blob], file, { type: "image/png" });
        }
      }).catch(() => { /* Sharing the public address still works. */ });
    return () => controller.abort();
  }, []);

  async function share() {
    setStatus("");
    const address = "https://kurtbauer.org" + localPath(locale, "/card");
    const text = "Kurt Bauer · Senior Customer Engineer\nelkrtb@pm.me\nhttps://kurtbauer.org";
    const live = location.origin === "https://kurtbauer.org";
    try {
      const files = image.current ? [image.current] : [];
      if (files.length && navigator.canShare?.({ files })) {
        await navigator.share({ files, title: "Kurt Bauer" });
      } else if (navigator.share) {
        await navigator.share(live ? { title: "Kurt Bauer", url: address } : { text });
      } else {
        await navigator.clipboard.writeText(live ? address : text);
        setStatus(t(live ? "Card link copied." : "Public contact details copied."));
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setStatus(t("Use Save image to share the card."));
    }
  }

  return (
    <>
      <button type="button" onClick={share}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d="M12 14V2.8M7.8 7 12 2.8 16.2 7M7.5 10H5a1 1 0 0 0-1 1v8.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V11a1 1 0 0 0-1-1h-2.5"/></svg>{t("Share card")}</button>
      <span role="status">{status}</span>
    </>
  );
}
