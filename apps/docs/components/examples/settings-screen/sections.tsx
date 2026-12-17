"use client"

import * as React from "react"
import {
  Bell,
  Building2,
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

export function SettingsSectionsDemo() {
  const [active, setActive] = React.useState<SectionId>("domain")
  const [status, setStatus] = React.useState("Pick a settings section.")
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[620px] overflow-hidden rounded-lg border border-border">
        <SettingsScreen>
          <SettingsSidebar>
            <SettingsSidebarSection title="Project">
              <SettingsSidebarItem
                icon={<Globe aria-hidden="true" />}
                active={active === "domain"}
                onSelect={() => {
                  setActive("domain")
                  setStatus("Opened Domain setup")
                }}
              >
                Domain setup
              </SettingsSidebarItem>
              <SettingsSidebarItem
                icon={<PenLine aria-hidden="true" />}
                active={active === "site"}
                onSelect={() => {
                  setActive("site")
                  setStatus("Opened Site")
                }}
              >
                Site
              </SettingsSidebarItem>
            </SettingsSidebarSection>
            <SettingsSidebarSection title="Organization">
              <SettingsSidebarItem
                icon={<Building2 aria-hidden="true" />}
                active={active === "billing"}
                onSelect={() => {
                  setActive("billing")
                  setStatus("Opened Billing")
                }}
              >
                Billing
              </SettingsSidebarItem>
              <SettingsSidebarItem
                icon={<KeyRound aria-hidden="true" />}
                active={active === "keys"}
                onSelect={() => {
                  setActive("keys")
                  setStatus("Opened API keys")
                }}
              >
                API keys
              </SettingsSidebarItem>
            </SettingsSidebarSection>
            <SettingsSidebarSection title="Personal">
              <SettingsSidebarItem
                icon={<Bell aria-hidden="true" />}
                active={active === "notifications"}
                onSelect={() => {
                  setActive("notifications")
                  setStatus("Opened Notifications")
                }}
              >
                Notifications
              </SettingsSidebarItem>
            </SettingsSidebarSection>
            <SettingsSidebarCard
              icon={<LayoutGrid aria-hidden="true" />}
              title="Site configuration"
              description="Navigation, theme, colors and logo. Changes go live when you publish."
              onSelect={() => setStatus("Site configuration opened")}
            />
          </SettingsSidebar>
          <SettingsMain>
            <SettingsContent>
              <SettingsHeader
                breadcrumb={
                  active === "domain"
                    ? ["Project", "Domain setup"]
                    : active === "site"
                      ? ["Project", "Site"]
                      : active === "billing"
                        ? ["Organization", "Billing"]
                        : active === "keys"
                          ? ["Organization", "API keys"]
                          : ["Personal", "Notifications"]
                }
                title={
                  active === "domain"
                    ? "Set up your custom domain"
                    : active === "site"
                      ? "Site"
                      : active === "billing"
                        ? "Billing"
                        : active === "keys"
                          ? "API keys"
                          : "Notifications"
                }
                description={
                  active === "domain"
                    ? "Serve your docs from a domain or subdomain you control."
                    : active === "site"
                      ? "Manage project details, feedback widgets and language routing."
                      : active === "billing"
                        ? "Choose a plan and set usage alerts for your organization."
                        : active === "keys"
                          ? "Create server-side keys for admin and assistant requests."
                          : "Pick which comments, pages and suggestions notify you."
                }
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
      <p
        role="status"
        aria-live="polite"
        className="text-meta-sm text-muted-foreground"
      >
        {status}
      </p>
    </div>
  )
}
