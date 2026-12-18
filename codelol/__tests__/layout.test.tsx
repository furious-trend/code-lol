import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import RootLayout from '../app/layout';
import React from 'react';

vi.mock('next/font/google', () => ({
  Geist: () => ({ variable: 'mock-geist-sans' }),
  Geist_Mono: () => ({ variable: 'mock-geist-mono' }),
  Syne: () => ({ variable: 'mock-syne' }),
  Space_Grotesk: () => ({ variable: 'mock-syne' }),
  Bebas_Neue: () => ({ variable: 'mock-syne' }),
  Homemade_Apple: () => ({ variable: 'mock-hand' }),
  Plus_Jakarta_Sans: () => ({ variable: 'mock-jakarta' }),
  JetBrains_Mono: () => ({ variable: 'mock-jetbrains' }),
}));

vi.mock('@/components/AtmosphericCanvas', () => ({
  AtmosphericCanvas: () => <div data-testid="mock-atmospheric-canvas" />,
  dispatchTheaterMood: vi.fn(),
}));
vi.mock('@/components/SmoothScroll', () => ({
  SmoothScroll: () => null,
}));

// Mock the nested components so we only test the layout structure
vi.mock('@/components/Navbar', () => ({
  default: () => <div data-testid="mock-navbar">Navbar</div>
}));
vi.mock('@/components/AmbientJoke', () => ({
  AmbientJoke: () => <div data-testid="mock-ambient-joke">Joke</div>
}));
vi.mock('@/components/ConditionalLayout', () => ({
  ConditionalLayout: ({ children }: { children: React.ReactNode }) => <div data-testid="mock-conditional-layout">{children}</div>
}));

describe('RootLayout', () => {
  it('renders children, Navbar, and AmbientJoke without decorative scanline overlay', () => {
    const originalError = console.error;
    console.error = (...args: any[]) => {
      if (typeof args[0] === 'string' && args[0].includes('cannot be a child of')) return;
      originalError(...args);
    };

    try {
      render(
        <RootLayout>
          <div data-testid="mock-children">Test Children</div>
        </RootLayout>
      );

      // Verify children, Navbar, and AmbientJoke are rendered
      expect(screen.getByTestId('mock-children')).toBeDefined();
      expect(screen.getByTestId('mock-navbar')).toBeDefined();
      expect(screen.getByTestId('mock-ambient-joke')).toBeDefined();
      expect(screen.queryByTestId('scanline-overlay')).toBeNull();
    } finally {
      console.error = originalError;
    }
  });
});
