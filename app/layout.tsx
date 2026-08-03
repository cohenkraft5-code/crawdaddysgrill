import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crawdaddy's | New Orleans-Inspired Restaurant in Cookeville, TN",
  description: "Cajun-inspired food, Gulf seafood, hand-cut steaks, Sunday brunch, outdoor seating and a full bar in downtown Cookeville, Tennessee.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

