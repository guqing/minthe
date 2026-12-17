import type { ReactNode } from "react"

const codeClass =
  "rounded-4 bg-surface-main-surface-2 box-decoration-clone px-1 py-[1.5px] font-mono text-13-mono text-text-main-strong shadow-[inset_0_0_0_1px_var(--stroke-main-weak)]"

export function InlineMarkdown({ text }: { text: ReactNode }) {
  if (typeof text !== "string") return <>{text}</>
  const parts = text.split(/(`[^`]+`)/g)
  if (parts.length === 1) return <>{text}</>
  return (
    <>
      {parts.map((part, index) => {
        const isCode =
          part.startsWith("`") && part.endsWith("`") && part.length > 2
        if (isCode) {
          return (
            <code className={codeClass} key={index}>
              {part.slice(1, -1)}
            </code>
          )
        }
        const previousIsCode =
          index > 0 &&
          parts[index - 1].startsWith("`") &&
          parts[index - 1].endsWith("`")
        const value =
          previousIsCode && /^\s+[.,;:!?)]/.test(part)
            ? part.replace(/^\s+/, "")
            : part
        return <span key={index}>{value}</span>
      })}
    </>
  )
}
