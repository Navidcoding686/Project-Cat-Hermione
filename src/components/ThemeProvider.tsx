"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// Runs the script on the server, and stops React complaining in the browser
const scriptProps =
  typeof window === "undefined" ? undefined : { type: "application/json" };

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      scriptProps={scriptProps}
    >
      {children}
    </NextThemesProvider>
  );
}