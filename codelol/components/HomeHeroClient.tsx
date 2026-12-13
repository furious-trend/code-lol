'use client';

import Link from 'next/link';
import Image from 'next/image';

export function HomeHeroClient({ resumeBanner }: { resumeBanner: React.ReactNode }) {
  return (
    <section className="flex flex-col items-center text-center pt-4 sm:pt-8 pb-4 max-w-3xl mx-auto">
      <Image
        src="/logo.png"
        alt="CodeLOL Logo"
        width={104}
        height={104}
        className="w-24 h-24 sm:w-26 sm:h-26 rounded-full shadow-[0_0_36px_rgba(168,85,247,0.45)] mb-5"
        priority
      />

      <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-none bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent mb-4">
        CodeLOL
      </h1>

      <p className="text-base sm:text-xl text-zinc-300 leading-relaxed max-w-xl mb-6">
        Learn to code with a smile. Laugh at bugs, survive AI roasts, and master programming logic.
      </p>

      {resumeBanner}

      <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
        <Link
          href="/learn"
          className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 border-b-[3px] border-purple-950 active:border-b-0 active:translate-y-[2px] text-white font-semibold py-3 px-6 rounded-xl transition-all text-sm sm:text-base shadow-lg shadow-purple-500/25"
        >
          Start learning
        </Link>
        <Link
          href="/problems"
          className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-cyan-500/50 text-zinc-100 font-medium py-3 px-5 rounded-xl transition-colors text-sm sm:text-base"
        >
          Browse problems
        </Link>
        <Link
          href="/battle"
          className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-rose-500/50 text-zinc-100 font-medium py-3 px-5 rounded-xl transition-colors text-sm sm:text-base"
        >
          Battle Arena
        </Link>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 font-mono text-xs tabular-nums text-zinc-400">
        <span className="px-2.5 py-1 rounded-full bg-zinc-900/90 border border-zinc-800">555 Lessons</span>
        <span className="px-2.5 py-1 rounded-full bg-zinc-900/90 border border-zinc-800">700+ Problems</span>
        <span className="px-2.5 py-1 rounded-full bg-zinc-900/90 border border-zinc-800">8 Languages</span>
        <a
          href="https://www.instagram.com/code_lol_official?bqrl=d3hzdGYzYW92c3hq"
          target="_blank"
          rel="noopener noreferrer"
          className="px-2.5 py-1 rounded-full bg-zinc-900/90 border border-pink-500/30 text-pink-300 hover:text-pink-200 transition-colors"
        >
          @code_lol_official
        </a>
      </div>
    </section>
  );
}
