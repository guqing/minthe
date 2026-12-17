import type { ReactNode } from "react"

const codeClass =
  "rounded-4 bg-surface-main-surface-2 box-decoration-clone px-1 py-[1.5px] font-mono text-13-mono text-text-main-strong shadow-[inset_0_0_0_1px_var(--stroke-main-weak)]"

export function InlineMarkdown({ text }: { text: ReactNode }) {
  if (typeof text !== "string") return <>{text}</>
  const parts = text.split(/(`[^`]+`)/g)
  if (parts.length === 1) return <>{text}</>
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("`") && part.endsWith("`") && part.length > 2 ? (
          <code className={codeClass} key={index}>
            {part.slice(1, -1)}
          </code>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  )
}
