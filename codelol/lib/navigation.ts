// agent-notes: { ctx: "Single source of truth for nav items and immersive routes", deps: [], state: active, last: "sato@2026-12-20" }
export type NavIconName = 'Home' | 'BookOpen' | 'Code2' | 'Swords' | 'Trophy' | 'Terminal' | 'Settings';

export interface NavItem {
  href: string;
  label: string;
  icon: NavIconName;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { href: '/', label: 'Home', icon: 'Home' },
  { href: '/learn', label: 'Learn', icon: 'BookOpen' },
  { href: '/problems', label: 'Problems', icon: 'Code2' },
  { href: '/battle', label: 'Battle', icon: 'Swords' },
  { href: '/leaderboard', label: 'Leaderboard', icon: 'Trophy' },
  { href: '/playground', label: 'Playground', icon: 'Terminal' },
] as const;

export const MOBILE_PRIMARY_HREFS = ['/', '/learn', '/problems', '/battle'] as const;

export const MORE_NAV_ITEMS: readonly NavItem[] = [
  { href: '/playground', label: 'Playground', icon: 'Terminal' },
  { href: '/leaderboard', label: 'Leaderboard', icon: 'Trophy' },
  { href: '/quiz', label: 'Quiz', icon: 'BookOpen' },
  { href: '/practice', label: 'Practice', icon: 'Code2' },
  { href: '/settings', label: 'Settings', icon: 'Settings' },
];

const IMMERSIVE_EXACT = new Set(['/login', '/onboarding']);

/**
 * Immersive routes hide the global navbar, ambient joke and mobile bottom nav.
 * Battle rooms (`/battle/[room_code]`) are immersive; the `/battle` lobby is not.
 */
export function isImmersiveRoute(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  if (IMMERSIVE_EXACT.has(pathname)) return true;
  return pathname.startsWith('/battle/') && pathname.length > '/battle/'.length;
}

export function isNavActive(pathname: string | null | undefined, href: string): boolean {
  if (!pathname) return false;
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}
