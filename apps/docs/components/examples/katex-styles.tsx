// Demo-only support module mirroring the reference docs site.
// apps/docs/app/globals.css imports katex/dist/katex.min.css for every page,
// so the demos do not need to load the stylesheet themselves.
export function KatexStyles() {
  return null
}
