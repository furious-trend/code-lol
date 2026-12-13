'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';

export function HeroCodePreview() {
  const [status, setStatus] = useState<'idle' | 'running' | 'done'>('done');
  const [durationMs, setDurationMs] = useState(12);

  const handleRun = () => {
    setStatus('running');
    const t0 = performance.now();
    setTimeout(() => {
      setDurationMs(Math.max(4, Math.round(performance.now() - t0)));
      setStatus('done');
    }, 120);
  };

  return (
    <div className="bg-[#13151a] border border-white/[0.14] rounded-2xl overflow-hidden">
      <div className="h-10 px-4 border-b border-white/[0.08] flex items-center justify-between font-mono text-xs text-[#a1a6b3]">
        <span>main.rs</span>
        <button
          type="button"
          onClick={handleRun}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[#f4f4f6] hover:bg-[#191c23] transition-colors cursor-pointer"
        >
          <Play size={12} strokeWidth={1.5} aria-hidden="true" />
          <span>Run</span>
          <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-[#191c23] border border-white/[0.14] text-[#a1a6b3]">
            ⌘↵
          </kbd>
        </button>
      </div>

      <pre className="p-5 font-mono text-[13px] leading-7 text-zinc-200 overflow-x-auto">
        <code>
          <span className="text-[#a3e635]">fn</span> main() {'{\n'}
          {'    '}<span className="text-[#a3e635]">let</span> langs = vec![
          <span className="text-amber-300">&quot;Python&quot;</span>,{' '}
          <span className="text-amber-300">&quot;TypeScript&quot;</span>,{' '}
          <span className="text-amber-300">&quot;Rust&quot;</span>];{'\n'}
          {'    '}<span className="text-[#a3e635]">for</span> lang{' '}
          <span className="text-[#a3e635]">in</span> langs.iter() {'{\n'}
          {'        '}println!(<span className="text-amber-300">&quot;Ready: {'{}'}&quot;</span>, lang);{'\n'}
          {'    }'}{'\n'}
          {'}'}
        </code>
      </pre>

      <div className="border-t border-white/[0.08] bg-[#0e1014] px-5 py-3.5 font-mono text-xs flex items-center justify-between gap-4">
        <span className={status === 'running' ? 'text-[#a1a6b3]' : 'text-[#22c55e]'}>
          {status === 'running'
            ? 'Running...'
            : 'Ready: Python · Ready: TypeScript · Ready: Rust'}
        </span>
        <span className="text-[#6c7280] tabular-nums shrink-0">{durationMs} ms</span>
      </div>
    </div>
  );
}
