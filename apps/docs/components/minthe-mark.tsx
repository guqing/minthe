/**
 * Minthe mark: two broad mint leaves meeting along a curved seam.
 * The light and dark treatments come from the Minthe vector pack and
 * switch with the document theme.
 */
export function MintheMark({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={className}>
      {/* oxlint-disable-next-line nextjs/no-img-element */}
      <img alt="" className="h-full w-auto dark:hidden" src="/logo/light.svg" />
      {/* oxlint-disable-next-line nextjs/no-img-element */}
      <img
        alt=""
        className="hidden h-full w-auto dark:block"
        src="/logo/dark.svg"
      />
    </span>
  )
}
