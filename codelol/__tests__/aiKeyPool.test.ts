// agent-notes: { ctx: "Unit tests for AiKeyPool multi-user load-balancing and failover algorithm", deps: ["@/lib/aiKeyPool"], state: "active", last: "antigravity@2026-12-22" }
import { describe, it, expect } from 'vitest';
import { AiKeyPool, parseApiKeysFromEnv } from '@/lib/aiKeyPool';

describe('AiKeyPool', () => {
  it('parses comma-separated keys, trims whitespace, and deduplicates', () => {
    expect(parseApiKeysFromEnv(' k1 , k2, k1 , , k3 ')).toEqual(['k1', 'k2', 'k3']);
    expect(parseApiKeysFromEnv('', 'single')).toEqual(['single']);
    expect(parseApiKeysFromEnv('', '')).toEqual([]);
  });

  it('prefers the key with the fewest in-flight concurrent requests', () => {
    const pool = new AiKeyPool();
    const keys = ['k1', 'k2', 'k3'];
    pool.acquire('k1', 1000);
    pool.acquire('k1', 1001);
    pool.acquire('k2', 1002);

    const ranked = pool.rankKeys(keys, 1003);
    expect(ranked[0]).toBe('k3');
    expect(ranked[1]).toBe('k2');
    expect(ranked[2]).toBe('k1');
  });

  it('balances ties using lowest sliding-window RPM count', () => {
    const pool = new AiKeyPool({ windowMs: 60_000 });
    const keys = ['k1', 'k2', 'k3'];
    // k1 served 2 recent requests, k2 served 1, k3 served 0
    pool.acquire('k1', 10_000);
    pool.release('k1');
    pool.acquire('k1', 11_000);
    pool.release('k1');
    pool.acquire('k2', 12_000);
    pool.release('k2');

    expect(pool.rankKeys(keys, 20_000)[0]).toBe('k3');

    // After sliding window expires, all keys are tied again and round-robin applies
    const afterWindow = pool.rankKeys(keys, 100_000);
    expect(afterWindow).toHaveLength(3);
  });

  it('moves cooling keys behind healthy keys sorted by soonest expiry', () => {
    const pool = new AiKeyPool({
      rateLimitCooldownMs: 60_000,
      authErrorCooldownMs: 300_000,
      serverErrorCooldownMs: 30_000,
    });
    const keys = ['k1', 'k2', 'k3'];
    pool.recordFailure('k1', 401, 1000); // expires at 301_000
    pool.recordFailure('k2', 429, 1000); // expires at 61_000

    const ranked = pool.rankKeys(keys, 2000);
    expect(ranked).toEqual(['k3', 'k2', 'k1']);
  });

  it('recovers cooled-down keys after cooldown expires', () => {
    const pool = new AiKeyPool({ rateLimitCooldownMs: 10_000 });
    pool.recordFailure('k1', 429, 1000);

    expect(pool.getSnapshot(['k1', 'k2'], 5_000)).toEqual({
      totalKeys: 2,
      healthyKeys: 1,
      coolingKeys: 1,
      totalInFlight: 0,
    });

    expect(pool.getSnapshot(['k1', 'k2'], 12_000)).toEqual({
      totalKeys: 2,
      healthyKeys: 2,
      coolingKeys: 0,
      totalInFlight: 0,
    });
  });

  it('never leaks negative in-flight count on repeated release()', () => {
    const pool = new AiKeyPool();
    pool.acquire('k1', 1000);
    pool.release('k1');
    pool.release('k1');
    expect(pool.getSnapshot(['k1'], 1000).totalInFlight).toBe(0);
  });
});
