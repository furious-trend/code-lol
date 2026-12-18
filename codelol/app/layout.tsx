// agent-notes: { ctx: "Root layout with IMAX Noir cinematic theater theme, AtmosphericCanvas, SmoothScroll, and Syne/Plus Jakarta Sans/JetBrains Mono fonts", deps: ["./globals.css", "@/components/Navbar", "@/components/AmbientJoke", "@/components/ConditionalLayout", "@/components/AtmosphericCanvas", "@/components/SmoothScroll"], state: "active", last: "antigravity@2026-12-18" }
import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { AmbientJoke } from "@/components/AmbientJoke";
import { ConditionalLayout } from "@/components/ConditionalLayout";
import { AtmosphericCanvas } from "@/components/AtmosphericCanvas";
import { SmoothScroll } from "@/components/SmoothScroll";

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
  title: "CodeLOL — Write Code. Face The Critic.",
  description: "A cinematic, interactive coding studio with live compilation, AI roasts & praise, meme reactions, and multiplayer battles.",
  keywords: ["learn to code", "programming", "python", "javascript", "coding games", "developer humor", "codelol"],
  authors: [{ name: "CodeLOL Team" }],
  openGraph: {
    title: "CodeLOL — Write Code. Face The Critic.",
    description: "A cinematic coding studio with live compilation, AI roasts & praise, and multiplayer coding battles.",
    type: "website",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://code-lol-three.vercel.app",
    siteName: "CodeLOL",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CodeLOL — Write Code. Face The Critic.",
    description: "A cinematic coding studio with live compilation, AI roasts & praise, and multiplayer coding battles.",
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
      className={`${syne.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-[#F5F2EB] relative bg-[#08080A] selection:bg-[#E5B84B] selection:text-[#08080A]">
        <AtmosphericCanvas />
        <SmoothScroll />
        <ConditionalLayout>
          <Navbar />
        </ConditionalLayout>
        <main className="flex-1 w-full flex flex-col pb-16 lg:pb-0 relative z-10">
          {children}
        </main>
        <ConditionalLayout>
          <AmbientJoke />
        </ConditionalLayout>
      </body>
    </html>
  );
}
