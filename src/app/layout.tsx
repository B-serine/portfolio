import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.title}`,
  description: `${profile.name}, ${profile.title} and AI engineering student at ENSIA, Algeria. ${profile.intro}`,
  openGraph: { title: `${profile.name} | ${profile.title}`, description: profile.intro, type: "website" },
};

export const viewport: Viewport = { themeColor: "#24113D" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
