// agent-notes: { ctx: "Tests for language-aware quiz banks and unavailable state", deps: ["../app/quiz/page"], state: "active", last: "sato@2026-12-20" }
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import QuizPage from '../app/quiz/page';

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

vi.mock('@/components/ReactionMedia', () => ({
  ReactionMedia: () => <div data-testid="reaction-media" />,
}));

vi.mock('@/lib/progress', () => ({
  saveQuizProgress: vi.fn().mockResolvedValue(undefined),
}));

vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

describe('QuizPage language banks', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('shows an honest unavailable state for languages without a quiz bank', async () => {
    localStorage.setItem('guest_lang', 'python');
    render(<QuizPage />);

    await waitFor(() => {
      expect(screen.getByText(/No quiz bank for Python yet/i)).toBeTruthy();
    });
    expect(screen.getByRole('button', { name: /Open JavaScript quiz/i })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Go to Learn/i })).toBeTruthy();
  });

  it('renders the JavaScript topic picker for default language', async () => {
    render(<QuizPage />);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Quiz' })).toBeTruthy();
      expect(screen.getByText('Beginner')).toBeTruthy();
    });
    expect(screen.getByText(/Language: JavaScript/i)).toBeTruthy();
    expect(screen.getAllByRole('button', { name: /Start quiz/i }).length).toBeGreaterThan(0);
  });

  it.each(['c', 'cpp', 'java'])('renders topics for %s', async (lang) => {
    localStorage.setItem('guest_lang', lang);
    render(<QuizPage />);

    await waitFor(() => {
      expect(screen.getAllByRole('button', { name: /Start quiz/i }).length).toBeGreaterThan(0);
    });
  });
});
