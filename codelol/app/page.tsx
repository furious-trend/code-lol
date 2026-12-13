// agent-notes: { ctx: "Home page with interactive joke shuffle, streak card, and 6-card arcade grid", deps: ["@/lib/supabase/server", "@/lib/jokes", "@/components/Bugsy", "@/components/WelcomeToast", "@/components/DailyJokeCard"], state: "active", last: "sato@2026-10-31" }
import Link from "next/link";
import { BookOpen, PenLine, Code2, Swords, Trophy, Terminal } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getJokeOfTheDay } from "@/lib/jokes";
import { WelcomeToast } from "@/components/WelcomeToast";
import { DailyJokeCard } from "@/components/DailyJokeCard";
import { ResumeLearningBanner } from "@/components/ResumeLearningBanner";
import { HomeProgressHub } from "@/components/HomeProgressHub";
import { HeroCodePreview } from "@/components/HeroCodePreview";
import { ARENA_PROBLEMS } from "@/lib/practice/arenaProblems";

const ARENA_PROBLEM_IDS = new Set(ARENA_PROBLEMS.map((p) => p.id));

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let currentStreak = 0;
  let problemsCompleted = 0;

  if (user) {
    const [{ data: profile }, { data: completionRows }] = await Promise.all([
      supabase
        .from('profiles')
        .select('current_streak')
        .eq('id', user.id)
        .single(),
      supabase
        .from('problem_completions')
        .select('problem_id')
        .eq('user_id', user.id),
    ]);

    if (profile) {
      currentStreak = profile.current_streak || 0;
    }
    if (Array.isArray(completionRows)) {
      problemsCompleted = completionRows.filter((r: { problem_id?: string }) =>
        r.problem_id ? ARENA_PROBLEM_IDS.has(r.problem_id) : false
      ).length;
    }
  }

  const joke = getJokeOfTheDay();

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-8 py-8 sm:py-12 gap-12 text-[#f4f4f6] font-sans max-w-6xl mx-auto w-full">
      <WelcomeToast />

      {/* Asymmetric Split Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-2 pb-4">
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#a1a6b3] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#a3e635]" aria-hidden="true" />
            <span>8 languages · 555 interactive lessons · Tamil &amp; English</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-[#f4f4f6] mb-4">
            Write code that runs, laugh when it breaks
          </h1>
          <p className="text-base sm:text-lg text-[#a1a6b3] leading-relaxed max-w-xl mb-6">
            Interactive lessons, real test-case problems, and live coding battles—running directly in your browser with zero setup.
          </p>

          <ResumeLearningBanner />

          <div className="flex flex-wrap items-center gap-3 mt-2">
            <Link
              href="/learn"
              className="bg-[#a3e635] hover:opacity-90 text-[#0c0d10] font-semibold py-2.5 px-5 rounded-lg transition-opacity text-sm"
            >
              Start learning
            </Link>
            <Link
              href="/problems"
              className="bg-[#13151a] hover:bg-[#191c23] border border-white/[0.14] text-[#f4f4f6] font-medium py-2.5 px-5 rounded-lg transition-colors text-sm"
            >
              Browse problems
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-mono text-[#6c7280]">
            <span>Free · No signup required</span>
            <a
              href="https://www.instagram.com/code_lol_official?bqrl=d3hzdGYzYW92c3hq"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#a1a6b3] hover:text-[#f4f4f6] transition-colors"
            >
              @code_lol_official
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <HeroCodePreview />
        </div>
      </section>

      {/* Progress & Daily Humor */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
        <HomeProgressHub
          initialStreak={currentStreak}
          initialProblemsCompleted={problemsCompleted}
        />
        <DailyJokeCard initialJoke={joke} />
      </div>

      {/* Modes Grid (3x2) */}
      <section className="w-full pb-12">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-xl font-semibold tracking-tight text-[#f4f4f6]">
            Choose a mode
          </h2>
          <span className="text-xs font-mono text-[#6c7280]">6 workspaces</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link href="/learn" className="group bg-[#13151a] border border-white/[0.08] hover:bg-[#191c23] hover:border-white/[0.14] rounded-xl p-5 transition-colors flex flex-col gap-2">
            <div className="flex items-center justify-between mb-1">
              <BookOpen size={18} strokeWidth={1.5} className="text-[#a1a6b3] group-hover:text-[#a3e635] transition-colors" aria-hidden="true" />
              <span className="text-[11px] font-mono text-[#6c7280]">555 lessons</span>
            </div>
            <h3 className="text-base font-semibold text-[#f4f4f6]">Learn</h3>
            <p className="text-sm text-[#a1a6b3] leading-relaxed">Structured chapters with English and Tamil/Tanglish explanations.</p>
          </Link>

          <Link href="/practice" className="group bg-[#13151a] border border-white/[0.08] hover:bg-[#191c23] hover:border-white/[0.14] rounded-xl p-5 transition-colors flex flex-col gap-2">
            <div className="flex items-center justify-between mb-1">
              <PenLine size={18} strokeWidth={1.5} className="text-[#a1a6b3] group-hover:text-[#a3e635] transition-colors" aria-hidden="true" />
              <span className="text-[11px] font-mono text-[#6c7280]">Templates</span>
            </div>
            <h3 className="text-base font-semibold text-[#f4f4f6]">Practice</h3>
            <p className="text-sm text-[#a1a6b3] leading-relaxed">Reinforce every Learn concept with starter templates and hints.</p>
          </Link>

          <Link href="/problems" className="group bg-[#13151a] border border-white/[0.08] hover:bg-[#191c23] hover:border-white/[0.14] rounded-xl p-5 transition-colors flex flex-col gap-2">
            <div className="flex items-center justify-between mb-1">
              <Code2 size={18} strokeWidth={1.5} className="text-[#a1a6b3] group-hover:text-[#a3e635] transition-colors" aria-hidden="true" />
              <span className="text-[11px] font-mono text-[#6c7280]">Test cases</span>
            </div>
            <h3 className="text-base font-semibold text-[#f4f4f6]">DSA &amp; SQL Problems</h3>
            <p className="text-sm text-[#a1a6b3] leading-relaxed">Algorithmic challenges and SQL queries verified against test cases.</p>
          </Link>

          <Link href="/battle" className="group bg-[#13151a] border border-white/[0.08] hover:bg-[#191c23] hover:border-white/[0.14] rounded-xl p-5 transition-colors flex flex-col gap-2">
            <div className="flex items-center justify-between mb-1">
              <Swords size={18} strokeWidth={1.5} className="text-[#a1a6b3] group-hover:text-[#a3e635] transition-colors" aria-hidden="true" />
              <span className="text-[11px] font-mono text-[#6c7280]">2–4 players</span>
            </div>
            <h3 className="text-base font-semibold text-[#f4f4f6]">Battle</h3>
            <p className="text-sm text-[#a1a6b3] leading-relaxed">Real-time multiplayer coding rooms with live progress tracking.</p>
          </Link>

          <Link href="/leaderboard" className="group bg-[#13151a] border border-white/[0.08] hover:bg-[#191c23] hover:border-white/[0.14] rounded-xl p-5 transition-colors flex flex-col gap-2">
            <div className="flex items-center justify-between mb-1">
              <Trophy size={18} strokeWidth={1.5} className="text-[#a1a6b3] group-hover:text-[#a3e635] transition-colors" aria-hidden="true" />
              <span className="text-[11px] font-mono text-[#6c7280]">Global</span>
            </div>
            <h3 className="text-base font-semibold text-[#f4f4f6]">Ranks</h3>
            <p className="text-sm text-[#a1a6b3] leading-relaxed">Compare completed problems and streaks on global leaderboards.</p>
          </Link>

          <Link href="/playground" className="group bg-[#13151a] border border-white/[0.08] hover:bg-[#191c23] hover:border-white/[0.14] rounded-xl p-5 transition-colors flex flex-col gap-2">
            <div className="flex items-center justify-between mb-1">
              <Terminal size={18} strokeWidth={1.5} className="text-[#a1a6b3] group-hover:text-[#a3e635] transition-colors" aria-hidden="true" />
              <span className="text-[11px] font-mono text-[#6c7280]">Sandbox</span>
            </div>
            <h3 className="text-base font-semibold text-[#f4f4f6]">Playground</h3>
            <p className="text-sm text-[#a1a6b3] leading-relaxed">Free-form editor for quick experiments across all 8 languages.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
