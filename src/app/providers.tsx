"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// First paint must also handle legacy values. Never put a filter utility on <html>.
const themeClasses = { dark: "dark", opal: "kb-opal", sepia: "kb-opal", light: "light", system: "kb-opal" };

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="opal"
      themes={["dark", "opal", "light"]}
      enableSystem={false}
      enableColorScheme={false}
      value={themeClasses}
    >
      {children}
    </NextThemesProvider>
  );
}
