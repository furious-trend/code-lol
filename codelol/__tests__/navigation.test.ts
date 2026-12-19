// agent-notes: { ctx: "Unit tests for navigation items and immersive route detection", deps: ["../lib/navigation"], state: active, last: "sato@2026-12-20" }
import { describe, expect, it } from 'vitest';
import { isImmersiveRoute, isNavActive, NAV_ITEMS } from '../lib/navigation';

describe('navigation helpers', () => {
  it('exposes canonical labels and destinations', () => {
    expect(NAV_ITEMS.map((item) => item.label)).toEqual([
      'Home',
      'Learn',
      'Problems',
      'Battle',
      'Leaderboard',
      'Playground',
    ]);
    expect(new Set(NAV_ITEMS.map((item) => item.href)).size).toBe(NAV_ITEMS.length);
  });

  it('detects immersive routes including battle rooms only', () => {
    expect(isImmersiveRoute('/login')).toBe(true);
    expect(isImmersiveRoute('/onboarding')).toBe(true);
    expect(isImmersiveRoute('/battle/ABC123')).toBe(true);
    expect(isImmersiveRoute('/battle')).toBe(false);
    expect(isImmersiveRoute('/battle/')).toBe(false);
    expect(isImmersiveRoute('/learn')).toBe(false);
    expect(isImmersiveRoute(null)).toBe(false);
  });

  it('matches active nav items without prefix-stealing unrelated routes', () => {
    expect(isNavActive('/', '/')).toBe(true);
    expect(isNavActive('/learn', '/')).toBe(false);
    expect(isNavActive('/learn/abc', '/learn')).toBe(true);
    expect(isNavActive('/problems', '/problems')).toBe(true);
    expect(isNavActive('/practice', '/problems')).toBe(false);
  });
});
