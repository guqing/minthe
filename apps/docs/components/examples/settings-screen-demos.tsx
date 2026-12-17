"use client"

import * as React from "react"
import {
  Bell,
  Building2,
  CreditCard,
  Globe,
  KeyRound,
  LayoutGrid,
  PenLine,
} from "lucide-react"
import {
  ApiKeysSection,
  BillingSection,
  DomainSetupSection,
  NotificationsSection,
  SettingsContent,
  SettingsDangerZone,
  SettingsHeader,
  SettingsMain,
  SettingsScreen,
  SettingsSidebar,
  SettingsSidebarCard,
  SettingsSidebarItem,
  SettingsSidebarSection,
  SiteSection,
} from "@minthe/ui/blocks/settings-screen"

type SectionId = "domain" | "site" | "billing" | "keys" | "notifications"

const SECTION_META: Record<
  SectionId,
  { breadcrumb: string[]; title: string; description: string }
> = {
  domain: {
    breadcrumb: ["Project", "Domain setup"],
    title: "Set up your custom domain",
    description: "Serve your docs from a domain or subdomain you control.",
  },
  site: {
    breadcrumb: ["Project", "Site"],
    title: "Site",
    description: "Manage project details, feedback widgets and language routing.",
  },
  billing: {
    breadcrumb: ["Organization", "Billing"],
    title: "Billing",
    description: "Choose a plan and set usage alerts for your organization.",
  },
  keys: {
    breadcrumb: ["Organization", "API keys"],
    title: "API keys",
    description: "Create server-side keys for admin and assistant requests.",
  },
  notifications: {
    breadcrumb: ["Personal", "Notifications"],
    title: "Notifications",
    description: "Pick which comments, pages and suggestions notify you.",
  },
}

export function SettingsScreenDemo() {
  const [active, setActive] = React.useState<SectionId>("domain")
  const meta = SECTION_META[active]

  return (
    <div className="h-[620px] overflow-hidden rounded-lg border border-border">
      <SettingsScreen>
        <SettingsSidebar>
          <SettingsSidebarSection title="Project">
            <SettingsSidebarItem
              icon={<Globe aria-hidden="true" />}
              active={active === "domain"}
              onSelect={() => setActive("domain")}
            >
              Domain setup
            </SettingsSidebarItem>
            <SettingsSidebarItem
              icon={<PenLine aria-hidden="true" />}
              active={active === "site"}
              onSelect={() => setActive("site")}
            >
              Site
            </SettingsSidebarItem>
          </SettingsSidebarSection>
          <SettingsSidebarSection title="Organization">
            <SettingsSidebarItem
              icon={<Building2 aria-hidden="true" />}
              active={active === "billing"}
              onSelect={() => setActive("billing")}
            >
              Billing
            </SettingsSidebarItem>
            <SettingsSidebarItem
              icon={<KeyRound aria-hidden="true" />}
              active={active === "keys"}
              onSelect={() => setActive("keys")}
            >
              API keys
            </SettingsSidebarItem>
          </SettingsSidebarSection>
          <SettingsSidebarSection title="Personal">
            <SettingsSidebarItem
              icon={<Bell aria-hidden="true" />}
              active={active === "notifications"}
              onSelect={() => setActive("notifications")}
            >
              Notifications
            </SettingsSidebarItem>
          </SettingsSidebarSection>
          <SettingsSidebarCard
            icon={<LayoutGrid aria-hidden="true" />}
            title="Site configuration"
            description="Navigation, theme, colors and logo. Changes go live when you publish."
          />
        </SettingsSidebar>
        <SettingsMain>
          <SettingsContent>
            <SettingsHeader
              breadcrumb={meta.breadcrumb}
              title={meta.title}
              description={meta.description}
            />
            {active === "domain" ? <DomainSetupSection /> : null}
            {active === "site" ? <SiteSection /> : null}
            {active === "billing" ? <BillingSection currentPlan="pro" /> : null}
            {active === "keys" ? <ApiKeysSection /> : null}
            {active === "notifications" ? <NotificationsSection /> : null}
          </SettingsContent>
        </SettingsMain>
      </SettingsScreen>
    </div>
  )
}

export function SettingsDangerZoneDemo() {
  const [reset, setReset] = React.useState(false)
  return (
    <div className="flex max-w-xl flex-col gap-2">
      <SettingsDangerZone
        description="Purge unsaved changes and force-sync with your Git repository."
        actionLabel="Reset editor"
        onAction={() => setReset(true)}
      />
      <p role="status" className="text-meta-sm text-muted-foreground">
        {reset ? "Editor reset requested." : ""}
      </p>
    </div>
  )
}

export function SettingsRowDemo() {
  return (
    <div className="max-w-xl">
      <SettingsContent className="p-0">
        <SettingsHeader
          breadcrumb={["Organization", "Billing"]}
          title="Billing"
        />
      </SettingsContent>
      <div className="mt-4 flex flex-col gap-3 rounded-lg border border-border bg-card p-4">
        <CreditCard aria-hidden="true" className="size-4 text-icon" />
        <p className="text-body text-muted-foreground">
          Compose sections with SettingsSection, SettingsCard, SettingsRow and
          SettingsSwitchRow.
        </p>
      </div>
    </div>
  )
}
