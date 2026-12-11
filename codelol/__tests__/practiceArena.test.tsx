import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { ARENA_PROBLEMS } from '@/lib/practice/arenaProblems';
import PracticeArenaClient from '@/app/practice/PracticeArenaClient';

vi.mock('@/lib/executor', () => ({
  executeCode: vi.fn().mockResolvedValue({ output: '[]' }),
}));

describe('DSA & SQL Practice Arena (/practice)', () => {
  it('contains Data Structures, Algorithms, and Databases problems with concepts, templates, and test cases', () => {
    const categories = new Set(ARENA_PROBLEMS.map((p) => p.category));
    expect(categories.has('Data Structures')).toBe(true);
    expect(categories.has('Algorithms')).toBe(true);
    expect(categories.has('Debugging')).toBe(true);
    expect(categories.has('Interview Prep')).toBe(true);
    expect(categories.has('Math & Number Theory')).toBe(true);
    expect(categories.has('Logic & Puzzles')).toBe(true);
    expect(categories.has('Databases')).toBe(true);
    expect(ARENA_PROBLEMS.length).toBe(700);

    for (const p of ARENA_PROBLEMS) {
      expect(p.conceptLesson.summary.length).toBeGreaterThan(10);
      expect(p.conceptLesson.keyIdea.length).toBeGreaterThan(5);
      expect(p.sampleCases.length).toBeGreaterThan(0);
      expect(p.hiddenCases.length).toBeGreaterThan(0);
      expect(p.hints.length).toBeGreaterThan(0);
      if (p.category === 'Databases') {
        expect(p.starterSql).toBeTruthy();
        expect(p.schemaSql).toBeTruthy();
        expect(p.expectedSqlQuery).toBeTruthy();
      } else {
        expect(p.starterTemplates?.python).toBeTruthy();
        expect(p.starterTemplates?.javascript).toBeTruthy();
        expect(p.starterTemplates?.c).toBeTruthy();
        expect(p.starterTemplates?.cpp).toBeTruthy();
        expect(p.starterTemplates?.java).toBeTruthy();
        expect(p.sampleCases[0]?.pyCall).not.toContain('is not None');
      }
    }
  });

  it('renders category filters, locks levels sequentially, and opens unlocked level without revealing answers', () => {
    render(<PracticeArenaClient />);
    expect(screen.getByText('DSA & Database Problems')).toBeTruthy();
    expect(screen.getByText('Data Structures')).toBeTruthy();
    expect(screen.getByText('Algorithms')).toBeTruthy();
    expect(screen.getByText('Databases')).toBeTruthy();

    // Level #2 should be locked initially until Level #1 is solved
    expect(screen.getAllByText('Solve #1 to unlock').length).toBeGreaterThan(0);
    fireEvent.click(screen.getByText('Reverse an array in-place without using extra space'));
    expect(screen.queryByText('Learn the Concept First')).toBeNull();

    // Level #1 is unlocked and opens the workspace
    fireEvent.click(screen.getByText('Find the maximum and minimum element in an array'));

    expect(screen.getByText('Learn the Concept First')).toBeTruthy();
    expect(screen.getByText('Run Sample')).toBeTruthy();
    expect(screen.getByText('Submit Tests')).toBeTruthy();
    expect(screen.queryByText(/Show Solution/i)).toBeNull();
    expect(screen.queryByText(/Reveal Answer/i)).toBeNull();
  });
});
