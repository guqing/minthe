"use client"

import { useState } from "react"
import Link from "next/link"
import {
  AlignLeft,
  ArrowUpRight,
  Bot,
  Check,
  Cookie,
  Copy,
  ExternalLink,
  FileText,
  Hash,
  Info,
  Languages,
  Leaf,
  List,
  ListFilter,
  Pencil,
  Plus,
  Search,
  SquareCode,
  ThumbsUp,
  TriangleAlert,
} from "lucide-react"
import { Button } from "@minthe-ui/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardIcon,
  CardTitle,
} from "@minthe-ui/ui/card"
import { Input } from "@minthe-ui/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@minthe-ui/ui/select"
import { Switch } from "@minthe-ui/ui/switch"
import { cn } from "@minthe-ui/ui/cn"

function SectionLabel({
  children,
  as: Tag = "h2",
}: {
  children: React.ReactNode
  as?: "h1" | "h2"
}) {
  return (
    <Tag className="px-4 text-body text-muted-foreground">{children}</Tag>
  )
}

function SettingsPage({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-[800px] flex-col px-4 py-6",
        className
      )}
    >
      {children}
    </div>
  )
}

function SwitchRow({
  icon,
  title,
  description,
  defaultChecked = false,
  disabled = false,
}: {
  icon?: React.ReactNode
  title: string
  description: React.ReactNode
  defaultChecked?: boolean
  disabled?: boolean
}) {
  return (
    <div className="flex items-start justify-between gap-4 p-4">
      <div className="flex min-w-0 gap-3">
        {icon ? (
          <CardIcon className="size-8 shrink-0">{icon}</CardIcon>
        ) : null}
        <div className="flex min-w-0 flex-col gap-0.5">
          <p
            className={
              disabled
                ? "text-body-lg text-muted-foreground"
                : "text-body-lg text-foreground"
            }
          >
            {title}
          </p>
          <p className="text-body text-muted-foreground">{description}</p>
        </div>
      </div>
      <Switch
        aria-label={title}
        defaultChecked={defaultChecked}
        disabled={disabled}
        className="mt-0.5 shrink-0"
      />
    </div>
  )
}

export function DomainSettings() {
  const [host, setHost] = useState("")

  return (
    <SettingsPage className="gap-2">
      <SectionLabel as="h1">Set up your custom domain</SectionLabel>
      <Card className="gap-3 p-4 shadow-weak">
        <div className="flex h-8 items-center overflow-hidden rounded-md border border-input bg-surface-raised shadow-weak focus-within:border-ring focus-within:shadow-focus-ring">
          <span className="flex h-full shrink-0 items-center border-r border-border bg-muted px-2 text-body text-muted-foreground">
            https://
          </span>
          <Input
            aria-label="Site address"
            placeholder="yourdomain.com/docs"
            value={host}
            onChange={(event) => setHost(event.target.value)}
            className="h-8 min-w-0 flex-1 rounded-none border-0 bg-transparent px-2 shadow-none focus-visible:border-transparent focus-visible:shadow-none"
          />
        </div>
        <p className="flex items-start gap-1.5 text-meta-sm text-muted-foreground">
          <Info
            className="mt-0.5 size-4 shrink-0 text-icon-subtle"
            aria-hidden="true"
          />
          Enter a domain or subdomain. To use a base path, include it after the
          domain: example.com/docs.
        </p>
        <div className="flex justify-end pt-2">
          <Button variant="primary" size="base" disabled={!host.trim()}>
            <Plus aria-hidden="true" />
            Add domain
          </Button>
        </div>
      </Card>
    </SettingsPage>
  )
}

const languageOptions = {
  off: "Off",
  home: "Homepage only",
  unlocalized: "Pages without a language",
}

export function SiteSettings() {
  return (
    <SettingsPage className="gap-10">
      <section className="flex flex-col gap-2.5">
        <SectionLabel as="h1">Site</SectionLabel>
        <Card className="gap-0 p-0 shadow-weak">
          <div className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between md:gap-8">
            <div className="flex min-w-0 flex-col gap-0.5">
              <p className="text-body-lg text-foreground">Project name</p>
              <p className="text-body text-muted-foreground">
                Shown in the topbar of your docs.
              </p>
            </div>
            <div className="flex w-full items-start gap-2 md:w-auto">
              <Input
                aria-label="Project name"
                defaultValue="minthe-starter-kit"
                className="md:w-64"
              />
              <Button variant="primary" size="base" disabled className="shrink-0">
                Save
              </Button>
            </div>
          </div>
        </Card>
      </section>

      <section className="flex flex-col gap-2.5">
        <SectionLabel>Feedback</SectionLabel>
        <Card className="gap-0 divide-y divide-border p-0 shadow-weak">
          <SwitchRow
            icon={<ThumbsUp className="size-4" />}
            title="Thumbs rating"
            description="Enable thumbs up/down on your site"
          />
          <SwitchRow
            icon={<FileText className="size-4" />}
            title="Contextual feedback"
            description="Please contact sales to enable this feature"
            disabled
          />
          <SwitchRow
            icon={<Pencil className="size-4" />}
            title="Edit suggestions"
            description="This feature is only available for public GitHub repositories"
            disabled
          />
          <SwitchRow
            icon={<TriangleAlert className="size-4" />}
            title="Raise issues"
            description="This feature is only available for public GitHub repositories"
            disabled
          />
          <SwitchRow
            icon={<SquareCode className="size-4" />}
            title="Code snippet feedback"
            description="Please contact sales to enable this feature"
            disabled
          />
          <SwitchRow
            icon={<Bot className="size-4" />}
            title="Agent feedback"
            description="Let AI agents report docs issues through your MCP server"
            defaultChecked
          />
        </Card>
      </section>

      <section className="flex flex-col gap-2.5">
        <SectionLabel>Related topics</SectionLabel>
        <Card className="gap-0 p-0 shadow-weak">
          <SwitchRow
            icon={<FileText className="size-4" />}
            title="Show related topics"
            description="Show related page suggestions at the bottom of each page"
          />
        </Card>
      </section>

      <section className="flex flex-col gap-2.5">
        <SectionLabel>Language routing</SectionLabel>
        <Card className="gap-0 p-0 shadow-weak">
          <div className="flex items-start justify-between gap-4 p-4">
            <div className="flex min-w-0 gap-3">
              <CardIcon className="size-8 shrink-0">
                <Languages className="size-4" />
              </CardIcon>
              <div className="flex min-w-0 flex-col gap-0.5">
                <p className="text-body-lg text-foreground">
                  Redirect by language
                </p>
                <p className="text-body text-muted-foreground">
                  Send readers to the page that matches their browser language.
                </p>
              </div>
            </div>
            <Select
              items={languageOptions}
              defaultValue="off"
              name="language-routing"
            >
              <SelectTrigger
                aria-label="Language routing"
                className="w-48 shrink-0"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="end">
                <SelectItem value="off">Off</SelectItem>
                <SelectItem value="home">Homepage only</SelectItem>
                <SelectItem value="unlocalized">
                  Pages without a language
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>
      </section>

      <section className="flex flex-col gap-2.5">
        <SectionLabel>Search</SectionLabel>
        <Card className="gap-0 divide-y divide-border p-0 shadow-weak">
          <div className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between md:gap-8">
            <div className="flex min-w-0 gap-3">
              <CardIcon className="size-8 shrink-0">
                <List className="size-4" />
              </CardIcon>
              <div className="flex min-w-0 flex-col gap-0.5">
                <p className="text-body-lg text-foreground">
                  Results per query
                </p>
                <p className="text-body text-muted-foreground">
                  How many results each search returns. Up to 100, default 6.
                </p>
              </div>
            </div>
            <Input
              aria-label="Results per query"
              type="number"
              defaultValue={6}
              min={1}
              max={100}
              className="w-24 shrink-0 text-center"
            />
          </div>
          <SwitchRow
            icon={<AlignLeft className="size-4" />}
            title="Result snippets"
            description="Show a preview of the matching content below each result."
          />
          <SwitchRow
            icon={<Search className="size-4" />}
            title="Full-page search results"
            description="Reserve /search for a dedicated results page."
          />
          <SwitchRow
            icon={<ListFilter className="size-4" />}
            title="Search filters"
            description="Show product and version filters in the docs search bar."
            disabled
          />
        </Card>
      </section>

      <section className="flex flex-col gap-2.5">
        <SectionLabel>Cookies</SectionLabel>
        <Card className="gap-0 p-0 shadow-weak">
          <SwitchRow
            icon={<Cookie className="size-4" />}
            title="Consent prompt"
            description="Ask for reader consent before setting tracking cookies."
          />
        </Card>
      </section>
    </SettingsPage>
  )
}

const visibilityOptions = {
  public: "Public",
  private: "Private",
}

export function AccessSettings() {
  return (
    <SettingsPage className="gap-2">
      <SectionLabel as="h1">Access</SectionLabel>
      <Card className="flex-row items-center justify-between gap-4 p-4 shadow-weak">
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="text-body-lg text-foreground">Visibility</p>
          <p className="flex items-center gap-1.5 text-body text-muted-foreground">
            Who can view your documentation.
            <Link
              href="/settings/access"
              className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 outline-none focus-visible:shadow-focus-ring"
            >
              Learn more
              <ExternalLink className="size-3.5 text-icon" aria-hidden="true" />
            </Link>
          </p>
        </div>
        <Select
          items={visibilityOptions}
          defaultValue="public"
          name="visibility"
        >
          <SelectTrigger aria-label="Visibility" className="w-40 shrink-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end">
            <SelectItem value="public">Public</SelectItem>
            <SelectItem value="private">Private</SelectItem>
          </SelectContent>
        </Select>
      </Card>
    </SettingsPage>
  )
}

const plans = [
  {
    name: "Free",
    price: "$0/month",
    description: "Individuals and small teams",
    features: [
      "Full platform",
      "Custom domain",
      "Web editor",
      "Authentication",
      "MCP server",
      "API playground",
    ],
    action: "Current plan",
    actionVariant: "secondary" as const,
    disabled: true,
  },
  {
    name: "Pro",
    price: "$450/month",
    description: "Trialing until November 26",
    features: [
      "Everything in Free",
      "Agent",
      "Assistant",
      "Autopilot",
      "Preview deployments",
      "Admin APIs",
    ],
    action: "Upgrade",
    actionVariant: "primary" as const,
    disabled: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Scaling and global teams",
    features: [
      "Everything in Pro",
      "Automations",
      "SSO, SCIM & RBAC",
      "Performance SLA",
      "Advanced insights",
      "Enterprise security & legal",
      "Migration & support",
    ],
    action: "Contact us",
    actionVariant: "secondary" as const,
    disabled: false,
  },
]

export function BillingSettings() {
  return (
    <SettingsPage className="gap-10">
      <h1 className="sr-only">Billing</h1>
      <section className="flex flex-col gap-2.5">
        <SectionLabel as="h2">Plan</SectionLabel>
        <div className="grid gap-2 md:grid-cols-3">
          {plans.map((plan) => (
            <Card key={plan.name} className="gap-4 p-4 shadow-weak">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-body-lg-strong text-foreground">
                    {plan.name}
                  </h3>
                  <span className="rounded-sm bg-muted px-1.5 py-0.5 text-meta-sm text-muted-foreground">
                    {plan.price}
                  </span>
                  {plan.name === "Pro" ? (
                    <span className="ml-auto flex items-center gap-1.5 text-meta-sm text-muted-foreground">
                      Yearly
                      <Switch
                        aria-label="Yearly billing"
                        size="small"
                        defaultChecked
                      />
                    </span>
                  ) : null}
                </div>
                <p
                  className={
                    plan.name === "Pro"
                      ? "text-meta text-warning"
                      : "text-meta-sm text-muted-foreground"
                  }
                >
                  {plan.description}
                </p>
              </div>
              <ul className="flex flex-1 flex-col gap-2.5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-body text-muted-foreground"
                  >
                    <Check
                      className="size-3.5 shrink-0 text-icon"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.actionVariant}
                size="base"
                disabled={plan.disabled}
                className="w-full"
              >
                {plan.action}
              </Button>
            </Card>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-2.5">
        <SectionLabel>Usage</SectionLabel>
        <Card className="gap-0 divide-y divide-border p-0 shadow-weak">
          <div className="flex items-center justify-between gap-4 p-4">
            <div className="flex min-w-0 flex-col gap-0.5">
              <p className="text-body-lg text-foreground">Alert</p>
              <p className="text-body text-muted-foreground">
                Email admins when total usage crosses threshold across
                organization.
              </p>
            </div>
            <div className="flex w-36 shrink-0 items-center overflow-hidden rounded-md border border-input bg-surface-raised shadow-weak">
              <input
                aria-label="Usage alert threshold"
                inputMode="decimal"
                className="h-8 min-w-0 flex-1 bg-transparent px-2 text-body text-foreground outline-none placeholder:text-muted-foreground"
                placeholder="80"
              />
              <span className="flex h-full items-center border-l border-border bg-muted px-2 text-body text-muted-foreground">
                %
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2 p-4 pb-2">
              <span className="flex size-5 items-center justify-center rounded-md bg-brand text-brand-foreground">
                <Leaf className="size-3" aria-hidden="true" />
              </span>
              <span className="text-body-lg text-foreground">
                minthe-starter-kit
              </span>
            </div>
            <div className="flex items-start justify-between gap-4 px-4 pt-2 pb-4">
              <div className="flex min-w-0 flex-col gap-0.5">
                <p className="text-body-lg text-foreground">Overlay</p>
                <p className="text-body text-muted-foreground">
                  Spend limits are unavailable for hobby plans and in-trial Pro
                  plans.
                </p>
              </div>
              <Switch aria-label="Spend limit" disabled className="shrink-0" />
            </div>
          </div>
        </Card>
      </section>
    </SettingsPage>
  )
}

export function ApiKeysSettings() {
  return (
    <SettingsPage className="gap-10">
      <h1 className="sr-only">API keys</h1>
      <section className="flex flex-col gap-2.5">
        <SectionLabel>Project</SectionLabel>
        <Card className="gap-0 p-0 shadow-weak">
          <div className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between md:gap-8">
            <div className="flex min-w-0 gap-3">
              <CardIcon className="size-8 shrink-0">
                <Hash className="size-4" />
              </CardIcon>
              <div className="flex min-w-0 flex-col gap-0.5">
                <p className="text-body-lg text-foreground">Project ID</p>
                <p className="text-body text-muted-foreground">
                  Your unique application identifier.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Input
                aria-label="Project ID"
                readOnly
                value="6af51bb0b5d93c1125a42121"
                className="w-64 font-mono text-meta-sm"
              />
              <Button
                variant="ghost"
                size="base"
                shape="square"
                aria-label="Copy project ID"
                title="Copy project ID"
                className="shrink-0"
              >
                <Copy aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Card>
      </section>

      <section className="flex flex-col gap-2.5">
        <SectionLabel>Admin API keys</SectionLabel>
        <Card className="gap-0 p-0 shadow-weak">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4">
            <div className="flex max-w-md min-w-0 flex-col gap-0.5">
              <h2 className="text-body-lg-strong text-foreground">
                Admin keys
              </h2>
              <p className="text-body text-muted-foreground">
                Server-side keys for updates, previews, automations, agent jobs
                and analytics exports. Copy a key when it is created; it is not
                shown again.{" "}
                <Link
                  href="/settings/api-keys"
                  className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 outline-none focus-visible:shadow-focus-ring"
                >
                  Learn more
                  <ArrowUpRight
                    className="size-3.5 text-icon"
                    aria-hidden="true"
                  />
                </Link>
              </p>
            </div>
            <Button variant="primary" size="base">
              <Plus aria-hidden="true" />
              Create key
            </Button>
          </div>
        </Card>
      </section>

      <section className="flex flex-col gap-2.5">
        <SectionLabel>Assistant API keys</SectionLabel>
        <Card className="gap-0 p-0 shadow-weak">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4">
            <div className="flex max-w-md min-w-0 flex-col gap-0.5">
              <h2 className="text-body-lg-strong text-foreground">
                Assistant keys
              </h2>
              <p className="text-body text-muted-foreground">
                Keys for assistant messages, search and page content. Proxy
                requests through your backend in production instead of
                embedding the key client-side. Copy a key when it is created; it
                is not shown again.
              </p>
            </div>
            <Button variant="primary" size="base">
              <Plus aria-hidden="true" />
              Create key
            </Button>
          </div>
        </Card>
      </section>
    </SettingsPage>
  )
}

const notificationGroups = [
  {
    label: "Comments",
    items: [
      {
        title: "New comment on page",
        description: "Someone leaves a comment on a page you have access to.",
        defaultChecked: true,
      },
      {
        title: "Reaction to your comment",
        description: "Someone reacts to a comment you wrote.",
      },
      {
        title: "Reply to a thread you follow",
        description: "Someone replies in a thread you started or joined.",
        defaultChecked: true,
      },
      {
        title: "Comment @mention",
        description: "Someone mentions you directly in a comment.",
        defaultChecked: true,
      },
      {
        title: "Thread resolution",
        description: "A thread you are part of is marked as resolved.",
        defaultChecked: true,
      },
    ],
  },
  {
    label: "Pages",
    items: [
      {
        title: "Page @mention",
        description:
          "Someone mentions you in the content of a page you have access to.",
        defaultChecked: true,
      },
      {
        title: "Review request",
        description:
          "Someone asks you to review their changes before they are published.",
        defaultChecked: true,
      },
    ],
  },
  {
    label: "Suggestions",
    items: [
      {
        title: "New suggestion submitted",
        description: "Someone proposes an edit to your page.",
        defaultChecked: true,
      },
      {
        title: "Suggestion accepted",
        description: "A suggestion you made is accepted.",
        defaultChecked: true,
      },
    ],
  },
  {
    label: "Automation runs",
    items: [
      {
        title: "Automation run finished",
        description: "An Autopilot run finished successfully.",
        defaultChecked: true,
      },
      {
        title: "Automation run failed",
        description: "An Autopilot run failed and needs attention.",
        defaultChecked: true,
      },
    ],
  },
  {
    label: "General product feedback",
    items: [
      {
        title: "Product updates",
        description: "Occasional announcements about new Minthe features.",
      },
      {
        title: "Feature announcements",
        description: "News about upcoming releases and early access.",
      },
    ],
  },
]

export function NotificationsSettings() {
  return (
    <SettingsPage className="gap-10">
      <h1 className="sr-only">Notifications</h1>
      {notificationGroups.map((group) => (
        <section key={group.label} className="flex flex-col gap-2.5">
          <SectionLabel>{group.label}</SectionLabel>
          <Card className="gap-0 divide-y divide-border p-0 shadow-weak">
            {group.items.map((item) => (
              <SwitchRow
                key={item.title}
                title={item.title}
                description={item.description}
                defaultChecked={item.defaultChecked}
              />
            ))}
          </Card>
        </section>
      ))}
    </SettingsPage>
  )
}

export function PlaceholderSettings({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <SettingsPage className="gap-2">
      <SectionLabel as="h1">{title}</SectionLabel>
      <Card className="gap-1 p-4 shadow-weak">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
      </Card>
    </SettingsPage>
  )
}
