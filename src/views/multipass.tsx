"use client";
import { type Locale } from "@/i18n/locale";
import { translator } from "@/i18n/translate";

import { useState } from "react";

export function Multipass({ locale }: { locale: Locale }) {
  const t = translator(locale);
  const [turned, setTurned] = useState(false);
  return (
    <button type="button" className="pass-glass" aria-pressed={turned}
      aria-label={t("Flip Kurt Bauer’s calling card")} aria-describedby="face-note"
      onClick={() => setTurned(side => !side)}>
      <span className="pass-turn">
        <img className="pass-front" src="/Kurt-Bauer-Calling-Card.png" width="1200" height="1686" alt="" />
        <img className="pass-back" src="/Multipass.png" width="1200" height="1686" alt="" />
      </span>
      <span className="pass-note" id="face-note" aria-live="polite">{t(turned
        ? "Multipass 1142. The barcode reads kurtbauer.org. Activate to return to the QR."
        : "Scan to save Kurt Bauer’s email, website, LinkedIn and GitHub. Activate to reveal the Multipass.")}</span>
    </button>
  );
}
