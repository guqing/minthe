"use client"

import * as React from "react"
import {
  Globe,
  HelpCircle,
  Home,
  Info,
  Plus,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react"
import { cn } from "@/lib/cn"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import { Switch } from "@/components/ui/switch"

export type AssistantBotProtection = "invisible" | "captcha"

export interface AssistantConfigValue {
  enabled: boolean
  supportEmail: string
  salesEmail: string
  contactForm: boolean
  searchDomains: boolean
  domains: string[]
  botProtection: AssistantBotProtection
  starterQuestions: string[]
}

export interface AssistantTrialBannerProps {
  title?: React.ReactNode
  description?: React.ReactNode
  onExplorePlans?: () => void
  onDismiss?: () => void
  className?: string
}

function AssistantTrialBanner({
  title = "Assistant is available as a trial.",
  description = "You have 100% of your free credits left, available until November 26, 2026.",
  onExplorePlans,
  onDismiss,
  className,
}: AssistantTrialBannerProps) {
  return (
    <section
      data-slot="assistant-trial-banner"
      aria-label="Trial"
      className={cn(
        "flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 shadow-weak",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-icon [&_svg]:size-4"
      >
        <Info aria-hidden="true" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="text-label text-foreground">{title}</p>
        <p className="text-meta-sm text-muted-foreground">{description}</p>
      </div>
      <Button
        variant="primary"
        size="base"
        onClick={onExplorePlans}
      >
        Explore plans
      </Button>
      <Button
        variant="ghost"
        size="small"
        shape="square"
        aria-label="Dismiss"
        onClick={onDismiss}
      >
        <X aria-hidden="true" />
      </Button>
    </section>
  )
}

interface ToggleRowProps {
  title: React.ReactNode
  badge?: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
  children?: React.ReactNode
}

function ToggleRow({
  title,
  badge,
  description,
  icon,
  checked,
  onCheckedChange,
  disabled = false,
  children,
}: ToggleRowProps) {
  const controlId = React.useId()
  return (
    <div
      data-slot="assistant-toggle-row"
      data-disabled={disabled ? "" : undefined}
      className="flex flex-col"
    >
      <div
        className={cn(
          "flex items-start gap-3 px-4 py-3",
          disabled && "opacity-50"
        )}
      >
        {icon ? (
          <div
            aria-hidden="true"
            className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-icon [&_svg]:size-4"
          >
            {icon}
          </div>
        ) : null}
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor={controlId}
              className="cursor-pointer text-label text-foreground"
            >
              {title}
            </label>
            {badge}
          </div>
          {description ? (
            <p className="text-body text-muted-foreground">{description}</p>
          ) : null}
        </div>
        <Switch
          id={controlId}
          checked={checked}
          onCheckedChange={(next) => onCheckedChange(Boolean(next))}
          disabled={disabled}
          className="mt-0.5"
        />
      </div>
      {children ? (
        <div data-slot="assistant-toggle-detail" className="px-4 pb-4">
          {children}
        </div>
      ) : null}
    </div>
  )
}

export interface AssistantConfigScreenProps {
  defaultEnabled?: boolean
  defaultSupportEmail?: string
  defaultSalesEmail?: string
  defaultContactForm?: boolean
  defaultSearchDomains?: boolean
  defaultDomains?: string[]
  defaultBotProtection?: AssistantBotProtection
  defaultStarterQuestions?: string[]
  showTrialBanner?: boolean
  onSave?: (value: AssistantConfigValue) => void
  onAddDomain?: (domain: string) => void
  onAddStarterQuestion?: (question: string) => void
  onExplorePlans?: () => void
  className?: string
}

function AssistantConfigScreen({
  defaultEnabled = true,
  defaultSupportEmail = "support@example.com",
  defaultSalesEmail = "sales@example.com",
  defaultContactForm = false,
  defaultSearchDomains = false,
  defaultDomains = [],
  defaultBotProtection = "invisible",
  defaultStarterQuestions = [],
  showTrialBanner = true,
  onSave,
  onAddDomain,
  onAddStarterQuestion,
  onExplorePlans,
  className,
}: AssistantConfigScreenProps) {
  const [enabled, setEnabled] = React.useState(defaultEnabled)
  const [supportEmail, setSupportEmail] = React.useState(defaultSupportEmail)
  const [salesEmail, setSalesEmail] = React.useState(defaultSalesEmail)
  const [savedEmails, setSavedEmails] = React.useState({
    supportEmail: defaultSupportEmail,
    salesEmail: defaultSalesEmail,
  })
  const [saved, setSaved] = React.useState(false)
  const [contactForm, setContactForm] = React.useState(defaultContactForm)
  const [searchDomains, setSearchDomains] = React.useState(defaultSearchDomains)
  const [domains, setDomains] = React.useState<string[]>(defaultDomains)
  const [domainInput, setDomainInput] = React.useState("")
  const [botProtection, setBotProtection] =
    React.useState<AssistantBotProtection>(defaultBotProtection)
  const [starterQuestions, setStarterQuestions] =
    React.useState<string[]>(defaultStarterQuestions)
  const [questionInput, setQuestionInput] = React.useState("")
  const [bannerVisible, setBannerVisible] = React.useState(showTrialBanner)
  const [savedStatus, setSavedStatus] = React.useState("")
  const uid = React.useId()
  const responseHeadingId = `${uid}-response-heading`
  const learnMoreId = `${uid}-learn-more`
  const botProtectionLabelId = `${uid}-bot-protection-label`

  const dirty =
    supportEmail !== savedEmails.supportEmail ||
    salesEmail !== savedEmails.salesEmail
  const canSave = dirty && Boolean(supportEmail.trim()) && Boolean(salesEmail.trim())
  const trimmedDomain = domainInput.trim()
  const trimmedQuestion = questionInput.trim()

  const buildValue = (): AssistantConfigValue => ({
    enabled,
    supportEmail,
    salesEmail,
    contactForm,
    searchDomains,
    domains,
    botProtection,
    starterQuestions,
  })

  const handleSave = () => {
    if (!canSave) return
    setSavedEmails({ supportEmail, salesEmail })
    setSaved(true)
    setSavedStatus("Saved")
    onSave?.(buildValue())
  }

  const handleAddDomain = () => {
    if (!trimmedDomain || domains.includes(trimmedDomain)) return
    setDomains((current) => [...current, trimmedDomain])
    setDomainInput("")
    onAddDomain?.(trimmedDomain)
  }

  const handleAddQuestion = () => {
    if (!trimmedQuestion || starterQuestions.length >= 3) return
    setStarterQuestions((current) => [...current, trimmedQuestion])
    setQuestionInput("")
    onAddStarterQuestion?.(trimmedQuestion)
  }

  return (
    <div
      data-slot="assistant-config-screen"
      data-component="assistant-config-screen"
      className={cn(
        "flex h-full min-h-[560px] w-full overflow-hidden bg-background text-foreground",
        className
      )}
    >
      <div
        data-slot="assistant-rail"
        aria-hidden="true"
        className="hidden w-14 shrink-0 flex-col items-center gap-2 border-r border-border bg-rail py-3 sm:flex"
      >
        <span className="flex size-8 items-center justify-center rounded-md text-icon [&_svg]:size-4">
          <Home aria-hidden="true" />
        </span>
        <span className="flex size-8 items-center justify-center rounded-md bg-card text-foreground shadow-weak [&_svg]:size-4">
          <Sparkles aria-hidden="true" />
        </span>
      </div>

      <aside
        data-slot="assistant-sidebar"
        aria-label="Assistant navigation"
        className="flex w-[280px] shrink-0 flex-col gap-4 overflow-y-auto border-r border-sidebar-border bg-sidebar px-3 py-4 text-sidebar-foreground"
      >
        <div className="px-2 text-label text-muted-foreground">Assistant</div>
        <nav aria-label="Assistant">
          <ul className="flex flex-col gap-0.5">
            <li>
              <button
                type="button"
                data-slot="assistant-nav-item"
                data-active=""
                aria-current="page"
                className="flex h-8 w-full items-center gap-2 rounded-sm bg-accent px-2 text-left text-body text-foreground outline-none focus-visible:shadow-focus-ring [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon"
              >
                <Sparkles aria-hidden="true" />
                Configure
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      <main
        data-slot="assistant-main"
        className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-background"
      >
        <div
          data-slot="assistant-content"
          className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-6 py-5"
        >
          <h1 className="sr-only">Assistant configuration</h1>
          {bannerVisible ? (
            <AssistantTrialBanner
              onExplorePlans={onExplorePlans}
              onDismiss={() => setBannerVisible(false)}
            />
          ) : null}

          <div
            data-slot="assistant-card"
            className="flex flex-col gap-0 rounded-lg border border-border bg-card shadow-weak [&>*+*]:border-t [&>*+*]:border-border"
          >
            <ToggleRow
              icon={<Sparkles aria-hidden="true" />}
              title="Assistant"
              badge={
                <Badge variant={enabled ? "success" : "secondary"} size="small">
                  {enabled ? "Enabled" : "Disabled"}
                </Badge>
              }
              description="AI chat on your docs site that answers reader questions using your content."
              checked={enabled}
              onCheckedChange={setEnabled}
            />
          </div>

          <section
            data-slot="assistant-section"
            aria-labelledby={responseHeadingId}
            className="flex flex-col gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <h2
                id={responseHeadingId}
                className="text-body text-muted-foreground"
              >
                Response handling
              </h2>
              <Button
                variant="tertiary"
                size="small"
                render={<a href={`#${learnMoreId}`} />}
                nativeButton={false}
                id={learnMoreId}
              >
                Learn more
              </Button>
            </div>

            <div
              data-slot="assistant-card"
              className="flex flex-col gap-0 rounded-lg border border-border bg-card shadow-weak [&>*+*]:border-t [&>*+*]:border-border"
            >
              <div className="flex flex-col gap-4 px-4 py-4">
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-label text-foreground">
                      Assistant Routing
                    </h3>
                    <Badge variant="secondary" size="small">
                      Recommended
                    </Badge>
                  </div>
                  <p className="text-body text-muted-foreground">
                    Enable assistant to prompt users to contact your support
                    and sales team.
                  </p>
                </div>

                <Field>
                  <FieldLabel>Support email</FieldLabel>
                  <Input
                    type="email"
                    value={supportEmail}
                    onChange={(event) => {
                      setSupportEmail(event.target.value)
                      setSaved(false)
                      setSavedStatus("")
                    }}
                    placeholder="support@example.com"
                  />
                  <FieldDescription>
                    Allow users to contact your support team through email.
                  </FieldDescription>
                </Field>

                <Field>
                  <FieldLabel>Sales</FieldLabel>
                  <Input
                    type="email"
                    value={salesEmail}
                    onChange={(event) => {
                      setSalesEmail(event.target.value)
                      setSaved(false)
                      setSavedStatus("")
                    }}
                    placeholder="sales@example.com"
                  />
                </Field>

                <div className="flex items-center gap-2">
                  <Button
                    variant="primary"
                    size="base"
                    disabled={!canSave}
                    onClick={handleSave}
                  >
                    Save changes
                  </Button>
                  <span
                    role="status"
                    aria-live="polite"
                    className="text-meta-sm text-muted-foreground"
                  >
                    {saved && !dirty ? savedStatus : ""}
                  </span>
                </div>
              </div>

              <ToggleRow
                title="Contact form"
                description="Let the assistant show an inline contact form. When off, it directs users to your support email instead."
                checked={contactForm}
                onCheckedChange={setContactForm}
              />

              <ToggleRow
                title="Search Domains"
                badge={
                  <Badge variant="secondary" size="small">
                    {domains.length}
                  </Badge>
                }
                description="Configure domains to search when providing context to the AI assistant."
                checked={searchDomains}
                onCheckedChange={setSearchDomains}
              >
                <div className="flex flex-col gap-3 rounded-md bg-muted p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-meta-sm text-muted-foreground">
                      This feature is available on Enterprise plans.
                    </p>
                    <Button variant="tertiary" size="small">
                      Contact Sales
                    </Button>
                  </div>
                  <div className="flex items-end gap-2">
                    <Field>
                      <FieldLabel>Domain</FieldLabel>
                      <Input
                        value={domainInput}
                        onChange={(event) => setDomainInput(event.target.value)}
                        placeholder="docs.example.com"
                        disabled={!searchDomains}
                      />
                    </Field>
                    <Button
                      variant="secondary"
                      size="base"
                      disabled={!searchDomains || !trimmedDomain}
                      onClick={handleAddDomain}
                    >
                      <Plus aria-hidden="true" />
                      Add domain
                    </Button>
                  </div>
                  {domains.length > 0 ? (
                    <ul
                      aria-label="Search domains"
                      data-slot="assistant-domain-list"
                      className="flex flex-col gap-1"
                    >
                      {domains.map((domain) => (
                        <li
                          key={domain}
                          className="flex items-center justify-between gap-2 rounded-sm bg-card px-2 h-8 text-body text-foreground shadow-weak"
                        >
                          <span className="flex items-center gap-2 truncate">
                            <Globe
                              aria-hidden="true"
                              className="size-4 shrink-0 text-icon"
                            />
                            {domain}
                          </span>
                          <Button
                            variant="ghost"
                            size="small"
                            shape="square"
                            aria-label={`Remove ${domain}`}
                            onClick={() =>
                              setDomains((current) =>
                                current.filter((item) => item !== domain)
                              )
                            }
                          >
                            <X aria-hidden="true" />
                          </Button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-meta-sm text-muted-foreground">
                      No domains configured yet.
                    </p>
                  )}
                </div>
              </ToggleRow>

              <div
                data-slot="assistant-bot-protection"
                className="flex flex-col gap-3 px-4 py-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <div className="flex items-center gap-2">
                      <span
                        id={botProtectionLabelId}
                        className="text-label text-foreground"
                      >
                        Bot protection
                      </span>
                      <ShieldCheck
                        aria-hidden="true"
                        className="size-4 text-icon"
                      />
                    </div>
                    <p className="text-body text-muted-foreground">
                      Privacy-friendly and invisible to nearly all visitors.
                      Subject to hCaptcha&apos;s privacy policy.
                    </p>
                  </div>
                  <SegmentedControl
                    aria-labelledby={botProtectionLabelId}
                    value={[botProtection]}
                    onValueChange={(value) => {
                      const next = Array.isArray(value) ? value[0] : value
                      if (next === "invisible" || next === "captcha") {
                        setBotProtection(next)
                      }
                    }}
                  >
                    <SegmentedControlItem value="invisible">
                      Invisible
                    </SegmentedControlItem>
                    <SegmentedControlItem value="captcha">
                      CAPTCHA
                    </SegmentedControlItem>
                  </SegmentedControl>
                </div>
              </div>

              <div
                data-slot="assistant-starter-questions"
                className="flex flex-col gap-3 px-4 py-4"
              >
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <h3 className="text-label text-foreground">
                      Starter Questions
                    </h3>
                    <Badge variant="secondary" size="small">
                      {starterQuestions.length}/3
                    </Badge>
                  </div>
                  <p className="text-body text-muted-foreground">
                    Suggestions currently available for chat.
                  </p>
                </div>
                <div className="flex items-end gap-2">
                  <Field>
                    <FieldLabel>Starter question</FieldLabel>
                    <Input
                      value={questionInput}
                      onChange={(event) => setQuestionInput(event.target.value)}
                      placeholder="How do I get started?"
                      disabled={starterQuestions.length >= 3}
                    />
                  </Field>
                  <Button
                    variant="secondary"
                    size="base"
                    disabled={
                      !trimmedQuestion || starterQuestions.length >= 3
                    }
                    onClick={handleAddQuestion}
                  >
                    <Plus aria-hidden="true" />
                    Add question
                  </Button>
                </div>
                {starterQuestions.length > 0 ? (
                  <ul
                    aria-label="Starter questions"
                    className="flex flex-col gap-1"
                  >
                    {starterQuestions.map((question) => (
                      <li
                        key={question}
                        className="flex h-8 items-center justify-between gap-2 rounded-sm bg-muted px-2 text-body text-foreground"
                      >
                        <span className="flex min-w-0 items-center gap-2 truncate">
                          <HelpCircle
                            aria-hidden="true"
                            className="size-4 shrink-0 text-icon"
                          />
                          {question}
                        </span>
                        <Button
                          variant="ghost"
                          size="small"
                          shape="square"
                          aria-label={`Remove ${question}`}
                          onClick={() =>
                            setStarterQuestions((current) =>
                              current.filter((item) => item !== question)
                            )
                          }
                        >
                          <X aria-hidden="true" />
                        </Button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export { AssistantConfigScreen, AssistantTrialBanner }
