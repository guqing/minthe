import { Lightbulb } from "lucide-react"
import { Alert, AlertContent, AlertTitle } from "@minthe-ui/ui/alert"
import { Card, CardDescription, CardHeader, CardTitle } from "@minthe-ui/ui/card"
import { List, ListItem } from "@minthe-ui/ui/list"
import { Quote, QuoteText } from "@minthe-ui/ui/quote"
import {
  Steps,
  StepsContent,
  StepsDescription,
  StepsIndicator,
  StepsItem,
  StepsTitle,
} from "@minthe-ui/ui/steps"
import { cn } from "@minthe-ui/ui/cn"
import type { Block, DocPage, Inline } from "@/lib/prototype"

function InlineContent({ inlines }: { inlines: Inline[] }) {
  return (
    <>
      {inlines.map((inline, index) => {
        if (inline.type === "strong") {
          return (
            <strong key={index} className="text-body-lg-strong text-foreground">
              {inline.text}
            </strong>
          )
        }
        if (inline.type === "code") {
          return (
            <code
              key={index}
              className="rounded-sm bg-muted px-1 py-0.5 font-mono text-code-sm text-foreground"
            >
              {inline.text}
            </code>
          )
        }
        if (inline.type === "link") {
          return (
            <a
              key={index}
              href={inline.href}
              className="text-foreground underline decoration-border underline-offset-4 outline-none hover:decoration-foreground focus-visible:shadow-focus-ring"
            >
              {inline.text}
            </a>
          )
        }
        return <span key={index}>{inline.text}</span>
      })}
    </>
  )
}

function CodeChip({ children }: { children: React.ReactNode }) {
  return (
    <code className="mx-0.5 rounded-sm bg-muted px-1.5 py-0.5 font-mono text-code-sm text-foreground">
      {children}
    </code>
  )
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p": {
      const inlines = block.inlines
      return (
        <p className="text-body-lg text-muted-foreground">
          {inlines ? <InlineContent inlines={inlines} /> : block.text}
        </p>
      )
    }
    case "h1":
      return (
        <h2
          id={block.id}
          className="scroll-mt-6 text-heading text-foreground"
        >
          {block.text}
        </h2>
      )
    case "h2":
      return (
        <h2
          id={block.id}
          className="mt-4 scroll-mt-6 text-heading text-foreground"
        >
          {block.text}
        </h2>
      )
    case "h3":
      return (
        <h3
          id={block.id}
          className="scroll-mt-6 text-subheading text-foreground"
        >
          {block.text}
        </h3>
      )
    case "quote":
      return (
        <Quote variant="rule">
          <QuoteText>
            {block.blocks ? (
              <div className="flex flex-col gap-2">
                <p>{block.text}</p>
                {block.blocks.map((child, index) => (
                  <BlockView key={index} block={child} />
                ))}
              </div>
            ) : (
              block.text
            )}
          </QuoteText>
        </Quote>
      )
    case "list":
      return (
        <List className="gap-2 pl-5 text-body-lg">
          {block.items.map((item, index) => (
            <ListItem key={index}>
              {item.title ? (
                <strong className="text-body-lg-strong text-foreground">
                  {item.title}
                </strong>
              ) : null}
              {item.text}
              {item.code ? <CodeChip>{item.code}</CodeChip> : null}
            </ListItem>
          ))}
        </List>
      )
    case "callout":
      return (
        <Alert variant="success">
          <AlertContent>
          <AlertTitle
            className="flex flex-col gap-1"
            icon={<Lightbulb aria-hidden="true" />}
            variant="success"
          >
            <span>{block.text}</span>
            {block.code ? <CodeChip>{block.code}</CodeChip> : null}
            {block.links?.length ? (
              <span className="flex flex-wrap gap-3">
                {block.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="underline underline-offset-4 outline-none focus-visible:shadow-focus-ring"
                  >
                    {link.label}
                  </a>
                ))}
              </span>
            ) : null}
            {block.example ? (
              <span>
                {block.example.before}{" "}
                <a
                  href={block.example.href}
                  className="underline underline-offset-4 outline-none focus-visible:shadow-focus-ring"
                >
                  {block.example.link}
                </a>
                {block.example.after ?? ""}
              </span>
            ) : null}
          </AlertTitle>
        </AlertContent>
        </Alert>
      )
    case "cards":
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {block.items.map((item) => (
            <Card key={item.href} className="gap-1.5 p-4">
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.text}</CardDescription>
              </CardHeader>
              {item.code ? (
                <p className="text-meta-sm text-muted-foreground">
                  <CodeChip>{item.code}</CodeChip>
                </p>
              ) : null}
            </Card>
          ))}
        </div>
      )
    case "steps":
      return (
        <Steps variant="timeline">
          {block.items.map((item, index) => (
            <StepsItem key={index} index={index + 1}>
              <StepsIndicator />
              <StepsContent>
                <StepsTitle>{item.title}</StepsTitle>
                <StepsDescription>{item.text}</StepsDescription>
                {item.code ? (
                  <pre className="mt-2 overflow-x-auto rounded-md border border-border bg-card p-2.5 font-mono text-code-sm text-foreground">
                    <code>{item.code}</code>
                  </pre>
                ) : null}
              </StepsContent>
            </StepsItem>
          ))}
        </Steps>
      )
    case "code":
      return (
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <div className="flex h-9 items-center border-b border-border px-3 text-meta-sm text-muted-foreground">
            {block.filename ?? block.language}
          </div>
          <pre className="overflow-x-auto p-3 font-mono text-code-sm text-foreground">
            <code>{block.code}</code>
          </pre>
        </div>
      )
    default:
      return null
  }
}

export function EditorDocument({ page }: { page: DocPage }) {
  const title =
    page.title ||
    (page.slug === "readme"
      ? "README.md"
      : page.slug === "agents"
        ? "AGENTS.md"
        : "Untitled")

  return (
    <div
      data-testid="editor-document"
      className="mx-auto flex w-full max-w-[784px] flex-col px-8 pt-20 pb-24"
    >
      <header className="flex flex-col gap-2">
        <h1 className="text-title text-foreground">
          {title}
        </h1>
        {page.description ? (
          <p className="text-body-lg text-muted-foreground">
            {page.description}
          </p>
        ) : null}
      </header>
      <div
        className={cn(
          "mt-12 flex flex-col gap-5",
          page.file && "text-body-lg"
        )}
      >
        {page.blocks.map((block, index) => (
          <BlockView key={index} block={block} />
        ))}
      </div>
    </div>
  )
}
