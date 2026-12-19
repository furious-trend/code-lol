// agent-notes: { ctx: "Vitest setup: jest-dom matchers and Storage shim for Node globals", deps: ["@testing-library/jest-dom"], state: active, last: "sato@2026-12-20" }
import '@testing-library/jest-dom';

// Node 22+ exposes a `localStorage` global that is `undefined` unless
// `--localstorage-file` is passed. That accessor shadows jsdom's Storage in
// vitest, so tests calling `localStorage.clear()` / `getItem()` crash.
// Install an in-memory Storage when the environment did not provide one.
class MemoryStorage implements Storage {
  private store = new Map<string, string>();

  get length(): number {
    return this.store.size;
  }

  clear(): void {
    this.store.clear();
  }

  getItem(key: string): string | null {
    return this.store.has(key) ? this.store.get(key)! : null;
  }

  key(index: number): string | null {
    return Array.from(this.store.keys())[index] ?? null;
  }

  removeItem(key: string): void {
    this.store.delete(key);
  }

  setItem(key: string, value: string): void {
    this.store.set(String(key), String(value));
  }
}

const storageIsUsable = (() => {
  try {
    return typeof globalThis.localStorage?.getItem === 'function';
  } catch {
    return false;
  }
})();

if (!storageIsUsable) {
  const memoryStorage = new MemoryStorage();
  for (const target of [globalThis, globalThis.window]) {
    if (!target) continue;
    for (const prop of ['localStorage', 'sessionStorage'] as const) {
      Object.defineProperty(target, prop, {
        value: memoryStorage,
        configurable: true,
        writable: true,
      });
    }
  }
}
