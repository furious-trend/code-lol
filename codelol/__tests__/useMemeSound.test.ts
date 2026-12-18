import { renderHook } from '@testing-library/react';
import { useMemeSound, __resetGlobalAudioPlayer } from '../hooks/useMemeSound';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';

describe('useMemeSound', () => {
  let audioConstructorSpy: any;

  beforeEach(() => {
    __resetGlobalAudioPlayer();
    audioConstructorSpy = vi.fn();
    vi.stubGlobal('Audio', audioConstructorSpy);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('does not instantiate Audio or play external mp3 files (MP4 memes provide their own audio)', () => {
    const { result } = renderHook(() => useMemeSound());
    expect(result.current.playMemeSound(true, 'tamil')).toBe('');
    expect(result.current.playMemeSound(false, 'general')).toBe('');
    expect(audioConstructorSpy).not.toHaveBeenCalled();
  });
});
