import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";

import AppProviders from "@/components/providers/AppProviders";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AtomQuest ARIA",
  description: "Enterprise-grade goal setting and tracking portal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
