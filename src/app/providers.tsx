"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// A saved system preference from the previous version now follows the site default.
const themeClasses = { dark: "dark", light: "light", system: "dark" };

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      value={themeClasses}
    >
      {children}
    </NextThemesProvider>
  );
}
