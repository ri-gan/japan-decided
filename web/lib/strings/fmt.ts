// fmt("{count} left", { count: 12 }) -> "12 left". Unknown names are left as written.
export function fmt(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

// Look up by an id that is only known at run time (card id, topic id).
export function at<T>(o: { readonly [k: string]: T }, k: string): T | undefined {
  return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined;
}
