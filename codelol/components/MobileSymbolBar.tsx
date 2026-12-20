// agent-notes: { ctx: "Mobile quick-insert code symbol bar for the problem editor", deps: [], state: "active", last: "sato@2026-12-20" }
'use client';

interface MobileSymbolBarProps {
  onInsert: (symbol: string) => void;
}

const SYMBOLS = ['{', '}', '(', ')', '[', ']', ';', '"', '=', 'Tab'] as const;

export function MobileSymbolBar({ onInsert }: MobileSymbolBarProps) {
  return (
    <div
      className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-line bg-surface px-2 py-1.5 lg:hidden"
      aria-label="Quick code symbols"
    >
      {SYMBOLS.map((sym) => (
        <button
          key={sym}
          type="button"
          onClick={() => onInsert(sym === 'Tab' ? '  ' : sym)}
          className="focus-ring min-h-11 min-w-[44px] shrink-0 rounded-control border border-line bg-surface-raised px-2.5 font-mono text-small font-semibold text-foreground transition-colors hover:border-line-strong active:translate-y-px"
        >
          {sym}
        </button>
      ))}
    </div>
  );
}
