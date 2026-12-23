"use client"

import { ThemeProvider } from "next-themes";

export default function Providers({ children, nonce }: { children: React.ReactNode; nonce?: string }) {
  return (
    <ThemeProvider attribute="class" enableSystem defaultTheme="system" disableTransitionOnChange nonce={nonce}>
      {children}
    </ThemeProvider>
  );
}
