import "./globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/common/theme-provider";
import { Satoshi } from "./font";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "SandSnap",
  description: "Some description about it",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased ${Satoshi.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="light">
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
