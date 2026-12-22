// agent-notes: { ctx: "UI tests for Playground draft persistence and beginner tip non-overlapping layout", deps: ["../app/playground/page", "@/lib/executor"], state: "active", last: "sato@2026-12-20" }
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import PlaygroundPage from '../app/playground/page';
import * as runCodeModule from '@/lib/runCode';

vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock('@monaco-editor/react', () => ({
  default: ({ value, onChange }: { value: string; onChange: (val: string) => void }) => (
    <textarea
      data-testid="monaco-mock"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  ),
  loader: {},
}));

const MOTION_PROPS = new Set(['whileHover', 'whileTap', 'transition', 'initial', 'animate', 'exit']);

vi.mock('framer-motion', () => {
  const React = require('react');
  const motion = new Proxy(
    {},
    {
      get: (_t: unknown, tag: string) =>
        ({ children, ...props }: Record<string, unknown>) => {
          const domProps = Object.fromEntries(
            Object.entries(props).filter(([key]) => !MOTION_PROPS.has(key))
          );
          return React.createElement(tag, domProps, children);
        },
    }
  );
  return { motion, AnimatePresence: ({ children }: { children: unknown }) => children };
});

vi.mock('@/lib/supabase/client', () => ({
  createClient: () => ({
    auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
    from: () => ({
      select: () => ({
        eq: () => ({
          single: vi.fn().mockResolvedValue({ data: null }),
        }),
      }),
    }),
  }),
}));

vi.mock('@/hooks/useMemeSound', () => ({
  useMemeSound: () => ({ playMemeSound: vi.fn() }),
}));

vi.mock('@/hooks/useRoast', () => ({
  useRoast: () => ({
    isRoasting: false,
    roastStatus: '',
    roastData: null,
    roastError: 'Simulated roast error',
    handleRoast: vi.fn(),
    clearRoast: vi.fn(),
  }),
}));

vi.mock('@/lib/runCode', () => ({
  runCode: vi.fn(),
  normalizeOutput: (s: string) => s.replace(/\r\n/g, '\n').trim(),
}));

describe('PlaygroundPage fixes', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('ignores saved localStorage drafts and uses simple top-level starter code', async () => {
    localStorage.setItem('guest_lang', 'python');
    localStorage.setItem('draft_playground_python', 'print("old draft")');
    localStorage.setItem('codelol:playground:draft:python', 'print("old draft 2")');

    render(<PlaygroundPage />);

    await waitFor(() => {
      const editor = screen.getByTestId('monaco-mock') as HTMLTextAreaElement;
      expect(editor.value.trim()).toBe('print("Hello, CodeLOL!")');
      expect(editor.value).not.toContain('def solve');
    });

    const editor = screen.getByTestId('monaco-mock') as HTMLTextAreaElement;
    fireEvent.change(editor, { target: { value: 'print(123)' } });
    expect(localStorage.getItem('codelol:playground:draft:python')).toBe('print("old draft 2")');
  });

  it('renders Beginner Tip outside the absolute roast status overlay container so errors never overlap tips', async () => {
    (runCodeModule.runCode as any).mockResolvedValueOnce({
      stdout: '',
      stderr: 'ReferenceError: myVar is not defined',
      exitCode: 1,
      runtimeMs: 4,
      engine: 'browser',
    });

    render(<PlaygroundPage />);
    expect(screen.queryByRole('button', { name: /Roast me/i })).toBeNull();
    const runBtn = screen.getByRole('button', { name: /^Run$/i });
    fireEvent.click(runBtn);

    await waitFor(() => {
      expect(screen.getByText(/Undefined Variable: "myVar"/i)).toBeDefined();
    });

    const tipEl = screen.getByTestId('playground-beginner-tip');
    const roastOverlayContainer = screen.getByTestId('playground-roast-stage');
    expect(roastOverlayContainer.contains(tipEl)).toBe(false);
  });

  it('downloads the current program as a file when clicking Save', async () => {
    const createObjectURL = vi.fn(() => 'blob:mock-url');
    const revokeObjectURL = vi.fn();
    Object.defineProperty(URL, 'createObjectURL', { value: createObjectURL, writable: true, configurable: true });
    Object.defineProperty(URL, 'revokeObjectURL', { value: revokeObjectURL, writable: true, configurable: true });
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});

    render(<PlaygroundPage />);

    const saveBtn = screen.getByRole('button', { name: /save code as main\.js/i });
    fireEvent.click(saveBtn);

    expect(createObjectURL).toHaveBeenCalledTimes(1);
    expect(clickSpy).toHaveBeenCalledTimes(1);
    clickSpy.mockRestore();
  });
});
