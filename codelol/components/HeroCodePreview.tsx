'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Flame } from 'lucide-react';

type DemoLang = 'js' | 'python' | 'rust';

const SNIPPETS: Record<
  DemoLang,
  {
    file: string;
    label: string;
    code: string;
    output: string;
    roastGeneral: string;
    roastTamil: string;
  }
> = {
  js: {
    file: 'app.js',
    label: 'JS',
    code: `function solve(nums) {\n  return nums.map(n => n * 2);\n}\nconsole.log(solve([1, 2, 3]));`,
    output: '[2, 4, 6]',
    roastGeneral: 'Clean array map—your CPU barely even woke up.',
    roastTamil: 'Semma clean map() da—CPU kooda tension illama run panniduchu!',
  },
  python: {
    file: 'main.py',
    label: 'Python',
    code: `langs = ["Python", "TypeScript", "Rust"]\nfor lang in langs:\n    print(f"Ready: {lang}")`,
    output: 'Ready: Python · Ready: TypeScript · Ready: Rust',
    roastGeneral: 'Zero semicolons, maximum vibes. Indentation police approved.',
    roastTamil: 'Semicolon illa, space mattum sariya irukku—Python sir happy!',
  },
  rust: {
    file: 'main.rs',
    label: 'Rust',
    code: `fn main() {\n    let score = 100;\n    println!("Zero nulls: {}", score);\n}`,
    output: 'Zero nulls: 100',
    roastGeneral: 'The borrow checker let you live today. Celebrate.',
    roastTamil: 'Borrow checker sandai podama compile aagiduchu—Thalaiva mode!',
  },
};

export function HeroCodePreview({
  humorMode = 'general',
}: {
  humorMode?: 'general' | 'tamil';
}) {
  const [lang, setLang] = useState<DemoLang>('rust');
  const [showRoast, setShowRoast] = useState(true);
  const [isRunning, setIsRunning] = useState(false);

  const current = SNIPPETS[lang];

  const handleRun = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setShowRoast(true);
    }, 150);
  };

  return (
    <div className="bg-[#13151a] border border-white/[0.12] rounded-2xl overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      {/* Terminal Top Bar */}
      <div className="h-11 px-4 border-b border-white/[0.08] flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]/80" />
          </div>
          <span className="font-mono text-xs text-[#6c7280]">{current.file}</span>
        </div>

        <div className="flex items-center gap-1 bg-[#0c0d10] p-1 rounded-lg border border-white/[0.08]">
          {(['js', 'python', 'rust'] as const).map((key) => {
            const active = lang === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setLang(key)}
                className={`px-2.5 py-1 rounded-md font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#a855f7] text-white'
                    : 'text-[#a1a6b3] hover:text-[#f4f4f6]'
                }`}
              >
                {SNIPPETS[key].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Code Body */}
      <pre className="p-5 font-mono text-[13px] leading-7 text-zinc-200 overflow-x-auto bg-[#0e1014]">
        <code>{current.code}</code>
      </pre>

      {/* Run Action Strip */}
      <div className="px-4 py-3 border-t border-white/[0.08] bg-[#13151a] flex items-center justify-between gap-3">
        <span className="font-mono text-xs text-[#22c55e] truncate">
          {isRunning ? 'Running...' : current.output}
        </span>
        <button
          type="button"
          onClick={handleRun}
          className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#a855f7] hover:bg-[#9333ea] border-b-[3px] border-[#6b21a8] active:border-b-0 active:translate-y-[2px] text-white text-xs font-semibold transition-all cursor-pointer"
        >
          <Play size={12} strokeWidth={1.75} className="fill-white" aria-hidden="true" />
          <span>Run &amp; Get Roasted</span>
        </button>
      </div>

      {/* Slide-up Roast Preview */}
      <AnimatePresence mode="wait">
        {showRoast && (
          <motion.div
            key={`${lang}-${humorMode}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="px-4 py-3 border-t border-white/[0.08] bg-[#191c23] flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#a855f7]/15 border border-[#a855f7]/30 text-[#d8b4fe] font-mono text-[10px] font-semibold uppercase tracking-wider shrink-0">
                <Flame size={11} strokeWidth={1.75} aria-hidden="true" />
                {humorMode === 'tamil' ? 'THALAIVA MODE' : 'CLEAN RUN'}
              </span>
              <p className="text-xs text-[#f4f4f6] truncate">
                {humorMode === 'tamil' ? current.roastTamil : current.roastGeneral}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
