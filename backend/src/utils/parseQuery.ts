export function parsePageLimit(q: { [k: string]: any }) {
  const page = Math.max(1, Number(q.page) || 1);
  const limit = Math.min(500, Math.max(1, Number(q.limit) || 10));
  return { page, limit };
}
