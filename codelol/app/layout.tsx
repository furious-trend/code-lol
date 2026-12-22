// agent-notes: { ctx: "Root layout with metadata, local fonts, conditional Navbar/MobileBottomNav and AmbientJoke", deps: ["./globals.css", "@/components/Navbar", "@/components/MobileBottomNav", "@/components/AmbientJoke", "@/components/ConditionalLayout", "@/components/ui/MotionProvider"], state: "active", last: "sato@2026-12-20" }
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { AmbientJoke } from "@/components/AmbientJoke";
import { ConditionalLayout } from "@/components/ConditionalLayout";
import { MotionProvider } from "@/components/ui/MotionProvider";

const displayFont = localFont({
  src: "./fonts/bricolage-grotesque.woff2",
  variable: "--font-bricolage",
  weight: "600 800",
  display: "swap",
});

const sansFont = localFont({
  src: "./fonts/ibm-plex-sans.woff2",
  variable: "--font-plex",
  weight: "400 600",
  display: "swap",
});

const monoFont = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--font-jetbrains",
  weight: "400 500",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://code-lol-three.vercel.app"),
  title: "CodeLOL — Learn to Code with Humor & Memes",
  description: "An interactive, gamified platform to learn programming in JavaScript, Python, TypeScript, C, C++, Java, Rust, and SQL with AI roasts, meme sounds, and multiplayer coding battles.",
  keywords: ["learn to code", "programming", "python", "javascript", "coding games", "developer humor", "codelol"],
  authors: [{ name: "CodeLOL Team" }],
  openGraph: {
    title: "CodeLOL — Learn to Code with Humor & Memes",
    description: "An interactive, gamified platform to learn programming with AI roasts, meme sounds, and multiplayer coding battles.",
    type: "website",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://code-lol-three.vercel.app",
    siteName: "CodeLOL",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CodeLOL — Learn to Code with Humor & Memes",
    description: "An interactive, gamified platform to learn programming in JavaScript, Python, TypeScript, C, C++, Java, Rust, and SQL with AI roasts, meme sounds, and multiplayer coding battles.",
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
      className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://huggingface.co" />
        <link rel="dns-prefetch" href="https://huggingface.co" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans relative">
        <MotionProvider>
          <ConditionalLayout>
            <Navbar />
            <MobileBottomNav />
          </ConditionalLayout>
          <main className="flex-1 w-full flex flex-col pb-[calc(env(safe-area-inset-bottom)+4rem)] lg:pb-0">
            {children}
          </main>
          <ConditionalLayout>
            <AmbientJoke />
          </ConditionalLayout>
        </MotionProvider>
      </body>
    </html>
  );
}
