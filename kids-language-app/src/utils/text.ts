export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
}

export function roughlyMatches(heard: string, target: string): boolean {
  const h = normalize(heard)
  const t = normalize(target)
  if (!h) return false
  return h.includes(t) || t.includes(h)
}
