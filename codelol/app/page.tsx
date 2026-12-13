// agent-notes: { ctx: "Home page with split hero, logo, Humor mode toggle, and Bento workspace grid", deps: ["@/lib/supabase/server", "@/lib/jokes", "@/components/HomeHeroClient", "@/components/HomeProgressHub", "@/components/DailyJokeCard"], state: "active", last: "antigravity@2026-12-13" }
import Link from "next/link";
import { BookOpen, PenLine, Code2, Swords, Trophy, Terminal } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getJokeOfTheDay } from "@/lib/jokes";
import { WelcomeToast } from "@/components/WelcomeToast";
import { DailyJokeCard } from "@/components/DailyJokeCard";
import { ResumeLearningBanner } from "@/components/ResumeLearningBanner";
import { HomeProgressHub } from "@/components/HomeProgressHub";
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
    <div className="flex flex-col min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-8 py-8 sm:py-10 gap-10 text-[#f4f4f6] font-sans max-w-6xl mx-auto w-full relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none noise-grain z-0" aria-hidden="true" />
      <WelcomeToast />

      {/* Split Hero with Logo, Humor Toggle & Interactive Runner */}
      <HomeHeroClient resumeBanner={<ResumeLearningBanner />} />

      {/* Asymmetric Bento Grid */}
      <section className="w-full pb-12 z-10">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-xl font-bold tracking-tight text-[#f4f4f6]">
            Explore workspaces
          </h2>
          <span className="text-xs font-mono text-[#6c7280]">Bento view</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-3.5">
          {/* Learn Tracks: Large col-span-4 */}
          <Link
            href="/learn"
            className="md:col-span-4 group bg-[#13151a] border border-white/[0.08] hover:border-[#a855f7]/35 hover:bg-[#191c23] rounded-2xl p-5 transition-colors flex flex-col justify-between gap-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BookOpen size={18} strokeWidth={1.75} className="text-[#a855f7]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#f4f4f6]">Learn</h3>
              </div>
              <span className="text-[11px] font-mono text-[#a1a6b3] tabular-nums">555 lessons</span>
            </div>
            <p className="text-sm text-[#a1a6b3] leading-relaxed">
              Structured chapters across Python, JS, TypeScript, Rust, C, C++, Java, and SQL with English &amp; Tamil explanations.
            </p>
            <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-[#a1a6b3]">
              {['Python', 'TypeScript', 'Rust', 'Java', 'C++', 'SQL'].map((l) => (
                <span key={l} className="px-2 py-0.5 rounded bg-[#0e1014] border border-white/[0.08]">
                  {l}
                </span>
              ))}
            </div>
          </Link>

          {/* Battle Arena: col-span-2 */}
          <Link
            href="/battle"
            className="md:col-span-2 group bg-[#13151a] border border-white/[0.08] hover:border-[#a855f7]/35 hover:bg-[#191c23] rounded-2xl p-5 transition-colors flex flex-col justify-between gap-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          >
            <div className="flex items-center justify-between">
              <Swords size={18} strokeWidth={1.75} className="text-[#a855f7]" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#a855f7]/15 border border-[#a855f7]/30 text-[#d8b4fe] font-mono text-[10px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                2–4P LIVE
              </span>
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#f4f4f6] mb-1">Battle Arena</h3>
              <p className="text-xs text-[#a1a6b3] leading-relaxed">
                Real-time multiplayer coding showdowns with live test progress.
              </p>
            </div>
          </Link>

          {/* 700+ Problems: col-span-2 */}
          <Link
            href="/problems"
            className="md:col-span-2 group bg-[#13151a] border border-white/[0.08] hover:border-[#a855f7]/35 hover:bg-[#191c23] rounded-2xl p-5 transition-colors flex flex-col justify-between gap-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          >
            <div className="flex items-center justify-between">
              <Code2 size={18} strokeWidth={1.75} className="text-[#a855f7]" aria-hidden="true" />
              <span className="text-[11px] font-mono text-[#6c7280] tabular-nums">700+</span>
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#f4f4f6] mb-1">DSA &amp; SQL Problems</h3>
              <div className="flex items-center gap-1.5 mt-2 font-mono text-[10px]">
                <span className="px-2 py-0.5 rounded bg-[#22c55e]/15 text-[#22c55e]">Easy</span>
                <span className="px-2 py-0.5 rounded bg-[#f59e0b]/15 text-[#f59e0b]">Medium</span>
                <span className="px-2 py-0.5 rounded bg-[#ef4444]/15 text-[#ef4444]">Hard</span>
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

          {/* Practice, Ranks, Playground compact row */}
          <Link
            href="/practice"
            className="md:col-span-2 group bg-[#13151a] border border-white/[0.08] hover:border-[#a855f7]/35 hover:bg-[#191c23] rounded-2xl p-5 transition-colors flex flex-col gap-2"
          >
            <div className="flex items-center justify-between">
              <PenLine size={17} strokeWidth={1.75} className="text-[#a1a6b3] group-hover:text-[#a855f7] transition-colors" aria-hidden="true" />
              <span className="text-[11px] font-mono text-[#6c7280]">Templates</span>
            </div>
            <h3 className="text-sm font-semibold text-[#f4f4f6]">Practice</h3>
            <p className="text-xs text-[#a1a6b3]">Reinforce every Learn concept with starter templates.</p>
          </Link>

          <Link
            href="/leaderboard"
            className="md:col-span-2 group bg-[#13151a] border border-white/[0.08] hover:border-[#a855f7]/35 hover:bg-[#191c23] rounded-2xl p-5 transition-colors flex flex-col gap-2"
          >
            <div className="flex items-center justify-between">
              <Trophy size={17} strokeWidth={1.75} className="text-[#a1a6b3] group-hover:text-[#a855f7] transition-colors" aria-hidden="true" />
              <span className="text-[11px] font-mono text-[#6c7280]">Global</span>
            </div>
            <h3 className="text-sm font-semibold text-[#f4f4f6]">Ranks</h3>
            <p className="text-xs text-[#a1a6b3]">Compare completed problems and streaks globally.</p>
          </Link>

          <Link
            href="/playground"
            className="md:col-span-2 group bg-[#13151a] border border-white/[0.08] hover:border-[#a855f7]/35 hover:bg-[#191c23] rounded-2xl p-5 transition-colors flex flex-col gap-2"
          >
            <div className="flex items-center justify-between">
              <Terminal size={17} strokeWidth={1.75} className="text-[#a1a6b3] group-hover:text-[#a855f7] transition-colors" aria-hidden="true" />
              <span className="text-[11px] font-mono text-[#6c7280]">Sandbox</span>
            </div>
            <h3 className="text-sm font-semibold text-[#f4f4f6]">Playground</h3>
            <p className="text-xs text-[#a1a6b3]">Free-form editor for quick experiments.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
