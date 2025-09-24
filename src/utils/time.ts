export function nowIso() {
  return new Date().toISOString();
}

export function msSince(startIso: string) {
  const s = Date.parse(startIso);
  if (isNaN(s)) return 0;
  return Date.now() - s;
}
