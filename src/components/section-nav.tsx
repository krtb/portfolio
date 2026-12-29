"use client";

import { usePathname } from "next/navigation";

export function SectionNav() {
  const path = usePathname();
  return (
    <>
      {["Projects", "Resume", "About"].map(label => {
        const href = "/" + label.toLowerCase();
        const current = path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined;
        return (
          <a key={href} href={href} aria-current={current} className="section-link">
            <span>{label}</span>
          </a>
        );
      })}
    </>
  );
}
