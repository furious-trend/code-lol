'use client';

export function AmbientJoke() {
  return (
    <footer className="w-full border-t border-zinc-900 bg-zinc-950/50 py-3 px-4 mt-auto z-10">
      <div className="max-w-6xl mx-auto flex items-center justify-center sm:justify-end gap-2 text-center">
        <a
          href="https://www.instagram.com/code_lol_official?bqrl=d3hzdGYzYW92c3hq"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-400 hover:text-pink-300 transition-colors shrink-0"
          aria-label="Follow CodeLOL on Instagram (@code_lol_official)"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </svg>
          <span>@code_lol_official</span>
        </a>
      </div>
    </footer>
  );
}
