import Link from "next/link"
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Command,
  Plus,
  Sparkles,
} from "lucide-react"
import { Badge } from "@minthe/ui/badge"
import { Button } from "@minthe/ui/button"
import { Checkbox } from "@minthe/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@minthe/ui/field"
import { Input } from "@minthe/ui/input"
import { Kbd, KbdGroup } from "@minthe/ui/kbd"
import { RadioGroup, RadioGroupItem } from "@minthe/ui/radio"
import { Separator } from "@minthe/ui/separator"
import { Skeleton } from "@minthe/ui/skeleton"
import { Spinner } from "@minthe/ui/spinner"
import { Switch } from "@minthe/ui/switch"
import { DialogDefaultDemo } from "@/components/examples/dialog/default"
import { PopoverDemo } from "@/components/examples/popover-demo"
import { TabsDefaultDemo } from "@/components/examples/tabs/default"
import { TooltipDefaultDemo } from "@/components/examples/tooltip/default"
import { TreeDemo } from "@/components/examples/tree-demo"

const surfaces = [
  { name: "background", className: "bg-background" },
  { name: "card", className: "bg-card" },
  { name: "surface-raised", className: "bg-surface-raised" },
  { name: "surface-overlay", className: "bg-surface-overlay" },
  { name: "muted", className: "bg-muted" },
  { name: "surface-sunken", className: "bg-surface-sunken" },
  { name: "primary", className: "bg-primary" },
  { name: "brand", className: "bg-brand" },
]

const typeScale = [
  { name: "text-title", className: "text-title", sample: "Page title" },
  { name: "text-heading", className: "text-heading", sample: "Section heading" },
  {
    name: "text-subheading",
    className: "text-subheading",
    sample: "Group heading",
  },
  {
    name: "text-heading-sm",
    className: "text-heading-sm",
    sample: "Small heading",
  },
  {
    name: "text-body-lg",
    className: "text-body-lg",
    sample: "Docs and dialog body copy",
  },
  {
    name: "text-body",
    className: "text-body",
    sample: "Default app text",
  },
  {
    name: "text-label",
    className: "text-label",
    sample: "Field label, button, tab",
  },
  {
    name: "text-meta",
    className: "text-meta",
    sample: "Badges and metadata",
  },
  {
    name: "text-code",
    className: "text-code font-mono",
    sample: "const css = themeToCss(theme)",
  },
]

function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        {eyebrow ? (
          <span className="text-meta text-muted-foreground">{eyebrow}</span>
        ) : null}
        <h2 className="text-heading">{title}</h2>
      </div>
      {children}
    </section>
  )
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-14 px-6 py-12">
      <header className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-brand" />
          <span className="text-meta text-muted-foreground">
            Mintlify Mentha design system
          </span>
          <Badge variant="secondary" size="small">
            Preview
          </Badge>
        </div>
        <h1 className="text-title">Minthe</h1>
        <p className="max-w-2xl text-body-lg text-muted-foreground">
          基于 Mintlify Mentha 的 shadcn 组件库。行为层是 Base UI 1.9.0，
          颜色、字体、圆角和阴影来自 Mentha；公开 token 使用 shadcn 语义名称。
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="primary" size="base" render={<Link href="/docs" />} nativeButton={false}>
            Get started
            <ChevronRight />
          </Button>
          <Button
            variant="secondary"
            size="base"
            render={<Link href="/docs/components/button" />}
            nativeButton={false}
          >
            View components
            <ArrowUpRight />
          </Button>
          <Button variant="ghost" size="base">
            <Command />
            Command
            <KbdGroup className="ml-2">
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </Button>
        </div>
      </header>

      <Separator />

      <Section eyebrow="Foundations" title="Surfaces">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {surfaces.map((surface) => (
            <div
              key={surface.name}
              className="flex flex-col gap-2 rounded-lg border border-border p-2"
            >
              <div
                className={`h-16 rounded-md border border-border ${surface.className}`}
              />
              <span className="text-meta-sm text-muted-foreground">
                {surface.name}
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Typography">
        <div className="flex flex-col gap-5 rounded-lg border border-border bg-card p-5">
          {typeScale.map((type) => (
            <div
              key={type.name}
              className="flex flex-col gap-1 border-b border-border pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <span className={type.className}>{type.sample}</span>
              <span className="font-mono text-meta-sm text-muted-foreground">
                {type.name}
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Components" title="Buttons">
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="primary" size="base">
            <Plus />
            New page
          </Button>
          <Button variant="brand" size="base">
            <Sparkles />
            Upgrade
          </Button>
          <Button variant="secondary" size="base">
            Preview
          </Button>
          <Button variant="tertiary" size="base">
            Learn more
          </Button>
          <Button variant="ghost" size="base">
            Cancel
          </Button>
          <Button variant="destructive" size="base">
            Delete page
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="primary" size="small">
            Small
          </Button>
          <Button variant="secondary" size="small" shape="square" aria-label="Add">
            <Plus />
          </Button>
          <Button variant="secondary" size="base" disabled>
            Disabled
          </Button>
          <Button variant="secondary" size="base">
            <Spinner className="size-3.5" />
            Saving
          </Button>
        </div>
      </Section>

      <Section eyebrow="Components" title="Form controls">
        <div className="grid gap-6 rounded-lg border border-border bg-card p-5 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="site-name">Site name</FieldLabel>
            <Input id="site-name" placeholder="素笺" defaultValue="素笺" />
            <FieldDescription>
              Shown in the browser tab and navigation.
            </FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="domain">Custom domain</FieldLabel>
            <Input id="domain" placeholder="yourdomain.com/docs" />
            <FieldDescription>Add a domain after publishing.</FieldDescription>
          </Field>
          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-2 text-body">
              <Checkbox defaultChecked />
              Publish to search engines
            </label>
            <label className="flex items-center gap-2 text-body">
              <Checkbox />
              Enable comments
            </label>
          </div>
          <div className="flex flex-col gap-3">
            <label className="flex items-center justify-between gap-4 text-body">
              Assistant
              <Switch defaultChecked />
            </label>
            <RadioGroup defaultValue="team" className="gap-2">
              <label className="flex items-center gap-2 text-body">
                <RadioGroupItem value="private" />
                Private
              </label>
              <label className="flex items-center gap-2 text-body">
                <RadioGroupItem value="team" />
                Team
              </label>
              <label className="flex items-center gap-2 text-body">
                <RadioGroupItem value="public" />
                Public
              </label>
            </RadioGroup>
          </div>
        </div>
      </Section>

      <Section eyebrow="Components" title="Overlays">
        <div className="flex flex-wrap items-center gap-2">
          <DialogDefaultDemo />
          <PopoverDemo />
          <TooltipDefaultDemo />
        </div>
      </Section>

      <Section eyebrow="Components" title="Navigation">
        <div className="grid gap-6 lg:grid-cols-2">
          <TabsDefaultDemo />
          <TreeDemo />
        </div>
      </Section>

      <Section eyebrow="Components" title="Feedback">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="success">
            <Check />
            Published
          </Badge>
          <Badge variant="warning">Needs review</Badge>
          <Badge variant="info">Info</Badge>
        </div>
        <div className="flex items-center gap-3">
          <Spinner />
          <span className="text-body text-muted-foreground">Loading</span>
        </div>
        <div className="flex w-full max-w-sm flex-col gap-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </Section>

      <Separator />

      <footer className="flex flex-wrap items-center justify-between gap-2 pb-4">
        <span className="text-meta-sm text-muted-foreground">
          Minthe · Mentha tokens · Base UI 1.9.0 · Tailwind CSS v4
        </span>
        <span className="flex items-center gap-1 text-meta-sm text-muted-foreground">
          Press
          <Kbd>?</Kbd>
          for shortcuts
        </span>
      </footer>
    </main>
  )
}
