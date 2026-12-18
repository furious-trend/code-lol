// agent-notes: { ctx: "Root layout with Moh4696/cinematic-skill typography (Bebas Neue, Homemade Apple, Plus Jakarta Sans, JetBrains Mono)", deps: ["./globals.css", "@/components/Navbar", "@/components/AmbientJoke", "@/components/ConditionalLayout", "@/components/AtmosphericCanvas", "@/components/SmoothScroll"], state: "active", last: "antigravity@2026-12-18" }
import type { Metadata } from "next";
import { Bebas_Neue, Homemade_Apple, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { AmbientJoke } from "@/components/AmbientJoke";
import { ConditionalLayout } from "@/components/ConditionalLayout";
import { AtmosphericCanvas } from "@/components/AtmosphericCanvas";
import { SmoothScroll } from "@/components/SmoothScroll";

const bebasNeue = Bebas_Neue({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400"],
});

const homemadeApple = Homemade_Apple({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["400"],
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
  description: "A cinematic coding film & studio experience with live compilation, slamming AI verdict stamps, meme reactions, and multiplayer battles.",
  keywords: ["learn to code", "programming", "python", "javascript", "coding games", "developer humor", "codelol"],
  authors: [{ name: "CodeLOL Team" }],
  openGraph: {
    title: "CodeLOL — Write Code. Face The Critic.",
    description: "A cinematic coding studio with live compilation, AI verdict stamps, and multiplayer coding battles.",
    type: "website",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://code-lol-three.vercel.app",
    siteName: "CodeLOL",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CodeLOL — Write Code. Face The Critic.",
    description: "A cinematic coding studio with live compilation, AI verdict stamps, and multiplayer coding battles.",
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
      className={`${bebasNeue.variable} ${homemadeApple.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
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
