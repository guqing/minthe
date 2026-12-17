export function slugifyHeading(value: string) {
  const slug = value
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")

  if (slug) return slug

  // Keep a deterministic, non-empty fallback for headings that contain no
  // letters or numbers (for example punctuation-only titles).
  let hash = 0
  for (const char of value) {
    hash = (hash * 31 + (char.codePointAt(0) ?? 0)) >>> 0
  }
  return `section-${hash.toString(36)}`
}

export function createHeadingIdFactory(initialIds: Iterable<string> = []) {
  const used = new Set(initialIds)
  return function nextId(value: string, prefix = "") {
    const base = `${prefix}${slugifyHeading(value)}`
    let candidate = base
    let suffix = 2
    while (used.has(candidate)) {
      candidate = `${base}-${suffix}`
      suffix += 1
    }
    used.add(candidate)
    return candidate
  }
}
