// agent-notes: { ctx: "Home page with Bugsy hero, real progress strip, bento navigation and humor band", deps: ["@/lib/supabase/server", "@/lib/jokes", "@/components/HomeHeroClient", "@/components/HomeProgressHub", "@/components/DailyJokeCard", "@/components/ui/PageShell", "@/components/ui/Card"], state: "active", last: "sato@2026-12-20" }
import Link from "next/link";
import { BookOpen, Code2, PenLine, Swords, Terminal, Trophy } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getJokeOfTheDay } from "@/lib/jokes";
import { WelcomeToast } from "@/components/WelcomeToast";
import { DailyJokeCard } from "@/components/DailyJokeCard";
import { ResumeLearningBanner } from "@/components/ResumeLearningBanner";
import { HomeProgressHub } from "@/components/HomeProgressHub";
import { getEffectiveStreak } from "@/lib/progress";
import { HomeHeroClient } from "@/components/HomeHeroClient";
import { ARENA_PROBLEMS } from "@/lib/practice/arenaProblems";
import { PageShell } from "@/components/ui/PageShell";
import { cardClasses } from "@/components/ui/Card";

const ARENA_PROBLEM_IDS = new Set(ARENA_PROBLEMS.map((p) => p.id));

const DESTINATIONS = [
  {
    href: "/learn",
    title: "Learn",
    description: "Structured chapters across Python, JavaScript, TypeScript, Rust, C, C++, Java, and SQL, with English and regional language explanations.",
    icon: BookOpen,
    emphasized: true,
  },
  {
    href: "/problems",
    title: "Problems",
    description: "Solve DSA and SQL problems with real test cases and instant feedback.",
    icon: Code2,
  },
  {
    href: "/battle",
    title: "Battle",
    description: "Real-time multiplayer coding showdowns with live test progress.",
    icon: Swords,
  },
  {
    href: "/practice",
    title: "Practice",
    description: "Review the concepts you have learned with focused practice.",
    icon: PenLine,
  },
  {
    href: "/leaderboard",
    title: "Leaderboard",
    description: "Compare solved problems and streaks with other coders.",
    icon: Trophy,
  },
  {
    href: "/playground",
    title: "Playground",
    description: "Experiment freely with code in the interactive editor.",
    icon: Terminal,
  },
] as const;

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
    <PageShell variant="default" className="relative flex flex-col gap-8 sm:gap-12">
      <WelcomeToast />

      <HomeHeroClient resumeBanner={<ResumeLearningBanner />} />

      <section aria-label="Where to next?" className="space-y-4">
        <h2 className="font-display text-section font-semibold text-foreground">
          Where to next?
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map(({ href, title, description, icon: Icon, ...rest }) => {
            const emphasized = 'emphasized' in rest && rest.emphasized;
            return (
              <Link
                key={href}
                href={href}
                className={cardClasses({
                  interactive: true,
                  className: `focus-ring group flex flex-col gap-3 p-5 sm:p-6 ${
                    emphasized ? "sm:col-span-2 lg:col-span-1 border-accent-strong/50 bg-surface-raised" : ""
                  }`,
                })}
              >
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-control border border-line bg-background text-muted transition-colors group-hover:text-accent-strong"
                >
                  <Icon size={18} strokeWidth={1.75} />
                </span>
                <div className="space-y-1">
                  <h3 className="font-display text-base font-semibold text-foreground">
                    {title}
                  </h3>
                  <p className="text-small text-muted">{description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-label="Progress and daily humor" className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <HomeProgressHub
            initialStreak={currentStreak}
            initialProblemsCompleted={problemsCompleted}
            totalBankProblems={ARENA_PROBLEMS.length}
          />
        </div>
        <div className="lg:col-span-2">
          <DailyJokeCard initialJoke={joke} />
        </div>
      </section>
    </PageShell>
  );
}
