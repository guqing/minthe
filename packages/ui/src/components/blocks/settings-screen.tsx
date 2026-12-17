"use client"

import * as React from "react"
import {
  AlertTriangle,
  Check,
  ChevronRight,
  Copy,
  CreditCard,
  Globe,
  Home,
  Settings,
  Hash,
  KeyRound,
  PenLine,
  Plus,
  Sparkles,
  ThumbsUp,
} from "lucide-react"
import { cn } from "@/lib/cn"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

type SwitchProps = React.ComponentProps<typeof Switch>

function SettingsScreen({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="settings-screen"
      data-component="settings-screen"
      className={cn(
        "flex h-full min-h-[560px] w-full overflow-hidden bg-background text-foreground",
        className
      )}
      {...props}
    >
      <div
        data-slot="settings-rail"
        aria-hidden="true"
        className="hidden w-14 shrink-0 flex-col items-center gap-2 border-r border-border bg-rail py-3 sm:flex"
      >
        <span className="flex size-8 items-center justify-center rounded-md text-icon [&_svg]:size-4">
          <Home aria-hidden="true" />
        </span>
        <span className="flex size-8 items-center justify-center rounded-md bg-card text-foreground shadow-weak [&_svg]:size-4">
          <Settings aria-hidden="true" />
        </span>
      </div>
      {children}
    </div>
  )
}

export interface SettingsSidebarProps
  extends Omit<React.ComponentProps<"aside">, "title"> {
  title?: React.ReactNode
}

function SettingsSidebar({
  title = "Settings",
  className,
  children,
  "aria-label": ariaLabel,
  ...props
}: SettingsSidebarProps) {
  return (
    <aside
      data-slot="settings-sidebar"
      aria-label={
        ariaLabel ?? (typeof title === "string" ? title : undefined)
      }
      className={cn(
        "flex w-[280px] shrink-0 flex-col gap-5 overflow-y-auto border-r border-sidebar-border bg-sidebar px-3 py-4 text-sidebar-foreground",
        className
      )}
      {...props}
    >
      <div
        data-slot="settings-sidebar-title"
        className="px-2 text-label text-muted-foreground"
      >
        {title}
      </div>
      {children}
    </aside>
  )
}

export interface SettingsSidebarSectionProps
  extends Omit<React.ComponentProps<"div">, "title"> {
  title: React.ReactNode
}

function SettingsSidebarSection({
  title,
  className,
  children,
  ...props
}: SettingsSidebarSectionProps) {
  return (
    <div
      data-slot="settings-sidebar-section"
      className={cn("flex flex-col gap-0.5", className)}
      {...props}
    >
      <div
        data-slot="settings-sidebar-section-title"
        className="px-2 pb-1 text-meta text-muted-foreground"
      >
        {title}
      </div>
      {children}
    </div>
  )
}

export interface SettingsSidebarItemProps {
  icon?: React.ReactNode
  active?: boolean
  href?: string
  disabled?: boolean
  onSelect?: () => void
  children: React.ReactNode
  className?: string
}

function SettingsSidebarItem({
  icon,
  active = false,
  href,
  disabled = false,
  onSelect,
  children,
  className,
}: SettingsSidebarItemProps) {
  const classes = cn(
    "flex h-8 w-full items-center gap-2 rounded-sm px-2 text-left text-body outline-none transition-colors",
    active
      ? "bg-accent text-foreground"
      : "text-muted-foreground hover:bg-accent hover:text-foreground",
    "focus-visible:shadow-focus-ring",
    "data-disabled:pointer-events-none data-disabled:opacity-50",
    "[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon",
    className
  )
  const content = (
    <>
      {icon}
      <span className="min-w-0 flex-1 truncate">{children}</span>
    </>
  )

  if (href) {
    return (
      <a
        data-slot="settings-sidebar-item"
        data-active={active ? "" : undefined}
        data-disabled={disabled ? "" : undefined}
        aria-current={active ? "page" : undefined}
        aria-disabled={disabled || undefined}
        href={disabled ? undefined : href}
        onClick={disabled ? (event) => event.preventDefault() : undefined}
        className={classes}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      type="button"
      data-slot="settings-sidebar-item"
      data-active={active ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      aria-current={active ? "page" : undefined}
      disabled={disabled}
      onClick={onSelect}
      className={classes}
    >
      {content}
    </button>
  )
}

export interface SettingsSidebarCardProps {
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  href?: string
  onSelect?: () => void
  className?: string
}

function SettingsSidebarCard({
  icon,
  title,
  description,
  href,
  onSelect,
  className,
}: SettingsSidebarCardProps) {
  const classes = cn(
    "flex w-full items-start gap-2.5 rounded-lg border border-border bg-card p-3 text-left text-card-foreground shadow-weak outline-none transition-colors hover:bg-card-hover focus-visible:shadow-focus-ring",
    className
  )
  const content = (
    <>
      {icon ? (
        <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center text-icon [&_svg]:size-4">
          {icon}
        </span>
      ) : null}
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-label text-foreground">{title}</span>
        {description ? (
          <span className="text-meta-sm text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
      <ChevronRight
        aria-hidden="true"
        className="mt-0.5 size-4 shrink-0 text-icon"
      />
    </>
  )

  if (href) {
    return (
      <a
        data-slot="settings-sidebar-card"
        href={href}
        className={classes}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      type="button"
      data-slot="settings-sidebar-card"
      onClick={onSelect}
      className={classes}
    >
      {content}
    </button>
  )
}

function SettingsMain({
  className,
  ...props
}: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="settings-main"
      className={cn(
        "flex min-w-0 flex-1 flex-col overflow-y-auto bg-background",
        className
      )}
      {...props}
    />
  )
}

function SettingsContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="settings-content"
      className={cn(
        "mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-8",
        className
      )}
      {...props}
    />
  )
}

export interface SettingsHeaderProps {
  breadcrumb?: string[]
  title: React.ReactNode
  description?: React.ReactNode
  className?: string
}

function SettingsHeader({
  breadcrumb = [],
  title,
  description,
  className,
}: SettingsHeaderProps) {
  return (
    <header
      data-slot="settings-header"
      className={cn("flex flex-col gap-2", className)}
    >
      {breadcrumb.length > 0 ? (
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-meta-sm text-muted-foreground">
            {breadcrumb.map((item, index) => {
              const isLast = index === breadcrumb.length - 1
              return (
                <li
                  key={`${item}-${index}`}
                  className="flex items-center gap-1.5"
                >
                  <span aria-current={isLast ? "page" : undefined}>
                    {item}
                  </span>
                  {!isLast ? (
                    <ChevronRight aria-hidden="true" className="size-3.5" />
                  ) : null}
                </li>
              )
            })}
          </ol>
        </nav>
      ) : null}
      <h1 data-slot="settings-title" className="text-heading text-foreground">
        {title}
      </h1>
      {description ? (
        <p className="text-body text-muted-foreground">{description}</p>
      ) : null}
    </header>
  )
}

export interface SettingsSectionProps
  extends Omit<React.ComponentProps<"section">, "title"> {
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
}

function SettingsSection({
  title,
  description,
  action,
  className,
  children,
  ...props
}: SettingsSectionProps) {
  const headingId = React.useId()
  return (
    <section
      data-slot="settings-section"
      aria-labelledby={headingId}
      className={cn("flex flex-col gap-2", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <h2
          id={headingId}
          data-slot="settings-section-title"
          className="text-body text-muted-foreground"
        >
          {title}
        </h2>
        {action}
      </div>
      {description ? (
        <p className="text-meta-sm text-muted-foreground">{description}</p>
      ) : null}
      {children}
    </section>
  )
}

function SettingsCard({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="settings-card"
      className={cn(
        "flex flex-col rounded-lg border border-border bg-card [&>*+*]:border-t [&>*+*]:border-border",
        className
      )}
      {...props}
    />
  )
}

export interface SettingsRowProps {
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  disabled?: boolean
  destructive?: boolean
  className?: string
}

function SettingsRow({
  icon,
  title,
  description,
  action,
  disabled = false,
  destructive = false,
  className,
}: SettingsRowProps) {
  return (
    <div
      data-slot="settings-row"
      data-disabled={disabled ? "" : undefined}
      data-destructive={destructive ? "" : undefined}
      className={cn(
        "flex items-center gap-3 px-4 py-3",
        disabled && "opacity-50",
        className
      )}
    >
      {icon ? (
        <div
          data-slot="settings-row-icon"
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-icon [&_svg]:size-4"
        >
          {icon}
        </div>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div
          data-slot="settings-row-title"
          className={cn(
            "text-body text-foreground",
            destructive && "text-destructive"
          )}
        >
          {title}
        </div>
        {description ? (
          <p
            data-slot="settings-row-description"
            className="text-meta-sm text-muted-foreground"
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? (
        <div
          data-slot="settings-row-action"
          className="ml-auto flex shrink-0 items-center gap-2"
        >
          {action}
        </div>
      ) : null}
    </div>
  )
}

export interface SettingsSwitchRowProps
  extends Pick<
    SwitchProps,
    | "checked"
    | "defaultChecked"
    | "onCheckedChange"
    | "disabled"
    | "name"
    | "required"
    | "readOnly"
  > {
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  id?: string
  className?: string
}

function SettingsSwitchRow({
  icon,
  title,
  description,
  id,
  className,
  checked,
  defaultChecked,
  onCheckedChange,
  disabled = false,
  name,
  required,
  readOnly,
}: SettingsSwitchRowProps) {
  const generatedId = React.useId()
  const controlId = id ?? generatedId
  const descriptionId = description ? `${controlId}-description` : undefined

  return (
    <div
      data-slot="settings-row"
      data-row-type="switch"
      data-disabled={disabled ? "" : undefined}
      className={cn(
        "flex items-center gap-3 px-4 py-3",
        disabled && "opacity-50",
        className
      )}
    >
      {icon ? (
        <div
          data-slot="settings-row-icon"
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-icon [&_svg]:size-4"
        >
          {icon}
        </div>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <label
          data-slot="settings-row-title"
          htmlFor={controlId}
          className="cursor-pointer text-body text-foreground"
        >
          {title}
        </label>
        {description ? (
          <p
            id={descriptionId}
            data-slot="settings-row-description"
            className="text-meta-sm text-muted-foreground"
          >
            {description}
          </p>
        ) : null}
      </div>
      <div
        data-slot="settings-row-action"
        className="ml-auto flex shrink-0 items-center gap-2"
      >
        <Switch
          id={controlId}
          name={name}
          checked={checked}
          defaultChecked={defaultChecked}
          onCheckedChange={onCheckedChange}
          disabled={disabled}
          required={required}
          readOnly={readOnly}
          aria-describedby={descriptionId}
        />
      </div>
    </div>
  )
}

export interface SettingsSelectOption {
  label: string
  value: string
}

export interface SettingsSelectRowProps {
  icon?: React.ReactNode
  title: string
  description?: React.ReactNode
  options: SettingsSelectOption[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  placeholder?: string
  disabled?: boolean
  className?: string
}

function SettingsSelectRow({
  icon,
  title,
  description,
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  disabled = false,
  className,
}: SettingsSelectRowProps) {
  const items = React.useMemo(
    () =>
      options.map((option) => ({
        label: option.label,
        value: option.value,
      })),
    [options]
  )

  return (
    <SettingsRow
      icon={icon}
      title={title}
      description={description}
      disabled={disabled}
      className={className}
      action={
        <Select
          items={items}
          value={value}
          defaultValue={defaultValue}
          onValueChange={onValueChange}
          disabled={disabled}
        >
          <SelectTrigger aria-label={title} className="w-44">
            <SelectValue placeholder={placeholder ?? "Select"} />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      }
    />
  )
}

export interface SettingsDangerZoneProps {
  title?: string
  description?: React.ReactNode
  actionLabel: string
  onAction?: () => void
  disabled?: boolean
  className?: string
}

function SettingsDangerZone({
  title = "Danger zone",
  description,
  actionLabel,
  onAction,
  disabled = false,
  className,
}: SettingsDangerZoneProps) {
  return (
    <section
      data-slot="settings-danger-zone"
      aria-label={title}
      className={cn(
        "flex flex-col gap-2 rounded-lg border border-destructive-border bg-destructive-surface p-4",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h2 className="text-label text-destructive">{title}</h2>
          {description ? (
            <p className="text-meta-sm text-destructive/80">{description}</p>
          ) : null}
        </div>
        <Button
          variant="destructive"
          size="base"
          disabled={disabled}
          onClick={onAction}
        >
          {actionLabel}
        </Button>
      </div>
    </section>
  )
}

export interface DomainSetupSectionProps {
  defaultDomains?: string[]
  onAddDomain?: (domain: string) => void
  className?: string
}

function DomainSetupSection({
  defaultDomains = [],
  onAddDomain,
  className,
}: DomainSetupSectionProps) {
  const [domains, setDomains] = React.useState<string[]>(defaultDomains)
  const [value, setValue] = React.useState("")
  const trimmed = value.trim()
  const inputId = React.useId()

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!trimmed) return
    setDomains((current) => [...current, trimmed])
    setValue("")
    onAddDomain?.(trimmed)
  }

  return (
    <SettingsSection title="Custom domain" className={className}>
      <SettingsCard>
        <form
          data-slot="domain-setup-form"
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 p-4"
        >
          <Field>
            <FieldLabel htmlFor={inputId}>Site address</FieldLabel>
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="text-meta-sm text-muted-foreground"
              >
                https://
              </span>
              <Input
                id={inputId}
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="yourdomain.com/docs"
                autoComplete="off"
              />
            </div>
            <FieldDescription>
              Enter a domain or subdomain. To use a base path, include it after
              the domain: example.com/docs.
            </FieldDescription>
          </Field>
          <div className="flex justify-end">
            <Button
              type="submit"
              variant="primary"
              size="base"
              disabled={!trimmed}
            >
              <Plus aria-hidden="true" />
              Add domain
            </Button>
          </div>
          {domains.length > 0 ? (
            <ul
              data-slot="domain-list"
              aria-label="Added domains"
              className="flex flex-col gap-2 border-t border-border pt-3"
            >
              {domains.map((domain, index) => (
                <li
                  key={`${domain}-${index}`}
                  data-slot="domain-list-item"
                  className="flex items-center justify-between gap-2 text-body"
                >
                  <span className="truncate font-mono text-code-sm">
                    {domain}
                  </span>
                  <Badge variant="info" size="small">
                    Pending
                  </Badge>
                </li>
              ))}
            </ul>
          ) : null}
        </form>
      </SettingsCard>
    </SettingsSection>
  )
}

export interface SiteSectionProps {
  defaultProjectName?: string
  onSave?: (name: string) => void
  className?: string
}

function SiteSection({
  defaultProjectName = "Mintlify Starter Kit",
  onSave,
  className,
}: SiteSectionProps) {
  const [savedName, setSavedName] = React.useState(defaultProjectName)
  const [projectName, setProjectName] = React.useState(defaultProjectName)
  const [saved, setSaved] = React.useState(false)
  const [thumbs, setThumbs] = React.useState(false)
  const [editSuggestions, setEditSuggestions] = React.useState(false)
  const [raiseIssues, setRaiseIssues] = React.useState(false)
  const [agentFeedback, setAgentFeedback] = React.useState(true)
  const inputId = React.useId()
  const dirty = projectName !== savedName

  const handleSave = () => {
    if (!dirty) return
    setSavedName(projectName)
    setSaved(true)
    onSave?.(projectName)
  }

  return (
    <div data-slot="site-section" className={cn("flex flex-col gap-8", className)}>
      <SettingsSection title="Site">
        <SettingsCard>
          <SettingsRow
            title="Project name"
            description="Shown in the topbar of your docs."
            action={
              <div className="flex items-center gap-2">
                <Input
                  id={inputId}
                  aria-label="Project name"
                  value={projectName}
                  onChange={(event) => {
                    setProjectName(event.target.value)
                    setSaved(false)
                  }}
                  className="w-56"
                />
                <Button
                  variant="primary"
                  size="base"
                  disabled={!dirty}
                  onClick={handleSave}
                >
                  Save
                </Button>
                <span
                  role="status"
                  aria-live="polite"
                  className="text-meta-sm text-muted-foreground"
                >
                  {saved && !dirty ? "Saved" : ""}
                </span>
              </div>
            }
          />
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title="Feedback">
        <SettingsCard>
          <SettingsSwitchRow
            icon={<ThumbsUp aria-hidden="true" />}
            title="Thumbs rating"
            description="Enable thumbs up/down on your site"
            checked={thumbs}
            onCheckedChange={setThumbs}
          />
          <SettingsSwitchRow
            icon={<PenLine aria-hidden="true" />}
            title="Edit suggestions"
            description="This feature is only available for public GitHub repositories"
            checked={editSuggestions}
            onCheckedChange={setEditSuggestions}
          />
          <SettingsSwitchRow
            icon={<AlertTriangle aria-hidden="true" />}
            title="Raise issues"
            description="This feature is only available for public GitHub repositories"
            checked={raiseIssues}
            onCheckedChange={setRaiseIssues}
          />
          <SettingsSwitchRow
            icon={<Sparkles aria-hidden="true" />}
            title="Agent feedback"
            description="Let AI agents report docs issues through your MCP server"
            checked={agentFeedback}
            onCheckedChange={setAgentFeedback}
          />
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title="Language routing">
        <SettingsCard>
          <SettingsSelectRow
            icon={<Globe aria-hidden="true" />}
            title="Language routing"
            description="Send visitors to the version of a page in their browser language."
            options={[
              { label: "Auto-route by language", value: "auto" },
              { label: "Off", value: "off" },
            ]}
            defaultValue="auto"
          />
        </SettingsCard>
      </SettingsSection>
    </div>
  )
}

export type BillingPlan = "free" | "pro" | "enterprise"

const BILLING_PLANS: {
  id: BillingPlan
  name: string
  price: string
  note?: string
  description: string
  features: string[]
}[] = [
  {
    id: "free",
    name: "Free",
    price: "$0/month",
    description: "Individuals and small teams",
    features: ["Full platform", "Custom domain", "Web editor", "MCP server"],
  },
  {
    id: "pro",
    name: "Pro",
    price: "$450/month",
    note: "Yearly",
    description: "Everything in Free",
    features: ["Agent", "Assistant", "Preview deployments", "Admin APIs"],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    description: "Scaling and global teams",
    features: ["Everything in Pro", "Automations", "SSO, SCIM & RBAC", "Performance SLA"],
  },
]

export interface BillingSectionProps {
  defaultPlan?: BillingPlan
  currentPlan?: BillingPlan
  onPlanChange?: (plan: BillingPlan) => void
  onUpgrade?: (plan: BillingPlan) => void
  onContact?: () => void
  className?: string
}

function BillingSection({
  defaultPlan = "free",
  currentPlan = "free",
  onPlanChange,
  onUpgrade,
  onContact,
  className,
}: BillingSectionProps) {
  const [plan, setPlan] = React.useState<BillingPlan>(defaultPlan)

  return (
    <div data-slot="billing-section" className={cn("flex flex-col gap-8", className)}>
      <SettingsSection title="Plan">
        <RadioGroup
          aria-label="Plan"
          value={plan}
          onValueChange={(value) => {
            const next = value as BillingPlan
            setPlan(next)
            onPlanChange?.(next)
          }}
          className="grid gap-3 md:grid-cols-3"
        >
          {BILLING_PLANS.map((item) => {
            const selected = plan === item.id
            const isCurrent = item.id === currentPlan
            return (
              <div
                key={item.id}
                data-slot="billing-plan-card"
                data-selected={selected ? "" : undefined}
                className={cn(
                  "flex flex-col gap-3 rounded-lg border bg-card p-4 shadow-weak",
                  selected ? "border-ring" : "border-border"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <label className="flex cursor-pointer items-center gap-2 text-heading-sm text-foreground">
                    <RadioGroupItem value={item.id} aria-label={item.name} />
                    {item.name}
                  </label>
                  {isCurrent ? (
                    <Badge variant="secondary" size="small">
                      Current plan
                    </Badge>
                  ) : null}
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-subheading tabular-nums text-foreground">
                    {item.price}
                  </span>
                  {item.note ? (
                    <span className="text-meta-sm text-muted-foreground">
                      {item.note}
                    </span>
                  ) : null}
                </div>
                <p className="text-meta-sm text-muted-foreground">
                  {item.description}
                </p>
                <ul className="flex flex-col gap-1 text-meta-sm text-foreground">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-1.5">
                      <Check
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-icon"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-1">
                  {isCurrent ? (
                    <Button variant="secondary" size="base" disabled className="w-full">
                      Current plan
                    </Button>
                  ) : item.id === "enterprise" ? (
                    <Button
                      variant="secondary"
                      size="base"
                      className="w-full"
                      onClick={onContact}
                    >
                      Contact us
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      size="base"
                      className="w-full"
                      onClick={() => onUpgrade?.(item.id)}
                    >
                      Upgrade
                    </Button>
                  )}
                </div>
              </div>
            )
          })}
        </RadioGroup>
      </SettingsSection>

      <SettingsSection title="Usage">
        <SettingsCard>
          <SettingsRow
            icon={<CreditCard aria-hidden="true" />}
            title="Alert"
            description="Email admins when total usage crosses threshold across organization."
            action={
              <div className="flex items-center gap-1.5">
                <div className="w-20 text-right tabular-nums">
                  <Input
                    aria-label="Usage alert threshold"
                    type="number"
                    min={1}
                    max={100}
                    defaultValue={80}
                    className="w-full"
                  />
                </div>
                <span className="text-meta-sm text-muted-foreground">%</span>
              </div>
            }
          />
        </SettingsCard>
      </SettingsSection>
    </div>
  )
}

export interface ApiKeysSectionProps {
  projectId?: string
  onCreateKey?: (kind: "admin" | "assistant") => void
  className?: string
}

function ApiKeysSection({
  projectId = "6af51bb0b5d93c1125a42121",
  onCreateKey,
  className,
}: ApiKeysSectionProps) {
  const [copied, setCopied] = React.useState(false)
  const [keys, setKeys] = React.useState<
    { id: number; kind: "admin" | "assistant" }[]
  >([])

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(projectId)
    } catch {
      // Clipboard access is optional in restricted environments.
    }
    setCopied(true)
  }

  const handleCreate = (kind: "admin" | "assistant") => {
    setKeys((current) => [...current, { id: current.length + 1, kind }])
    onCreateKey?.(kind)
  }

  return (
    <div data-slot="api-keys-section" className={cn("flex flex-col gap-8", className)}>
      <SettingsSection title="Project">
        <SettingsCard>
          <SettingsRow
            icon={<Hash aria-hidden="true" />}
            title="Project ID"
            description="Your unique application identifier."
            action={
              <div className="flex items-center gap-2">
                <div className="w-56 font-mono text-code-sm">
                  <Input
                    readOnly
                    aria-label="Project ID"
                    value={projectId}
                    className="w-full"
                  />
                </div>
                <Button
                  variant="ghost"
                  size="small"
                  shape="square"
                  aria-label="Copy project ID"
                  onClick={handleCopy}
                >
                  <Copy aria-hidden="true" />
                </Button>
                <span
                  role="status"
                  aria-live="polite"
                  className="text-meta-sm text-muted-foreground"
                >
                  {copied ? "Copied" : ""}
                </span>
              </div>
            }
          />
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title="Admin API keys">
        <SettingsCard>
          <SettingsRow
            icon={<KeyRound aria-hidden="true" />}
            title="Admin keys"
            description="Server-side keys for updates, previews, automations, agent jobs and analytics exports. Copy a key when it is created; it is not shown again."
            action={
              <Button
                variant="primary"
                size="base"
                onClick={() => handleCreate("admin")}
              >
                <Plus aria-hidden="true" />
                Create key
              </Button>
            }
          />
          {keys
            .filter((key) => key.kind === "admin")
            .map((key) => (
              <SettingsRow
                key={`admin-${key.id}`}
                title={`Admin key ${key.id}`}
                description="Copy this key now. It will not be shown again."
                action={
                  <Badge variant="success" size="small">
                    Created
                  </Badge>
                }
              />
            ))}
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title="Assistant API keys">
        <SettingsCard>
          <SettingsRow
            icon={<Sparkles aria-hidden="true" />}
            title="Assistant keys"
            description="Keys for assistant messages, search and page content. Proxy requests through your backend in production instead of embedding the key client-side."
            action={
              <Button
                variant="primary"
                size="base"
                onClick={() => handleCreate("assistant")}
              >
                <Plus aria-hidden="true" />
                Create key
              </Button>
            }
          />
          {keys
            .filter((key) => key.kind === "assistant")
            .map((key) => (
              <SettingsRow
                key={`assistant-${key.id}`}
                title={`Assistant key ${key.id}`}
                description="Copy this key now. It will not be shown again."
                action={
                  <Badge variant="success" size="small">
                    Created
                  </Badge>
                }
              />
            ))}
        </SettingsCard>
      </SettingsSection>
    </div>
  )
}

export type NotificationKey =
  | "new_comment"
  | "reaction_to_comment"
  | "reply_to_thread"
  | "comment_mention"
  | "thread_resolution"
  | "page_mention"
  | "review_request"
  | "suggestion_submitted"
  | "suggestion_accepted"
  | "suggestion_rejected"
  | "run_succeeded"
  | "run_failed"
  | "positive_feedback"
  | "negative_feedback"

const NOTIFICATION_GROUPS: {
  title: string
  items: {
    key: NotificationKey
    title: string
    description: string
    defaultChecked: boolean
  }[]
}[] = [
  {
    title: "Comments",
    items: [
      {
        key: "new_comment",
        title: "New comment on page",
        description: "Someone leaves a comment on a page you have access to.",
        defaultChecked: true,
      },
      {
        key: "reaction_to_comment",
        title: "Reaction to your comment",
        description: "Someone reacts to a comment you wrote.",
        defaultChecked: false,
      },
      {
        key: "reply_to_thread",
        title: "Reply to a thread you follow",
        description: "Someone replies in a thread you started or joined.",
        defaultChecked: true,
      },
      {
        key: "comment_mention",
        title: "Comment @mention",
        description: "Someone mentions you directly in a comment.",
        defaultChecked: true,
      },
      {
        key: "thread_resolution",
        title: "Thread resolution",
        description: "A thread you are part of is marked as resolved.",
        defaultChecked: true,
      },
    ],
  },
  {
    title: "Pages",
    items: [
      {
        key: "page_mention",
        title: "Page @mention",
        description: "Someone mentions you in the content of a page you have access to.",
        defaultChecked: true,
      },
      {
        key: "review_request",
        title: "Review request",
        description: "Someone asks you to review their changes before they are published.",
        defaultChecked: true,
      },
    ],
  },
  {
    title: "Suggestions",
    items: [
      {
        key: "suggestion_submitted",
        title: "New suggestion submitted",
        description: "Someone proposes an edit to your page.",
        defaultChecked: true,
      },
      {
        key: "suggestion_accepted",
        title: "Suggestion accepted",
        description: "A suggestion you made is accepted.",
        defaultChecked: true,
      },
      {
        key: "suggestion_rejected",
        title: "Suggestion rejected",
        description: "A suggestion you made is rejected.",
        defaultChecked: false,
      },
    ],
  },
  {
    title: "Automation runs",
    items: [
      {
        key: "run_succeeded",
        title: "Run succeeded",
        description: "An automation finishes its run without errors.",
        defaultChecked: true,
      },
      {
        key: "run_failed",
        title: "Run failed",
        description: "An automation stops early or ends with an error.",
        defaultChecked: true,
      },
    ],
  },
  {
    title: "General product feedback",
    items: [
      {
        key: "positive_feedback",
        title: "Positive feedback received",
        description: "A reader marks one of your pages as helpful.",
        defaultChecked: true,
      },
      {
        key: "negative_feedback",
        title: "Negative feedback received",
        description: "A reader marks one of your pages as unhelpful.",
        defaultChecked: false,
      },
    ],
  },
]

function buildDefaultNotifications(
  overrides?: Partial<Record<NotificationKey, boolean>>
) {
  const result: Record<NotificationKey, boolean> = {
    new_comment: true,
    reaction_to_comment: false,
    reply_to_thread: true,
    comment_mention: true,
    thread_resolution: true,
    page_mention: true,
    review_request: true,
    suggestion_submitted: true,
    suggestion_accepted: true,
    suggestion_rejected: false,
    run_succeeded: true,
    run_failed: true,
    positive_feedback: true,
    negative_feedback: false,
  }
  for (const group of NOTIFICATION_GROUPS) {
    for (const item of group.items) {
      result[item.key] = item.defaultChecked
    }
  }
  return { ...result, ...overrides }
}

export interface NotificationsSectionProps {
  defaultPreferences?: Partial<Record<NotificationKey, boolean>>
  onPreferenceChange?: (key: NotificationKey, checked: boolean) => void
  className?: string
}

function NotificationsSection({
  defaultPreferences,
  onPreferenceChange,
  className,
}: NotificationsSectionProps) {
  const [preferences, setPreferences] = React.useState<
    Record<NotificationKey, boolean>
  >(() => buildDefaultNotifications(defaultPreferences))

  const handleChange = (key: NotificationKey, checked: boolean) => {
    setPreferences((current) => ({ ...current, [key]: checked }))
    onPreferenceChange?.(key, checked)
  }

  return (
    <div
      data-slot="notifications-section"
      className={cn("flex flex-col gap-8", className)}
    >
      {NOTIFICATION_GROUPS.map((group) => (
        <SettingsSection key={group.title} title={group.title}>
          <SettingsCard>
            {group.items.map((item) => (
              <SettingsSwitchRow
                key={item.key}
                title={item.title}
                description={item.description}
                checked={preferences[item.key]}
                onCheckedChange={(checked) =>
                  handleChange(item.key, Boolean(checked))
                }
              />
            ))}
          </SettingsCard>
        </SettingsSection>
      ))}
    </div>
  )
}

export {
  ApiKeysSection,
  BillingSection,
  DomainSetupSection,
  NotificationsSection,
  SettingsCard,
  SettingsContent,
  SettingsDangerZone,
  SettingsHeader,
  SettingsMain,
  SettingsRow,
  SettingsScreen,
  SettingsSection,
  SettingsSelectRow,
  SettingsSidebar,
  SettingsSidebarCard,
  SettingsSidebarItem,
  SettingsSidebarSection,
  SettingsSwitchRow,
  SiteSection,
}
