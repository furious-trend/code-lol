// agent-notes: { ctx: "Home page with vibrant hero, circular logo, and Bento workspace grid", deps: ["@/lib/supabase/server", "@/lib/jokes", "@/components/HomeHeroClient", "@/components/HomeProgressHub", "@/components/DailyJokeCard"], state: "active", last: "antigravity@2026-12-13" }
import Link from "next/link";
import { BookOpen, PenLine, Code2, Swords, Trophy, Terminal } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getJokeOfTheDay } from "@/lib/jokes";
import { WelcomeToast } from "@/components/WelcomeToast";
import { DailyJokeCard } from "@/components/DailyJokeCard";
import { ResumeLearningBanner } from "@/components/ResumeLearningBanner";
import { HomeProgressHub } from "@/components/HomeProgressHub";
import { getEffectiveStreak } from "@/lib/progress";
import { HomeHeroClient } from "@/components/HomeHeroClient";
import { HomeSectionReveal } from "@/components/HomeShowcaseClient";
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
        .select('current_streak, last_activity_date')
        .eq('id', user.id)
        .single(),
      supabase
        .from('problem_completions')
        .select('problem_id')
        .eq('user_id', user.id),
    ]);

    if (profile) {
      currentStreak = getEffectiveStreak(
        profile.current_streak || 0,
        profile.last_activity_date
      );
    }
    if (Array.isArray(completionRows)) {
      problemsCompleted = completionRows.filter((r: { problem_id?: string }) =>
        r.problem_id ? ARENA_PROBLEM_IDS.has(r.problem_id) : false
      ).length;
    }
  }

  const joke = getJokeOfTheDay();

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-10 py-8 sm:py-12 gap-12 text-[#0D0D0D] font-sans max-w-6xl mx-auto w-full relative overflow-x-hidden">
      <WelcomeToast />

      {/* Massive Editorial Hero */}
      <HomeHeroClient resumeBanner={<ResumeLearningBanner />} />

      {/* Editorial Asymmetric Showcase Grid */}
      <HomeSectionReveal delay={0.1} className="w-full pb-14 z-10">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#0D0D0D]">
            Pick your stage
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
          {/* Learn Tracks: Large col-span-4 */}
          <Link
            href="/learn"
            className="sm:col-span-2 lg:col-span-4 group editorial-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5 hover:bg-[#F7FFE0]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-[#C8FF00] border border-[#0D0D0D] flex items-center justify-center">
                  <BookOpen size={18} strokeWidth={2} className="text-[#0D0D0D]" aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl font-extrabold text-[#0D0D0D]">Learn</h3>
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full border border-[#0D0D0D]/15 bg-[#FAF9F6] text-[#0D0D0D]">
                8 Languages
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed max-w-xl">
              Structured chapters across Python, JS, TypeScript, Rust, C, C++, Java, and SQL with multi-language explanations.
            </p>
            <div className="flex flex-wrap gap-2 font-mono text-xs font-semibold text-[#0D0D0D]">
              {['Python', 'JS', 'TypeScript', 'Rust', 'Java', 'C++', 'C', 'SQL'].map((l) => (
                <span key={l} className="px-3 py-1 rounded-full bg-white border border-[#0D0D0D]/20 group-hover:border-[#0D0D0D] transition-colors">
                  {l}
                </span>
              ))}
            </div>
          </Link>

          {/* Battle Arena: col-span-2 */}
          <Link
            href="/battle"
            className="sm:col-span-1 lg:col-span-2 group editorial-card rounded-3xl p-6 flex flex-col justify-between gap-4 hover:bg-[#FFF0F0]"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-2xl bg-[#FF4D4D] border border-[#0D0D0D] flex items-center justify-center">
                <Swords size={18} strokeWidth={2} className="text-white" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FF4D4D]/12 border border-[#FF4D4D]/40 text-[#0D0D0D] font-mono text-[11px] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#FF4D4D]" />
                2–4P LIVE
              </span>
            </div>
            <div>
              <h3 className="font-display text-xl font-extrabold text-[#0D0D0D] mb-1.5">Battle Arena</h3>
              <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
                Real-time multiplayer coding showdowns with live test progress.
              </p>
            </div>
          </Link>

          {/* 700+ Problems: col-span-2 */}
          <Link
            href="/problems"
            className="sm:col-span-1 lg:col-span-2 group editorial-card rounded-3xl p-6 flex flex-col justify-between gap-4 hover:bg-[#EEF2FF]"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-2xl bg-[#2D5BFF] border border-[#0D0D0D] flex items-center justify-center">
                <Code2 size={18} strokeWidth={2} className="text-white" aria-hidden="true" />
              </span>
              <span className="text-xs font-mono font-bold text-[#2D5BFF] tabular-nums">700+</span>
            </div>
            <div>
              <h3 className="font-display text-xl font-extrabold text-[#0D0D0D] mb-2">DSA &amp; SQL Problems</h3>
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold">
                <span className="px-2.5 py-0.5 rounded-full bg-[#C8FF00] border border-[#0D0D0D]/20 text-[#0D0D0D]">Easy</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFD600] border border-[#0D0D0D]/20 text-[#0D0D0D]">Medium</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FF4D4D] text-white">Hard</span>
              </div>
            </div>
          </Link>

          {/* Streak & Activity: col-span-2 */}
          <HomeProgressHub
            initialStreak={currentStreak}
            initialProblemsCompleted={problemsCompleted}
          />

          {/* Roast & Humor Showcase: col-span-2 */}
          <DailyJokeCard initialJoke={joke} />

          {/* Practice, Ranks, Playground */}
          <Link
            href="/practice"
            className="sm:col-span-1 lg:col-span-2 group editorial-card rounded-3xl p-6 flex flex-col gap-2.5 hover:bg-[#EEF2FF]"
          >
            <PenLine size={18} strokeWidth={2} className="text-[#2D5BFF]" aria-hidden="true" />
            <h3 className="font-display text-lg font-extrabold text-[#0D0D0D]">Practice</h3>
            <p className="text-xs sm:text-sm text-[#52525B]">Practice every concept from Learn step by step.</p>
          </Link>

          <Link
            href="/leaderboard"
            className="sm:col-span-1 lg:col-span-2 group editorial-card rounded-3xl p-6 flex flex-col gap-2.5 hover:bg-[#FFF9E6]"
          >
            <Trophy size={18} strokeWidth={2} className="text-[#0D0D0D]" aria-hidden="true" />
            <h3 className="font-display text-lg font-extrabold text-[#0D0D0D]">Ranks</h3>
            <p className="text-xs sm:text-sm text-[#52525B]">Compare completed problems and streaks with coders.</p>
          </Link>

          <Link
            href="/playground"
            className="sm:col-span-1 lg:col-span-2 group editorial-card rounded-3xl p-6 flex flex-col gap-2.5 hover:bg-[#F7FFE0]"
          >
            <Terminal size={18} strokeWidth={2} className="text-[#0D0D0D]" aria-hidden="true" />
            <h3 className="font-display text-lg font-extrabold text-[#0D0D0D]">Playground</h3>
            <p className="text-xs sm:text-sm text-[#52525B]">Experiment freely with code in our interactive studio.</p>
          </Link>
        </div>
      </HomeSectionReveal>
    </div>
  );
}
