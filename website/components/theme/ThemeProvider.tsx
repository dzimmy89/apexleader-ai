"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Light paper is the default for every visitor (owner's choice, December
 * 2026). The reader's choice of dark is kept in localStorage and set as the
 * `dark` class on <html> before paint, so there is no flash.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      storageKey="fatb-theme"
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
