// agent-notes: { ctx: "Server Component for Practice from Learn (/practice), prefetching user completions and library progress", deps: ["@/lib/supabase/server", "@/lib/problems", "../problems/ProblemsDashboardClient"], state: "active", last: "antigravity@2026-12-10" }
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { resolveActiveLanguage } from "@/lib/problems";
import ProblemsDashboardClient from "../problems/ProblemsDashboardClient";
import { Suspense } from "react";
import Loading from "../problems/loading";

interface PageProps {
  searchParams?: Promise<{ lang?: string; language?: string }>;
}

export const metadata = {
  title: "Practice from Learn | CodeLOL",
  description:
    "Practice every concept you learned across Python, JavaScript, C, C++, and Java with starter templates and test cases.",
};

export default async function PracticeFromLearnPage({ searchParams }: PageProps) {
  const supabase = await createClient();

  const resolvedParams = searchParams ? await searchParams : {};
  const requestedLang = resolvedParams.lang || resolvedParams.language;
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get("learning_language")?.value || null;

  let completedProblems: string[] = [];
  let learnedTopics: string[] = [];
  let userLearningLang: string | null = null;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const [profileRes, probRes, progRes] = await Promise.all([
      supabase.from("profiles").select("learning_language").eq("id", user.id).single(),
      supabase.from("problem_completions").select("problem_id").eq("user_id", user.id),
      supabase.from("library_progress").select("item_id").eq("user_id", user.id).eq("learned", true),
    ]);

    if (profileRes.data?.learning_language) {
      userLearningLang = profileRes.data.learning_language;
    }
    if (probRes.data) {
      completedProblems = probRes.data.map((row) => row.problem_id);
    }
    if (progRes.data) {
      learnedTopics = progRes.data.map((row) => row.item_id);
    }
  }

  const effectiveLang = resolveActiveLanguage(requestedLang, userLearningLang, cookieLang);

  return (
    <Suspense fallback={<Loading />}>
      <ProblemsDashboardClient
        initialLanguage={effectiveLang}
        initialCompletedProblems={completedProblems}
        initialLearnedTopics={learnedTopics}
        hideLanguageSelector
      />
    </Suspense>
  );
}
