"use client"

import * as React from "react"
import {
  ArrowRightLeft,
  BarChart3,
  Braces,
  Code2,
  FileX,
  Home,
  Image,
  ListTree,
  Megaphone,
  Palette,
  PanelBottom,
  PanelTop,
  Plus,
  Search,
  Settings,
  Type,
  Variable,
  X,
} from "lucide-react"
import { cn } from "@/lib/cn"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

export type SiteSectionId =
  | "general"
  | "styling"
  | "branding"
  | "typography"
  | "navbar"
  | "footer"
  | "banner"
  | "codeblocks"
  | "navigation"
  | "api-reference"
  | "redirects"
  | "seo"
  | "analytics"
  | "not-found"
  | "variables"

export interface SiteConfigRedirect {
  source: string
  destination: string
}

export interface SiteConfigVariable {
  key: string
  value: string
}

export interface SiteConfigValue {
  name: string
  description: string
  theme: string
  iconLibrary: string
  defaultMode: string
  showModeToggle: boolean
  logoLight: string
  logoDark: string
  logoDestination: string
  font: string
  fontWeight: string
  navbarButtonLabel: string
  navbarButtonUrl: string
  footerGithub: string
  footerX: string
  footerLinkedin: string
  showFooterColumns: boolean
  showBanner: boolean
  bannerText: string
  codeTheme: string
  drilldownNavigation: boolean
  navigationItems: string[]
  apiBaseUrl: string
  apiAgentMarkdown: boolean
  redirects: SiteConfigRedirect[]
  seoIndexing: boolean
  trailingSlash: string
  organizationName: string
  analyticsProvider: string
  redirect404: boolean
  variables: SiteConfigVariable[]
}

export const DEFAULT_SITE_CONFIG: SiteConfigValue = {
  name: "Mintlify Starter Kit",
  description: "A documentation site built with Mintlify.",
  theme: "mint",
  iconLibrary: "font-awesome",
  defaultMode: "system",
  showModeToggle: true,
  logoLight: "/logo/light.svg",
  logoDark: "/logo/dark.svg",
  logoDestination: "/",
  font: "default",
  fontWeight: "default",
  navbarButtonLabel: "Dashboard",
  navbarButtonUrl: "https://app.mintlify.com",
  footerGithub: "https://github.com/mintlify",
  footerX: "",
  footerLinkedin: "https://linkedin.com/company/mintlify",
  showFooterColumns: true,
  showBanner: false,
  bannerText: "New: Mintlify Agent is now available.",
  codeTheme: "system",
  drilldownNavigation: true,
  navigationItems: ["Introduction", "Quickstart"],
  apiBaseUrl: "https://api.example.com",
  apiAgentMarkdown: true,
  redirects: [],
  seoIndexing: true,
  trailingSlash: "match",
  organizationName: "Mintlify",
  analyticsProvider: "none",
  redirect404: false,
  variables: [],
}

const SITE_GROUPS: {
  title: string
  sections: { id: SiteSectionId; label: string; icon: React.ReactNode }[]
}[] = [
  {
    title: "Appearance",
    sections: [
      { id: "general", label: "General", icon: <Settings aria-hidden="true" /> },
      { id: "styling", label: "Styling", icon: <Palette aria-hidden="true" /> },
      { id: "branding", label: "Branding", icon: <Image aria-hidden="true" /> },
      { id: "typography", label: "Typography", icon: <Type aria-hidden="true" /> },
    ],
  },
  {
    title: "Layout",
    sections: [
      { id: "navbar", label: "Navbar", icon: <PanelTop aria-hidden="true" /> },
      { id: "footer", label: "Footer", icon: <PanelBottom aria-hidden="true" /> },
      { id: "banner", label: "Banner", icon: <Megaphone aria-hidden="true" /> },
    ],
  },
  {
    title: "Content",
    sections: [
      { id: "codeblocks", label: "Codeblocks", icon: <Code2 aria-hidden="true" /> },
      { id: "navigation", label: "Navigation", icon: <ListTree aria-hidden="true" /> },
    ],
  },
  {
    title: "Configuration",
    sections: [
      { id: "api-reference", label: "API reference", icon: <Braces aria-hidden="true" /> },
      { id: "redirects", label: "Redirects", icon: <ArrowRightLeft aria-hidden="true" /> },
      { id: "seo", label: "SEO", icon: <Search aria-hidden="true" /> },
      { id: "analytics", label: "Analytics", icon: <BarChart3 aria-hidden="true" /> },
      { id: "not-found", label: "404", icon: <FileX aria-hidden="true" /> },
      { id: "variables", label: "Variables", icon: <Variable aria-hidden="true" /> },
    ],
  },
]

const SECTION_LABELS: Record<SiteSectionId, string> = SITE_GROUPS.reduce(
  (acc, group) => {
    for (const section of group.sections) {
      acc[section.id] = section.label
    }
    return acc
  },
  {} as Record<SiteSectionId, string>
)

function ConfigSwitchRow({
  title,
  description,
  checked,
  onCheckedChange,
}: {
  title: string
  description?: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}) {
  const id = React.useId()
  return (
    <div
      data-slot="site-config-row"
      className="flex items-start gap-3 rounded-lg border border-border bg-card px-4 py-3"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <label htmlFor={id} className="cursor-pointer text-body text-foreground">
          {title}
        </label>
        {description ? (
          <p className="text-meta-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <Switch
        id={id}
        checked={checked}
        onCheckedChange={(next) => onCheckedChange(Boolean(next))}
      />
    </div>
  )
}

function ConfigSelectField({
  label,
  value,
  options,
  onValueChange,
}: {
  label: string
  value: string
  options: { label: string; value: string }[]
  onValueChange: (value: string) => void
}) {
  return (
    <div
      data-slot="site-config-row"
      className="flex flex-col gap-1.5 rounded-lg border border-border bg-card p-4"
    >
      <span className="text-label text-foreground">{label}</span>
      <Select
        items={options}
        value={value}
        onValueChange={(next) => {
          if (typeof next === "string") onValueChange(next)
        }}
      >
        <SelectTrigger aria-label={label} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function ConfigInputField({
  label,
  value,
  placeholder,
  description,
  onChange,
}: {
  label: string
  value: string
  placeholder?: string
  description?: string
  onChange: (value: string) => void
}) {
  return (
    <div
      data-slot="site-config-row"
      className="flex flex-col gap-1.5 rounded-lg border border-border bg-card p-4"
    >
      <Field>
        <FieldLabel>{label}</FieldLabel>
        <Input
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
        {description ? (
          <FieldDescription>{description}</FieldDescription>
        ) : null}
      </Field>
    </div>
  )
}

function ConfigListShell({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div
      data-slot="site-config-list"
      className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4"
    >
      <h3 className="text-label text-foreground">{title}</h3>
      {children}
    </div>
  )
}

export interface SiteConfigPreviewProps {
  value: SiteConfigValue
  className?: string
}

function SiteConfigPreview({ value, className }: SiteConfigPreviewProps) {
  const socials = [
    value.footerGithub ? "GitHub" : null,
    value.footerX ? "X" : null,
    value.footerLinkedin ? "LinkedIn" : null,
  ].filter((item): item is string => Boolean(item))

  return (
    <section
      data-slot="site-config-preview"
      aria-label="Live preview"
      className={cn(
        "flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-weak",
        className
      )}
    >
      <div
        data-slot="site-config-preview-chrome"
        className="flex items-center gap-1.5 border-b border-border bg-muted px-3 py-2"
      >
        <span aria-hidden="true" className="size-2 rounded-full bg-icon-subtle" />
        <span aria-hidden="true" className="size-2 rounded-full bg-icon-subtle" />
        <span aria-hidden="true" className="size-2 rounded-full bg-icon-subtle" />
        <span className="ml-2 truncate text-meta-sm text-muted-foreground">
          {value.logoDestination || "/"}
        </span>
        <span className="ml-auto flex items-center gap-1.5">
          <Badge variant="secondary" size="small">
            {value.theme}
          </Badge>
          {value.showModeToggle ? (
            <Badge variant="ghost" size="small">
              {value.defaultMode}
            </Badge>
          ) : null}
        </span>
      </div>

      {value.showBanner ? (
        <div
          data-slot="site-config-preview-banner"
          className="border-b border-border bg-brand/10 px-3 py-1.5 text-center text-meta text-brand"
        >
          {value.bannerText || "Banner"}
        </div>
      ) : null}

      <div
        data-slot="site-config-preview-navbar"
        className="flex items-center justify-between gap-2 border-b border-border px-3 py-2"
      >
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="flex size-5 shrink-0 items-center justify-center rounded-sm bg-primary text-meta text-primary-foreground"
          >
            {value.name.trim().charAt(0).toUpperCase() || "M"}
          </span>
          <span className="truncate text-label text-foreground">
            {value.name || "Untitled site"}
          </span>
        </div>
        {value.navbarButtonLabel ? (
          <Button variant="primary" size="small">
            {value.navbarButtonLabel}
          </Button>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 p-4">
        <div className="flex flex-col gap-1">
          <span className="text-heading-sm text-foreground">
            {value.name || "Untitled site"}
          </span>
          <p className="text-meta-sm text-muted-foreground">
            {value.description || "Add a description for your site."}
          </p>
        </div>
        {value.navigationItems.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5">
            {value.navigationItems.map((item) => (
              <li key={item}>
                <Badge variant="outline" size="small">
                  {item}
                </Badge>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-md border border-border bg-muted p-2">
            <span className="text-meta-sm text-muted-foreground">
              Font
            </span>
            <p className="text-label text-foreground">{value.font}</p>
          </div>
          <div className="rounded-md border border-border bg-muted p-2">
            <span className="text-meta-sm text-muted-foreground">
              API base URL
            </span>
            <p className="truncate font-mono text-code-sm text-foreground">
              {value.apiBaseUrl || "—"}
            </p>
          </div>
        </div>
      </div>

      <div
        data-slot="site-config-preview-footer"
        className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted px-3 py-2"
      >
        <span className="text-meta-sm text-muted-foreground">
          {value.organizationName || value.name}
        </span>
        <div className="flex items-center gap-2 text-meta-sm text-muted-foreground">
          {value.showFooterColumns ? <span>Columns</span> : null}
          {socials.length > 0 ? <span>{socials.join(" · ")}</span> : null}
        </div>
      </div>
    </section>
  )
}

export interface SiteConfigSourceProps {
  value: SiteConfigValue
  className?: string
}

function SiteConfigSource({ value, className }: SiteConfigSourceProps) {
  return (
    <div
      data-slot="site-config-source"
      role="region"
      aria-label="Site configuration source"
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-card shadow-weak",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-2">
        <span className="font-mono text-meta text-muted-foreground">
          docs.json
        </span>
        <Badge variant="secondary" size="small">
          Source mode
        </Badge>
      </div>
      <pre className="max-h-[420px] overflow-auto p-4 font-mono text-code-sm text-foreground">
        {JSON.stringify(value, null, 2)}
      </pre>
    </div>
  )
}

export interface SiteConfigScreenProps {
  defaultSection?: SiteSectionId
  defaultSourceMode?: boolean
  defaultValue?: Partial<SiteConfigValue>
  onSectionChange?: (section: SiteSectionId) => void
  onSourceModeChange?: (sourceMode: boolean) => void
  onChange?: (value: SiteConfigValue) => void
  className?: string
}

function SiteConfigScreen({
  defaultSection = "general",
  defaultSourceMode = false,
  defaultValue,
  onSectionChange,
  onSourceModeChange,
  onChange,
  className,
}: SiteConfigScreenProps) {
  const [activeSection, setActiveSection] =
    React.useState<SiteSectionId>(defaultSection)
  const [sourceMode, setSourceMode] = React.useState(defaultSourceMode)
  const [config, setConfig] = React.useState<SiteConfigValue>(() => ({
    ...DEFAULT_SITE_CONFIG,
    ...defaultValue,
  }))
  const [navDraft, setNavDraft] = React.useState("")
  const [redirectSource, setRedirectSource] = React.useState("")
  const [redirectDestination, setRedirectDestination] = React.useState("")
  const [variableKey, setVariableKey] = React.useState("")
  const [variableValue, setVariableValue] = React.useState("")

  const update = <K extends keyof SiteConfigValue>(
    key: K,
    value: SiteConfigValue[K]
  ) => {
    setConfig((current) => {
      const next = { ...current, [key]: value }
      onChange?.(next)
      return next
    })
  }

  const updateMany = (patch: Partial<SiteConfigValue>) => {
    setConfig((current) => {
      const next = { ...current, ...patch }
      onChange?.(next)
      return next
    })
  }

  const handleSection = (section: SiteSectionId) => {
    setActiveSection(section)
    if (sourceMode) {
      setSourceMode(false)
      onSourceModeChange?.(false)
    }
    onSectionChange?.(section)
  }

  const handleSourceMode = (next: boolean) => {
    setSourceMode(next)
    onSourceModeChange?.(next)
  }

  const trimmedNav = navDraft.trim()
  const trimmedRedirectSource = redirectSource.trim()
  const trimmedRedirectDestination = redirectDestination.trim()
  const trimmedVariableKey = variableKey.trim()

  const renderSection = () => {
    switch (activeSection) {
      case "general":
        return (
          <>
            <ConfigInputField
              label="Name"
              value={config.name}
              onChange={(value) => update("name", value)}
            />
            <div
              data-slot="site-config-row"
              className="flex flex-col gap-1.5 rounded-lg border border-border bg-card p-4"
            >
              <Field>
                <FieldLabel>Description</FieldLabel>
                <Textarea
                  value={config.description}
                  onChange={(event) =>
                    update("description", event.target.value)
                  }
                />
              </Field>
            </div>
          </>
        )
      case "styling":
        return (
          <>
            <ConfigSelectField
              label="Theme"
              value={config.theme}
              options={[
                { label: "Mint", value: "mint" },
                { label: "Quill", value: "quill" },
                { label: "Luxe", value: "luxe" },
              ]}
              onValueChange={(value) => update("theme", value)}
            />
            <ConfigSelectField
              label="Icon library"
              value={config.iconLibrary}
              options={[
                { label: "Font Awesome", value: "font-awesome" },
                { label: "Lucide", value: "lucide" },
                { label: "Tabler", value: "tabler" },
              ]}
              onValueChange={(value) => update("iconLibrary", value)}
            />
            <ConfigSelectField
              label="Default light & dark mode"
              value={config.defaultMode}
              options={[
                { label: "System", value: "system" },
                { label: "Light", value: "light" },
                { label: "Dark", value: "dark" },
              ]}
              onValueChange={(value) => update("defaultMode", value)}
            />
            <ConfigSwitchRow
              title="Show light & dark toggle"
              checked={config.showModeToggle}
              onCheckedChange={(value) => update("showModeToggle", value)}
            />
          </>
        )
      case "branding":
        return (
          <>
            <ConfigInputField
              label="Logo light"
              value={config.logoLight}
              onChange={(value) => update("logoLight", value)}
            />
            <ConfigInputField
              label="Logo dark"
              value={config.logoDark}
              onChange={(value) => update("logoDark", value)}
            />
            <ConfigInputField
              label="Logo destination"
              value={config.logoDestination}
              onChange={(value) => update("logoDestination", value)}
            />
          </>
        )
      case "typography":
        return (
          <>
            <ConfigSelectField
              label="Font"
              value={config.font}
              options={[
                { label: "Default", value: "default" },
                { label: "Inter", value: "inter" },
                { label: "Paper Mono", value: "paper-mono" },
              ]}
              onValueChange={(value) => update("font", value)}
            />
            <ConfigSelectField
              label="Font weight"
              value={config.fontWeight}
              options={[
                { label: "Default", value: "default" },
                { label: "Medium", value: "500" },
                { label: "Semibold", value: "600" },
              ]}
              onValueChange={(value) => update("fontWeight", value)}
            />
          </>
        )
      case "navbar":
        return (
          <>
            <ConfigInputField
              label="Button label"
              value={config.navbarButtonLabel}
              onChange={(value) => update("navbarButtonLabel", value)}
            />
            <ConfigInputField
              label="Button url"
              value={config.navbarButtonUrl}
              onChange={(value) => update("navbarButtonUrl", value)}
            />
          </>
        )
      case "footer":
        return (
          <>
            <ConfigInputField
              label="GitHub"
              value={config.footerGithub}
              onChange={(value) => update("footerGithub", value)}
            />
            <ConfigInputField
              label="X"
              value={config.footerX}
              onChange={(value) => update("footerX", value)}
            />
            <ConfigInputField
              label="LinkedIn"
              value={config.footerLinkedin}
              onChange={(value) => update("footerLinkedin", value)}
            />
            <ConfigSwitchRow
              title="Show footer columns"
              checked={config.showFooterColumns}
              onCheckedChange={(value) => update("showFooterColumns", value)}
            />
          </>
        )
      case "banner":
        return (
          <>
            <ConfigSwitchRow
              title="Show banner"
              description="Display a dismissible announcement above the navbar."
              checked={config.showBanner}
              onCheckedChange={(value) => update("showBanner", value)}
            />
            <ConfigInputField
              label="Banner message"
              value={config.bannerText}
              onChange={(value) => update("bannerText", value)}
            />
          </>
        )
      case "codeblocks":
        return (
          <ConfigSelectField
            label="Default theme"
            value={config.codeTheme}
            options={[
              { label: "System", value: "system" },
              { label: "Light", value: "light" },
              { label: "Dark", value: "dark" },
              { label: "GitHub", value: "github" },
            ]}
            onValueChange={(value) => update("codeTheme", value)}
          />
        )
      case "navigation":
        return (
          <>
            <ConfigSwitchRow
              title="Enable drilldown navigation behavior"
              description="Let readers step through nested navigation groups."
              checked={config.drilldownNavigation}
              onCheckedChange={(value) => update("drilldownNavigation", value)}
            />
            <ConfigListShell title="Global navigation">
              {config.navigationItems.length > 0 ? (
                <ul
                  aria-label="Navigation items"
                  className="flex flex-col gap-1"
                >
                  {config.navigationItems.map((item) => (
                    <li
                      key={item}
                      className="flex h-8 items-center justify-between gap-2 rounded-sm bg-muted px-2 text-body text-foreground"
                    >
                      <span className="truncate">{item}</span>
                      <Button
                        variant="ghost"
                        size="small"
                        shape="square"
                        aria-label={`Remove ${item}`}
                        onClick={() =>
                          update(
                            "navigationItems",
                            config.navigationItems.filter(
                              (current) => current !== item
                            )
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
                  No navigation items yet.
                </p>
              )}
              <div className="flex items-end gap-2">
                <Field>
                  <FieldLabel>Navigation item</FieldLabel>
                  <Input
                    value={navDraft}
                    placeholder="Add to navigation"
                    onChange={(event) => setNavDraft(event.target.value)}
                  />
                </Field>
                <Button
                  variant="secondary"
                  size="base"
                  disabled={!trimmedNav}
                  onClick={() => {
                    if (
                      !trimmedNav ||
                      config.navigationItems.includes(trimmedNav)
                    ) {
                      return
                    }
                    update("navigationItems", [
                      ...config.navigationItems,
                      trimmedNav,
                    ])
                    setNavDraft("")
                  }}
                >
                  <Plus aria-hidden="true" />
                  Add item
                </Button>
              </div>
            </ConfigListShell>
          </>
        )
      case "api-reference":
        return (
          <>
            <ConfigInputField
              label="Base URL"
              value={config.apiBaseUrl}
              onChange={(value) => update("apiBaseUrl", value)}
            />
            <ConfigSwitchRow
              title="Show specs in agent markdown"
              description="Include API specifications in the markdown served to agents."
              checked={config.apiAgentMarkdown}
              onCheckedChange={(value) => update("apiAgentMarkdown", value)}
            />
          </>
        )
      case "redirects":
        return (
          <ConfigListShell title="Redirects">
            {config.redirects.length > 0 ? (
              <ul
                aria-label="Redirects"
                className="flex flex-col gap-1"
              >
                {config.redirects.map((redirect) => (
                  <li
                    key={`${redirect.source}->${redirect.destination}`}
                    className="flex h-8 items-center justify-between gap-2 rounded-sm bg-muted px-2 font-mono text-code-sm text-foreground"
                  >
                    <span className="truncate">
                      {redirect.source} → {redirect.destination}
                    </span>
                    <Button
                      variant="ghost"
                      size="small"
                      shape="square"
                      aria-label={`Remove redirect ${redirect.source}`}
                      onClick={() =>
                        update(
                          "redirects",
                          config.redirects.filter(
                            (current) =>
                              current.source !== redirect.source
                          )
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
                No redirects yet.
              </p>
            )}
            <div className="grid gap-2 sm:grid-cols-2">
              <Field>
                <FieldLabel>Source path</FieldLabel>
                <Input
                  value={redirectSource}
                  placeholder="/old-page"
                  onChange={(event) => setRedirectSource(event.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel>Destination</FieldLabel>
                <Input
                  value={redirectDestination}
                  placeholder="/new-page"
                  onChange={(event) =>
                    setRedirectDestination(event.target.value)
                  }
                />
              </Field>
            </div>
            <div>
              <Button
                variant="secondary"
                size="base"
                disabled={
                  !trimmedRedirectSource || !trimmedRedirectDestination
                }
                onClick={() => {
                  if (
                    !trimmedRedirectSource ||
                    !trimmedRedirectDestination
                  ) {
                    return
                  }
                  update("redirects", [
                    ...config.redirects,
                    {
                      source: trimmedRedirectSource,
                      destination: trimmedRedirectDestination,
                    },
                  ])
                  setRedirectSource("")
                  setRedirectDestination("")
                }}
              >
                <Plus aria-hidden="true" />
                Add redirect
              </Button>
            </div>
          </ConfigListShell>
        )
      case "seo":
        return (
          <>
            <ConfigSwitchRow
              title="SEO indexing"
              description="Allow search engines to index these docs."
              checked={config.seoIndexing}
              onCheckedChange={(value) => update("seoIndexing", value)}
            />
            <ConfigSelectField
              label="Trailing slash URLs"
              value={config.trailingSlash}
              options={[
                { label: "Match", value: "match" },
                { label: "Remove", value: "remove" },
              ]}
              onValueChange={(value) => update("trailingSlash", value)}
            />
            <ConfigInputField
              label="Organization name"
              value={config.organizationName}
              onChange={(value) => update("organizationName", value)}
            />
          </>
        )
      case "analytics":
        return (
          <ConfigSelectField
            label="Analytics provider"
            value={config.analyticsProvider}
            options={[
              { label: "None", value: "none" },
              { label: "Google Analytics", value: "google-analytics" },
              { label: "Plausible", value: "plausible" },
              { label: "PostHog", value: "posthog" },
            ]}
            onValueChange={(value) => update("analyticsProvider", value)}
          />
        )
      case "not-found":
        return (
          <ConfigSwitchRow
            title="404 redirect to home"
            description="Send visitors to the homepage when a page is not found."
            checked={config.redirect404}
            onCheckedChange={(value) => update("redirect404", value)}
          />
        )
      case "variables":
        return (
          <ConfigListShell title="Variables">
            {config.variables.length > 0 ? (
              <ul aria-label="Variables" className="flex flex-col gap-1">
                {config.variables.map((variable) => (
                  <li
                    key={variable.key}
                    className="flex h-8 items-center justify-between gap-2 rounded-sm bg-muted px-2 text-body text-foreground"
                  >
                    <span className="truncate">
                      <span className="font-mono text-code-sm">
                        {variable.key}
                      </span>
                      {" = "}
                      {variable.value}
                    </span>
                    <Button
                      variant="ghost"
                      size="small"
                      shape="square"
                      aria-label={`Remove variable ${variable.key}`}
                      onClick={() =>
                        update(
                          "variables",
                          config.variables.filter(
                            (current) => current.key !== variable.key
                          )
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
                No variables yet.
              </p>
            )}
            <div className="grid gap-2 sm:grid-cols-2">
              <Field>
                <FieldLabel>Variable key</FieldLabel>
                <Input
                  value={variableKey}
                  placeholder="API_URL"
                  onChange={(event) => setVariableKey(event.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel>Variable value</FieldLabel>
                <Input
                  value={variableValue}
                  placeholder="https://api.example.com"
                  onChange={(event) => setVariableValue(event.target.value)}
                />
              </Field>
            </div>
            <div>
              <Button
                variant="secondary"
                size="base"
                disabled={!trimmedVariableKey}
                onClick={() => {
                  if (
                    !trimmedVariableKey ||
                    config.variables.some(
                      (current) => current.key === trimmedVariableKey
                    )
                  ) {
                    return
                  }
                  update("variables", [
                    ...config.variables,
                    { key: trimmedVariableKey, value: variableValue },
                  ])
                  setVariableKey("")
                  setVariableValue("")
                }}
              >
                <Plus aria-hidden="true" />
                Add variable
              </Button>
            </div>
          </ConfigListShell>
        )
      default:
        return null
    }
  }

  const sectionLabel = SECTION_LABELS[activeSection]

  return (
    <div
      data-slot="site-config-screen"
      data-component="site-config-screen"
      className={cn(
        "flex h-full min-h-[560px] w-full overflow-hidden bg-background text-foreground",
        className
      )}
    >
      <div
        data-slot="site-config-rail"
        aria-hidden="true"
        className="hidden w-14 shrink-0 flex-col items-center gap-2 border-r border-border bg-rail py-3 sm:flex"
      >
        <span className="flex size-8 items-center justify-center rounded-md bg-card text-foreground shadow-weak [&_svg]:size-4">
          <Home aria-hidden="true" />
        </span>
        <span className="flex size-8 items-center justify-center rounded-md text-icon [&_svg]:size-4">
          <Settings aria-hidden="true" />
        </span>
      </div>
      <aside
        data-slot="site-config-sidebar"
        aria-label="Site settings"
        className="flex w-[280px] shrink-0 flex-col gap-4 overflow-y-auto border-r border-sidebar-border bg-sidebar px-3 py-4 text-sidebar-foreground"
      >
        <a
          href="#editor"
          className="flex h-8 items-center gap-2 rounded-sm px-2 text-body text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:shadow-focus-ring"
        >
          Back to editor
        </a>
        <nav aria-label="Site configuration sections" className="flex flex-1 flex-col gap-4">
          {SITE_GROUPS.map((group) => (
            <div key={group.title} className="flex flex-col gap-0.5">
              <div className="px-2 pb-1 text-meta text-muted-foreground">
                {group.title}
              </div>
              <ul className="flex flex-col gap-0.5">
                {group.sections.map((section) => {
                  const active = section.id === activeSection
                  return (
                    <li key={section.id}>
                      <button
                        type="button"
                        data-slot="site-config-nav-item"
                        data-active={active ? "" : undefined}
                        aria-current={active ? "page" : undefined}
                        onClick={() => handleSection(section.id)}
                        className={cn(
                          "flex h-8 w-full items-center gap-2 rounded-sm px-2 text-left text-body outline-none focus-visible:shadow-focus-ring [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon",
                          active
                            ? "bg-accent text-foreground"
                            : "text-muted-foreground hover:bg-accent hover:text-foreground"
                        )}
                      >
                        {section.icon}
                        <span className="min-w-0 flex-1 truncate">
                          {section.label}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>
        <div className="flex items-center justify-between gap-2 border-t border-sidebar-border px-2 pt-3">
          <label
            htmlFor="site-config-source-mode"
            className="cursor-pointer text-label text-foreground"
          >
            Source mode
          </label>
          <Switch
            id="site-config-source-mode"
            checked={sourceMode}
            onCheckedChange={handleSourceMode}
          />
        </div>
      </aside>

      <main
        data-slot="site-config-main"
        className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-background"
      >
        <div
          data-slot="site-config-content"
          className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-6 py-6"
        >
          <header className="flex flex-col gap-1">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5 text-meta-sm text-muted-foreground">
                <li>Site configuration</li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-foreground">
                  {sectionLabel}
                </li>
              </ol>
            </nav>
            <h1 className="text-heading text-foreground">{sectionLabel}</h1>
          </header>

          {sourceMode ? (
            <SiteConfigSource value={config} />
          ) : (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
              <div
                data-slot="site-config-form"
                className="flex flex-col gap-3"
              >
                {renderSection()}
              </div>
              <SiteConfigPreview value={config} className="self-start lg:sticky lg:top-6" />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export { SiteConfigPreview, SiteConfigScreen, SiteConfigSource }
