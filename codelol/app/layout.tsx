// agent-notes: { ctx: "Root layout with Hello Monday editorial theme, Syne/Plus Jakarta Sans/JetBrains Mono fonts", deps: ["./globals.css", "@/components/Navbar", "@/components/AmbientJoke", "@/components/ConditionalLayout"], state: "active", last: "antigravity@2026-12-18" }
import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { AmbientJoke } from "@/components/AmbientJoke";
import { ConditionalLayout } from "@/components/ConditionalLayout";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "CodeLOL — Write Code. Get Roasted (or Praised).",
  description: "An interactive, studio-grade platform to learn programming in Python, JavaScript, TypeScript, C, C++, Java, Rust, and SQL with AI roasts, meme videos, and live coding battles.",
  keywords: ["learn to code", "programming", "python", "javascript", "coding games", "developer humor", "codelol"],
  authors: [{ name: "CodeLOL Team" }],
  openGraph: {
    title: "CodeLOL — Write Code. Get Roasted (or Praised).",
    description: "An interactive platform to learn programming with AI roasts, meme videos, and multiplayer coding battles.",
    type: "website",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://code-lol-three.vercel.app",
    siteName: "CodeLOL",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CodeLOL — Write Code. Get Roasted (or Praised).",
    description: "An interactive platform to learn programming with AI roasts, meme videos, and multiplayer coding battles.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col text-[#0D0D0D] relative bg-[#FAF9F6] selection:bg-[#C8FF00] selection:text-[#0D0D0D]">
        <ConditionalLayout>
          <Navbar />
        </ConditionalLayout>
        <main className="flex-1 w-full flex flex-col pb-16 lg:pb-0">
          {children}
        </main>
        <ConditionalLayout>
          <AmbientJoke />
        </ConditionalLayout>
      </body>
    </html>
  );
}
