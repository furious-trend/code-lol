// agent-notes: { ctx: "Multi-user AI API key pool using least-in-flight, sliding-window RPM, round-robin, and cooldown failover", deps: [], state: "active", last: "antigravity@2026-12-22" }

export interface KeyMetrics {
  inFlight: number;
  recentRequests: number[]; // timestamps within the sliding window
  cooldownUntil: number;
  totalServed: number;
  consecutiveFailures: number;
}

export interface KeyPoolConfig {
  windowMs?: number;
  rateLimitCooldownMs?: number;
  authErrorCooldownMs?: number;
  serverErrorCooldownMs?: number;
}

export interface KeyPoolSnapshot {
  totalKeys: number;
  healthyKeys: number;
  coolingKeys: number;
  totalInFlight: number;
}

const DEFAULT_WINDOW_MS = 60_000;
const DEFAULT_RATE_LIMIT_COOLDOWN_MS = 60_000;
const DEFAULT_AUTH_ERROR_COOLDOWN_MS = 5 * 60_000;
const DEFAULT_SERVER_ERROR_COOLDOWN_MS = 30_000;

export class AiKeyPool {
  private readonly metrics = new Map<string, KeyMetrics>();
  private roundRobinCursor = 0;
  private readonly windowMs: number;
  private readonly rateLimitCooldownMs: number;
  private readonly authErrorCooldownMs: number;
  private readonly serverErrorCooldownMs: number;

  constructor(config: KeyPoolConfig = {}) {
    this.windowMs = config.windowMs ?? DEFAULT_WINDOW_MS;
    this.rateLimitCooldownMs = config.rateLimitCooldownMs ?? DEFAULT_RATE_LIMIT_COOLDOWN_MS;
    this.authErrorCooldownMs = config.authErrorCooldownMs ?? DEFAULT_AUTH_ERROR_COOLDOWN_MS;
    this.serverErrorCooldownMs = config.serverErrorCooldownMs ?? DEFAULT_SERVER_ERROR_COOLDOWN_MS;
  }

  private getOrCreate(key: string): KeyMetrics {
    let entry = this.metrics.get(key);
    if (!entry) {
      entry = {
        inFlight: 0,
        recentRequests: [],
        cooldownUntil: 0,
        totalServed: 0,
        consecutiveFailures: 0,
      };
      this.metrics.set(key, entry);
    }
    return entry;
  }

  private pruneWindow(entry: KeyMetrics, now: number): void {
    const cutoff = now - this.windowMs;
    if (entry.recentRequests.length === 0) return;
    entry.recentRequests = entry.recentRequests.filter((ts) => ts > cutoff);
  }

  /**
   * Orders candidate keys for a request using:
   * 1. Health filter (healthy keys first; cooling keys sorted by soonest expiry)
   * 2. Least-in-flight concurrent requests (prevents piling onto slow keys)
   * 3. Lowest sliding-window RPM count (balances bursty multi-user traffic)
   * 4. Round-robin tie-breaker (even distribution across idle keys)
   */
  public rankKeys(rawKeys: string[], now = Date.now()): string[] {
    const keys = Array.from(new Set(rawKeys.map((k) => k.trim()).filter(Boolean)));
    if (keys.length <= 1) return keys;

    const start = this.roundRobinCursor % keys.length;
    this.roundRobinCursor = (this.roundRobinCursor + 1) % keys.length;

    const decorated = keys.map((key, idx) => {
      const entry = this.getOrCreate(key);
      this.pruneWindow(entry, now);
      const rrDistance = (idx - start + keys.length) % keys.length;
      const isCooling = entry.cooldownUntil > now;
      return {
        key,
        entry,
        rrDistance,
        isCooling,
      };
    });

    const healthy = decorated
      .filter((item) => !item.isCooling)
      .sort((a, b) => {
        if (a.entry.inFlight !== b.entry.inFlight) {
          return a.entry.inFlight - b.entry.inFlight;
        }
        if (a.entry.recentRequests.length !== b.entry.recentRequests.length) {
          return a.entry.recentRequests.length - b.entry.recentRequests.length;
        }
        return a.rrDistance - b.rrDistance;
      })
      .map((item) => item.key);

    const cooling = decorated
      .filter((item) => item.isCooling)
      .sort((a, b) => a.entry.cooldownUntil - b.entry.cooldownUntil)
      .map((item) => item.key);

    return [...healthy, ...cooling];
  }

  public acquire(key: string, now = Date.now()): void {
    const entry = this.getOrCreate(key);
    this.pruneWindow(entry, now);
    entry.inFlight += 1;
    entry.recentRequests.push(now);
  }

  public release(key: string): void {
    const entry = this.metrics.get(key);
    if (!entry) return;
    entry.inFlight = Math.max(0, entry.inFlight - 1);
  }

  public recordSuccess(key: string): void {
    const entry = this.getOrCreate(key);
    entry.totalServed += 1;
    entry.consecutiveFailures = 0;
    entry.cooldownUntil = 0;
  }

  public recordFailure(key: string, status: number, now = Date.now()): void {
    const entry = this.getOrCreate(key);
    entry.consecutiveFailures += 1;

    if (status === 429) {
      entry.cooldownUntil = now + this.rateLimitCooldownMs;
    } else if (status === 401 || status === 403) {
      entry.cooldownUntil = now + this.authErrorCooldownMs;
    } else if (status >= 500 || status === 0) {
      entry.cooldownUntil = now + this.serverErrorCooldownMs;
    }
  }

  public getSnapshot(rawKeys: string[], now = Date.now()): KeyPoolSnapshot {
    const keys = Array.from(new Set(rawKeys.map((k) => k.trim()).filter(Boolean)));
    let healthyKeys = 0;
    let coolingKeys = 0;
    let totalInFlight = 0;

    for (const key of keys) {
      const entry = this.getOrCreate(key);
      totalInFlight += entry.inFlight;
      if (entry.cooldownUntil > now) {
        coolingKeys += 1;
      } else {
        healthyKeys += 1;
      }
    }

    return {
      totalKeys: keys.length,
      healthyKeys,
      coolingKeys,
      totalInFlight,
    };
  }

  public reset(): void {
    this.metrics.clear();
    this.roundRobinCursor = 0;
  }
}

export function parseApiKeysFromEnv(rawMulti?: string, rawSingle?: string): string[] {
  if (rawMulti && rawMulti.trim()) {
    const parsed = Array.from(
      new Set(
        rawMulti
          .split(',')
          .map((k) => k.trim())
          .filter(Boolean)
      )
    );
    if (parsed.length > 0) return parsed;
  }
  const single = rawSingle?.trim();
  return single ? [single] : [];
}
