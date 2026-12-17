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
    <div className="flex flex-col min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-8 py-6 sm:py-10 gap-10 text-zinc-50 font-sans max-w-6xl mx-auto w-full relative overflow-x-hidden">
      <WelcomeToast />

      {/* Centered Vibrant Hero */}
      <HomeHeroClient resumeBanner={<ResumeLearningBanner />} />

      {/* Bento Grid */}
      <section className="w-full pb-12 z-10">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-xl font-bold tracking-tight text-zinc-100">
            Where to next?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {/* Learn Tracks: Large col-span-4 */}
          <Link
            href="/learn"
            className="sm:col-span-2 lg:col-span-4 group bg-zinc-900/90 border border-zinc-800 hover:border-violet-500/60 hover:bg-zinc-900 rounded-2xl p-5 transition-colors flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BookOpen size={18} strokeWidth={1.75} className="text-violet-400" aria-hidden="true" />
                <h3 className="text-base font-bold text-zinc-100 group-hover:text-violet-300 transition-colors">Learn</h3>
              </div>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Structured chapters across Python, JS, TypeScript, Rust, C, C++, Java, and SQL with English &amp; Tamil explanations.
            </p>
            <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-zinc-300">
              {['Python', 'TypeScript', 'Rust', 'Java', 'C++', 'SQL'].map((l) => (
                <span key={l} className="px-2.5 py-0.5 rounded-md bg-zinc-950 border border-zinc-800">
                  {l}
                </span>
              ))}
            </div>
          </Link>

          {/* Battle Arena: col-span-2 */}
          <Link
            href="/battle"
            className="sm:col-span-1 lg:col-span-2 group bg-zinc-900/90 border border-zinc-800 hover:border-rose-500/60 hover:bg-zinc-900 rounded-2xl p-5 transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <Swords size={18} strokeWidth={1.75} className="text-rose-400" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 font-mono text-[10px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                2–4P LIVE
              </span>
            </div>
            <div>
              <h3 className="text-base font-bold text-zinc-100 group-hover:text-rose-300 transition-colors mb-1">Battle Arena</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Real-time multiplayer coding showdowns with live test progress.
              </p>
            </div>
          </Link>

          {/* 700+ Problems: col-span-2 */}
          <Link
            href="/problems"
            className="sm:col-span-1 lg:col-span-2 group bg-zinc-900/90 border border-zinc-800 hover:border-cyan-500/60 hover:bg-zinc-900 rounded-2xl p-5 transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <Code2 size={18} strokeWidth={1.75} className="text-cyan-400" aria-hidden="true" />
              <span className="text-xs font-mono text-cyan-300/80 tabular-nums">700+</span>
            </div>
            <div>
              <h3 className="text-base font-bold text-zinc-100 group-hover:text-cyan-300 transition-colors mb-1">DSA &amp; SQL Problems</h3>
              <div className="flex items-center gap-1.5 mt-2 font-mono text-[10px]">
                <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">Easy</span>
                <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300">Medium</span>
                <span className="px-2 py-0.5 rounded bg-rose-500/15 text-rose-300">Hard</span>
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
            className="sm:col-span-1 lg:col-span-2 group bg-zinc-900/90 border border-zinc-800 hover:border-sky-500/60 hover:bg-zinc-900 rounded-2xl p-5 transition-colors flex flex-col gap-2"
          >
            <PenLine size={18} strokeWidth={1.75} className="text-sky-400" aria-hidden="true" />
            <h3 className="text-sm font-bold text-zinc-100 group-hover:text-sky-300 transition-colors">Practice</h3>
            <p className="text-xs text-zinc-400">Practice every concept from Learn step by step.</p>
          </Link>

          <Link
            href="/leaderboard"
            className="sm:col-span-1 lg:col-span-2 group bg-zinc-900/90 border border-zinc-800 hover:border-amber-500/60 hover:bg-zinc-900 rounded-2xl p-5 transition-colors flex flex-col gap-2"
          >
            <Trophy size={18} strokeWidth={1.75} className="text-amber-400" aria-hidden="true" />
            <h3 className="text-sm font-bold text-zinc-100 group-hover:text-amber-300 transition-colors">Ranks</h3>
            <p className="text-xs text-zinc-400">Compare completed problems and streaks with coders.</p>
          </Link>

          <Link
            href="/playground"
            className="sm:col-span-1 lg:col-span-2 group bg-zinc-900/90 border border-zinc-800 hover:border-emerald-500/60 hover:bg-zinc-900 rounded-2xl p-5 transition-colors flex flex-col gap-2"
          >
            <Terminal size={18} strokeWidth={1.75} className="text-emerald-400" aria-hidden="true" />
            <h3 className="text-sm font-bold text-zinc-100 group-hover:text-emerald-300 transition-colors">Playground</h3>
            <p className="text-xs text-zinc-400">Experiment freely with code in our interactive editor.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
