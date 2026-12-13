'use client';

interface MobileSymbolBarProps {
  onInsert: (symbol: string) => void;
}

const SYMBOLS = ['{', '}', '(', ')', '[', ']', ';', '"', '=', 'Tab'] as const;

export function MobileSymbolBar({ onInsert }: MobileSymbolBarProps) {
  return (
    <div
      className="lg:hidden flex items-center gap-1.5 overflow-x-auto no-scrollbar px-2 py-1.5 bg-[#0e1014] border-t border-white/[0.08]"
      aria-label="Quick code symbols"
    >
      {SYMBOLS.map((sym) => (
        <button
          key={sym}
          type="button"
          onClick={() => onInsert(sym === 'Tab' ? '  ' : sym)}
          className="shrink-0 min-w-[36px] min-h-[36px] px-2.5 rounded-md bg-[#191c23] hover:bg-[#232732] active:scale-95 border border-white/[0.10] font-mono text-xs font-semibold text-[#f4f4f6] transition-transform cursor-pointer"
        >
          {sym}
        </button>
      ))}
    </div>
  );
}
