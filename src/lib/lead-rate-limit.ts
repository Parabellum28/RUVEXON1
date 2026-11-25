const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

type RateLimitWindow = { count: number; resetAt: number };
type RateLimitState = typeof globalThis & { __ruvexonLeadRateLimits?: Map<string, RateLimitWindow> };
const globalState = globalThis as RateLimitState;
const limits = globalState.__ruvexonLeadRateLimits ?? new Map<string, RateLimitWindow>();
globalState.__ruvexonLeadRateLimits = limits;
let callsSinceCleanup = 0;

export function checkLeadRateLimit(key: string, now = Date.now()) {
  callsSinceCleanup += 1;
  if (callsSinceCleanup >= 100) {
    for (const [entryKey, window] of limits) {
      if (window.resetAt <= now) limits.delete(entryKey);
    }
    callsSinceCleanup = 0;
  }

  const current = limits.get(key);
  if (!current || current.resetAt <= now) {
    if (limits.size >= 10_000) {
      const oldestKey = limits.keys().next().value;
      if (oldestKey) limits.delete(oldestKey);
    }
    limits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }
  if (current.count >= MAX_REQUESTS) {
    return { allowed: false, retryAfter: Math.ceil((current.resetAt - now) / 1000) };
  }

  current.count += 1;
  return { allowed: true, retryAfter: 0 };
}
