const store = new Map<string, number[]>();
export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const arr = (store.get(key) || []).filter(ts => now - ts < windowMs);
  arr.push(now);
  store.set(key, arr);
  return arr.length <= limit;
}
