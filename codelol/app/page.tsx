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
import { TiltCard3D } from "@/components/TiltCard3D";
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
    <div className="flex flex-col min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-10 py-6 sm:py-10 gap-14 text-[#F5F2EB] font-sans max-w-6xl mx-auto w-full relative overflow-x-hidden">
      <WelcomeToast />

      {/* Opening Scene: Atmospheric Hero */}
      <HomeHeroClient resumeBanner={<ResumeLearningBanner />} />

      {/* Act II: Smoked-Glass Theater Showcase Grid */}
      <HomeSectionReveal delay={0.1} className="w-full pb-16 z-10">
        <div className="flex flex-col gap-1.5 mb-6">
          <span className="credit-label">SCENE 02 // THE STAGES</span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#F5F2EB]">
            Where to next?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {/* Learn Tracks: Large col-span-4 */}
          <Link href="/learn" className="sm:col-span-2 lg:col-span-4 block">
            <TiltCard3D className="h-full p-6 flex flex-col justify-between gap-4 hover:border-[#E5B84B]/40" glowColor="rgba(229, 184, 75, 0.16)">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <BookOpen size={18} strokeWidth={1.75} className="text-[#E5B84B]" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-[#F5F2EB] group-hover:text-[#E5B84B] transition-colors">Learn</h3>
                </div>
                <span className="credit-label">8 LANGUAGES</span>
              </div>
              <p className="text-sm text-[#8E8E93] leading-relaxed">
                Structured chapters across Python, JS, TypeScript, Rust, C, C++, Java, and SQL with English &amp; Tamil explanations.
              </p>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-[#F5F2EB]">
                {['Python', 'TypeScript', 'Rust', 'Java', 'C++', 'SQL'].map((l) => (
                  <span key={l} className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08]">
                    {l}
                  </span>
                ))}
              </div>
            </TiltCard3D>
          </Link>

          {/* Battle Arena: col-span-2 */}
          <Link href="/battle" className="sm:col-span-1 lg:col-span-2 block">
            <TiltCard3D className="h-full p-6 flex flex-col justify-between gap-3 hover:border-[#FF2E3B]/50" glowColor="rgba(255, 46, 59, 0.18)">
              <div className="flex items-center justify-between">
                <Swords size={18} strokeWidth={1.75} className="text-[#FF2E3B]" aria-hidden="true" />
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FF2E3B]/15 border border-[#FF2E3B]/40 text-[#F5F2EB] font-mono text-[10px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E3B] animate-pulse" />
                  2–4P LIVE
                </span>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#F5F2EB] group-hover:text-[#FF2E3B] transition-colors mb-1">Battle Arena</h3>
                <p className="text-xs text-[#8E8E93] leading-relaxed">
                  Real-time multiplayer coding showdowns with live test progress.
                </p>
              </div>
            </TiltCard3D>
          </Link>

          {/* 700+ Problems: col-span-2 */}
          <Link href="/problems" className="sm:col-span-1 lg:col-span-2 block">
            <TiltCard3D className="h-full p-6 flex flex-col justify-between gap-3 hover:border-[#6366F1]/50" glowColor="rgba(99, 102, 241, 0.18)">
              <div className="flex items-center justify-between">
                <Code2 size={18} strokeWidth={1.75} className="text-[#6366F1]" aria-hidden="true" />
                <span className="text-xs font-mono text-[#E5B84B] tabular-nums">700+</span>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#F5F2EB] group-hover:text-[#6366F1] transition-colors mb-1">DSA &amp; SQL Problems</h3>
                <div className="flex items-center gap-1.5 mt-2 font-mono text-[10px]">
                  <span className="px-2 py-0.5 rounded-full bg-[#E5B84B]/15 text-[#E5B84B]">Easy</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#6366F1]/15 text-[#818CF8]">Medium</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#FF2E3B]/15 text-[#FF2E3B]">Hard</span>
                </div>
              </div>
            </TiltCard3D>
          </Link>

          {/* Streak & Activity: col-span-2 */}
          <HomeProgressHub
            initialStreak={currentStreak}
            initialProblemsCompleted={problemsCompleted}
          />

          {/* Roast & Humor Showcase: col-span-2 */}
          <DailyJokeCard initialJoke={joke} />

          {/* Practice, Ranks, Playground */}
          <Link href="/practice" className="sm:col-span-1 lg:col-span-2 block">
            <TiltCard3D className="h-full p-6 flex flex-col gap-2 hover:border-[#6366F1]/45" glowColor="rgba(99, 102, 241, 0.16)">
              <PenLine size={18} strokeWidth={1.75} className="text-[#6366F1]" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-[#F5F2EB] group-hover:text-[#818CF8] transition-colors">Practice</h3>
              <p className="text-xs text-[#8E8E93]">Practice every concept from Learn step by step.</p>
            </TiltCard3D>
          </Link>

          <Link href="/leaderboard" className="sm:col-span-1 lg:col-span-2 block">
            <TiltCard3D className="h-full p-6 flex flex-col gap-2 hover:border-[#E5B84B]/45" glowColor="rgba(229, 184, 75, 0.16)">
              <Trophy size={18} strokeWidth={1.75} className="text-[#E5B84B]" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-[#F5F2EB] group-hover:text-[#E5B84B] transition-colors">Ranks</h3>
              <p className="text-xs text-[#8E8E93]">Compare completed problems and streaks with coders.</p>
            </TiltCard3D>
          </Link>

          <Link href="/playground" className="sm:col-span-1 lg:col-span-2 block">
            <TiltCard3D className="h-full p-6 flex flex-col gap-2 hover:border-[#F5F2EB]/30" glowColor="rgba(245, 242, 235, 0.12)">
              <Terminal size={18} strokeWidth={1.75} className="text-[#F5F2EB]" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-[#F5F2EB] group-hover:text-[#E5B84B] transition-colors">Playground</h3>
              <p className="text-xs text-[#8E8E93]">Experiment freely with code in our screening room.</p>
            </TiltCard3D>
          </Link>
        </div>
      </HomeSectionReveal>
    </div>
  );
}
