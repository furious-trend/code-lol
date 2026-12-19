// agent-notes: { ctx: "Skill tree of unlockable lessons grouped by tier with progress states and tooltips", deps: ["@/lib/lessons", "lucide-react"], state: "active", last: "sato@2026-12-20" }
'use client';
import { Lock } from 'lucide-react';
import { allLessons } from '@/lib/lessons';

export default function SkillTreeView({
  currentLevel,
  onSelectLevel,
}: {
  currentLevel: number;
  onSelectLevel: (level: number) => void;
}) {
  const tiers = ['Beginner', 'Intermediate', 'Expert', 'Interview'];
  const groupedLessons = tiers
    .map((tier) => ({
      tier,
      lessons: allLessons.filter((l) => l.tier === tier),
    }))
    .filter((g) => g.lessons.length > 0);

  const getTierColor = (tier: string, isUnlocked: boolean) => {
    if (!isUnlocked) return 'border-line bg-surface text-faint';
    switch (tier) {
      case 'Beginner':
        return 'border-success/40 bg-success/10 text-success';
      case 'Intermediate':
        return 'border-accent-strong/40 bg-accent-soft text-accent-strong';
      case 'Expert':
        return 'border-warning/40 bg-warning/10 text-warning';
      case 'Interview':
        return 'border-danger/40 bg-danger/10 text-danger';
      default:
        return 'border-line-strong bg-surface text-foreground';
    }
  };

  return (
    <div className="custom-scrollbar flex-1 overflow-y-auto p-4 sm:p-8">
      <div className="mx-auto max-w-4xl space-y-16 pb-24 sm:space-y-24 sm:pb-32">
        {groupedLessons.map((group) => (
          <div key={group.tier} className="relative">
            {/* Tier Header */}
            <div className="sticky top-0 z-10 mb-8 border-b border-line bg-background/95 py-4 text-center backdrop-blur-md">
              <h2 className="font-display text-section font-semibold text-foreground">
                {group.tier}
              </h2>
            </div>

            <div className="relative z-0 flex flex-wrap justify-center gap-4 sm:gap-6">
              {group.lessons.map((lesson) => {
                const lessonLevel = allLessons.findIndex((l) => l.id === lesson.id) + 1;
                const isCompleted = lessonLevel < currentLevel;
                const isCurrent = lessonLevel === currentLevel;
                const isUnlocked = lessonLevel <= currentLevel;
                // Add emphasis to the very next locked level
                const isNextLocked = lessonLevel === currentLevel + 1;

                return (
                  <div key={lesson.id} className="group relative">
                    <button
                      type="button"
                      disabled={!isUnlocked}
                      onClick={() => onSelectLevel(lessonLevel)}
                      aria-label={
                        isUnlocked ? `Level ${lessonLevel}: ${lesson.title}` : `Level ${lessonLevel} locked`
                      }
                      className={`focus-ring flex h-20 w-20 flex-col items-center justify-center gap-1.5 rounded-card border-2 transition-all sm:h-24 sm:w-24 ${getTierColor(
                        group.tier,
                        isUnlocked
                      )} ${isCurrent ? 'z-10 scale-110 border-accent-strong shadow-card' : ''} ${
                        isCompleted ? 'cursor-pointer opacity-80 hover:scale-105' : ''
                      } ${!isUnlocked ? 'cursor-not-allowed opacity-40' : ''}`}
                    >
                      <span className="flex h-8 items-center justify-center text-section" aria-hidden="true">
                        {isUnlocked ? lesson.sticker : <Lock size={16} />}
                      </span>
                      <span className="text-small font-semibold">{lessonLevel}</span>
                    </button>

                    {/* Tooltip on hover */}
                    <div className="pointer-events-none absolute -bottom-2 left-1/2 z-50 hidden w-48 -translate-x-1/2 translate-y-full rounded-control border border-line bg-surface p-3 shadow-pop opacity-0 transition-opacity group-hover:opacity-100 sm:block">
                      <p className="mb-1 text-small font-semibold text-foreground">
                        {isUnlocked ? lesson.title : 'Mystery Lesson'}
                      </p>
                      {isNextLocked && (
                        <p className="text-label text-accent-strong">
                          Sneak peek: the concept that trips up half of beginners.
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
