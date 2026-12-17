"use client"

import * as React from "react"
import {
  BarChart3,
  BookOpen,
  CircleHelp,
  GraduationCap,
  Highlighter,
  House,
  Inbox,
  Keyboard,
  LifeBuoy,
  LogOut,
  Mail,
  Monitor,
  Moon,
  Plug,
  Plus,
  Receipt,
  Rocket,
  ScrollText,
  Search,
  Settings,
  SquarePen,
  Sparkles,
  Sun,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuLinkItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/cn"

export type RailLinkItem = {
  id: string
  label: string
  icon: React.ReactNode
  href?: string
  active?: boolean
  onSelect?: () => void
}

export type RailMenuItem = {
  id?: string
  label: string
  icon?: React.ReactNode
  href?: string
  shortcut?: React.ReactNode
  disabled?: boolean
  danger?: boolean
  onSelect?: () => void
}

export type RailProject = {
  id: string
  name: string
  mark?: React.ReactNode
}

export type RailProps = {
  items?: RailLinkItem[]
  secondaryItems?: RailLinkItem[]
  footerItems?: RailLinkItem[]
  activeId?: string
  onSelect?: (item: RailLinkItem) => void
  organizationName?: string
  projects?: RailProject[]
  activeProjectId?: string
  onProjectSelect?: (projectId: string) => void
  projectActions?: RailMenuItem[]
  helpItems?: RailMenuItem[]
  profileItems?: RailMenuItem[]
  theme?: "light" | "dark"
  defaultTheme?: "light" | "dark"
  onThemeChange?: (theme: "light" | "dark") => void
  onSearch?: () => void
  onShortcuts?: () => void
  onSignOut?: () => void
  searchLabel?: string
  profileLabel?: string
  helpLabel?: string
  projectLabel?: string
  ariaLabel?: string
  className?: string
}

const defaultPrimaryItems: RailLinkItem[] = [
  { id: "home", label: "Home", icon: <House />, href: "#" },
  { id: "write", label: "Writing", icon: <SquarePen />, href: "#" },
  { id: "autopilot", label: "Autopilot", icon: <Highlighter />, href: "#" },
  { id: "assistant", label: "Assistant", icon: <Sparkles />, href: "#" },
  { id: "analytics", label: "Analytics", icon: <BarChart3 />, href: "#" },
]

const defaultSecondaryItems: RailLinkItem[] = [
  { id: "mcp", label: "MCP", icon: <Plug />, href: "#" },
  { id: "settings", label: "Settings", icon: <Settings />, href: "#" },
]

const defaultFooterItems: RailLinkItem[] = [
  { id: "inbox", label: "Inbox", icon: <Inbox />, href: "#" },
]

const defaultProjectActions: RailMenuItem[] = [
  { id: "new-project", label: "New project", icon: <Plus /> },
  { id: "billing", label: "Billing", icon: <Receipt />, href: "#" },
  { id: "invite", label: "Invite members", icon: <Mail /> },
  { id: "desktop", label: "Get desktop app", icon: <Monitor /> },
]

function markLabel(name: string) {
  const trimmed = name.trim()
  return trimmed ? trimmed.slice(0, 1).toUpperCase() : "W"
}

function RailMark({ name, mark }: { name: string; mark?: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-7 items-center justify-center rounded-sm text-body text-muted-foreground"
    >
      {mark ?? markLabel(name)}
    </span>
  )
}

function MenuActionContent({ item }: { item: RailMenuItem }) {
  return (
    <>
      {item.icon ? (
        <span className="shrink-0 text-icon" aria-hidden="true">
          {item.icon}
        </span>
      ) : null}
      <span className="min-w-0 flex-1 truncate">{item.label}</span>
      {item.shortcut ? (
        <span className="ml-auto shrink-0 text-meta-sm text-muted-foreground">
          {item.shortcut}
        </span>
      ) : null}
    </>
  )
}

function RailMenuAction({
  item,
  onSelect,
}: {
  item: RailMenuItem
  onSelect?: (item: RailMenuItem) => void
}) {
  const className = item.danger
    ? "text-destructive data-highlighted:text-destructive"
    : undefined

  const handleClick = () => {
    item.onSelect?.()
    onSelect?.(item)
  }

  if (item.href) {
    return (
      <MenuLinkItem
        href={item.href}
        className={className}
        onClick={handleClick}
      >
        <MenuActionContent item={item} />
      </MenuLinkItem>
    )
  }

  return (
    <MenuItem
      disabled={item.disabled}
      className={className}
      onClick={handleClick}
    >
      <MenuActionContent item={item} />
    </MenuItem>
  )
}

function RailIconButton({
  label,
  icon,
  onClick,
  active,
}: {
  label: string
  icon: React.ReactNode
  onClick?: () => void
  active?: boolean
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="base"
            shape="square"
            aria-label={label}
            aria-pressed={active === undefined ? undefined : active}
            className={active ? "bg-accent text-foreground" : undefined}
            onClick={onClick}
          />
        }
      >
        {icon}
      </TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  )
}

function RailNavItem({
  item,
  active,
  onSelect,
}: {
  item: RailLinkItem
  active: boolean
  onSelect?: (item: RailLinkItem) => void
}) {
  const handleSelect = () => {
    item.onSelect?.()
    onSelect?.(item)
  }

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="base"
            shape="square"
            aria-label={item.label}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative [&_svg]:size-5",
              active && "bg-accent text-foreground"
            )}
            onClick={handleSelect}
            render={item.href ? <a href={item.href} /> : undefined}
            nativeButton={item.href ? false : undefined}
          />
        }
      >
        {item.icon}
      </TooltipTrigger>
      <TooltipContent side="right">{item.label}</TooltipContent>
    </Tooltip>
  )
}

function ProjectMenu({
  organizationName,
  projects,
  activeProjectId,
  onProjectSelect,
  projectActions,
  projectLabel,
}: {
  organizationName: string
  projects: RailProject[]
  activeProjectId?: string
  onProjectSelect?: (projectId: string) => void
  projectActions: RailMenuItem[]
  projectLabel: string
}) {
  const [internalProject, setInternalProject] = React.useState(
    activeProjectId ?? projects[0]?.id
  )
  const selected = activeProjectId ?? internalProject
  const activeProject = projects.find((project) => project.id === selected)

  const changeProject = (next: unknown) => {
    if (typeof next !== "string") return
    if (activeProjectId === undefined) setInternalProject(next)
    onProjectSelect?.(next)
  }

  return (
    <Menu>
      <Tooltip>
        <TooltipTrigger
          render={
            <MenuTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="base"
                  shape="square"
                  aria-label={projectLabel}
                  className="p-0"
                />
              }
            >
              <RailMark
                name={activeProject?.name ?? organizationName}
                mark={activeProject?.mark}
              />
            </MenuTrigger>
          }
        />
        <TooltipContent side="right">{projectLabel}</TooltipContent>
      </Tooltip>
      <MenuContent side="right" align="start">
        <MenuGroup>
          <MenuLabel>{organizationName}</MenuLabel>
          <MenuRadioGroup value={selected} onValueChange={changeProject}>
            {projects.map((project) => (
              <MenuRadioItem key={project.id} value={project.id}>
                <RailMark name={project.name} mark={project.mark} />
                <span className="min-w-0 flex-1 truncate">{project.name}</span>
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          {projectActions.map((item, index) => (
            <RailMenuAction
              key={item.id ?? `${item.label}-${index}`}
              item={item}
            />
          ))}
        </MenuGroup>
      </MenuContent>
    </Menu>
  )
}

function HelpMenu({
  items,
  label,
}: {
  items: RailMenuItem[]
  label: string
}) {
  return (
    <Menu>
      <Tooltip>
        <TooltipTrigger
          render={
            <MenuTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="base"
                  shape="square"
                  aria-label={label}
                />
              }
            >
              <CircleHelp />
            </MenuTrigger>
          }
        />
        <TooltipContent side="right">{label}</TooltipContent>
      </Tooltip>
      <MenuContent side="right" align="end">
        <MenuGroup>
          {items.map((item, index) => (
            <RailMenuAction
              key={item.id ?? `${item.label}-${index}`}
              item={item}
            />
          ))}
        </MenuGroup>
      </MenuContent>
    </Menu>
  )
}

function ProfileMenu({
  label,
  profileName,
  profileMark,
  profileItems,
  theme,
  defaultTheme,
  onThemeChange,
  onSignOut,
}: {
  label: string
  profileName: string
  profileMark?: React.ReactNode
  profileItems?: RailMenuItem[]
  theme?: "light" | "dark"
  defaultTheme?: "light" | "dark"
  onThemeChange?: (theme: "light" | "dark") => void
  onSignOut?: () => void
}) {
  const [internalTheme, setInternalTheme] = React.useState(
    defaultTheme ?? "light"
  )
  const activeTheme = theme ?? internalTheme

  const changeTheme = (next: unknown) => {
    if (next !== "light" && next !== "dark") return
    if (theme === undefined) setInternalTheme(next)
    onThemeChange?.(next)
  }

  const defaultItems: RailMenuItem[] = [
    { id: "profile", label: "My profile", icon: <User /> },
    { id: "logout", label: "Log out", icon: <LogOut />, danger: true },
  ]
  const items = profileItems ?? defaultItems

  return (
    <Menu>
      <Tooltip>
        <TooltipTrigger
          render={
            <MenuTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="base"
                  shape="square"
                  aria-label={label}
                  className="p-0"
                />
              }
            >
              <RailMark name={profileName} mark={profileMark} />
            </MenuTrigger>
          }
        />
        <TooltipContent side="right">{label}</TooltipContent>
      </Tooltip>
      <MenuContent side="right" align="end">
        {profileItems ? (
          <MenuGroup>
            <MenuLabel>{profileName}</MenuLabel>
            {items.map((item, index) => (
              <RailMenuAction
                key={item.id ?? `${item.label}-${index}`}
                item={item}
              />
            ))}
          </MenuGroup>
        ) : (
          <>
            <MenuGroup>
              <MenuLabel>{profileName}</MenuLabel>
              <RailMenuAction item={items[0]!} />
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuLabel>Theme</MenuLabel>
              <MenuRadioGroup value={activeTheme} onValueChange={changeTheme}>
                <MenuRadioItem value="light">
                  <span className="shrink-0 text-icon" aria-hidden="true">
                    <Sun />
                  </span>
                  Light
                </MenuRadioItem>
                <MenuRadioItem value="dark">
                  <span className="shrink-0 text-icon" aria-hidden="true">
                    <Moon />
                  </span>
                  Dark
                </MenuRadioItem>
              </MenuRadioGroup>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <RailMenuAction
                item={{
                  ...items[1]!,
                  onSelect: () => {
                    items[1]?.onSelect?.()
                    onSignOut?.()
                  },
                }}
              />
            </MenuGroup>
          </>
        )}
      </MenuContent>
    </Menu>
  )
}

function Rail({
  items = defaultPrimaryItems,
  secondaryItems = defaultSecondaryItems,
  footerItems = defaultFooterItems,
  activeId,
  onSelect,
  organizationName = "Workspace",
  projects = [{ id: "default", name: "Documentation" }],
  activeProjectId,
  onProjectSelect,
  projectActions = defaultProjectActions,
  helpItems,
  profileItems,
  theme,
  defaultTheme,
  onThemeChange,
  onSearch,
  onShortcuts,
  onSignOut,
  searchLabel = "Search",
  profileLabel = "Profile",
  helpLabel = "Help",
  projectLabel = "Project menu",
  ariaLabel = "Workspace",
  className,
}: RailProps) {
  const resolvedHelpItems: RailMenuItem[] = helpItems ?? [
    { id: "docs", label: "Docs", icon: <BookOpen />, href: "#" },
    { id: "university", label: "University", icon: <GraduationCap />, href: "#" },
    { id: "contact-sales", label: "Contact sales", icon: <Mail /> },
    { id: "support", label: "Support", icon: <LifeBuoy />, href: "#" },
    {
      id: "shortcuts",
      label: "Keyboard shortcuts",
      icon: <Keyboard />,
      shortcut: "?",
      onSelect: onShortcuts,
    },
    { id: "whats-new", label: "What's new", icon: <ScrollText /> },
    { id: "autopilot", label: "Autopilot", icon: <Rocket />, href: "#" },
    { id: "desktop", label: "Desktop app", icon: <Monitor />, href: "#" },
    { id: "changelog", label: "Full changelog", icon: <ScrollText />, href: "#" },
  ]

  const [internalProjectId, setInternalProjectId] = React.useState(
    activeProjectId ?? projects[0]?.id
  )
  const selectedProjectId = activeProjectId ?? internalProjectId
  const activeProject =
    projects.find((project) => project.id === selectedProjectId) ?? projects[0]

  const handleProjectSelect = (projectId: string) => {
    if (activeProjectId === undefined) setInternalProjectId(projectId)
    onProjectSelect?.(projectId)
  }

  return (
    <div
      data-slot="rail"
      data-component="rail"
      className={cn(
        "flex h-full w-14 shrink-0 flex-col items-center bg-rail py-2",
        className
      )}
    >
      <TooltipProvider>
        <ProjectMenu
          organizationName={organizationName}
          projects={projects}
          activeProjectId={activeProjectId}
          onProjectSelect={handleProjectSelect}
          projectActions={projectActions}
          projectLabel={projectLabel}
        />
        <nav
          aria-label={ariaLabel}
          className="mt-4 flex min-h-0 flex-1 flex-col items-center gap-1"
        >
          {items.map((item) => (
            <RailNavItem
              key={item.id}
              item={item}
              active={item.active ?? item.id === activeId}
              onSelect={onSelect}
            />
          ))}
          {secondaryItems.length > 0 ? (
            <div className="mt-3 flex flex-col items-center gap-1">
              {secondaryItems.map((item) => (
                <RailNavItem
                  key={item.id}
                  item={item}
                  active={item.active ?? item.id === activeId}
                  onSelect={onSelect}
                />
              ))}
            </div>
          ) : null}
          <div className="mt-auto flex flex-col items-center gap-1 pt-4">
            <RailIconButton
              label={searchLabel}
              icon={<Search />}
              onClick={onSearch}
            />
            {footerItems.map((item) => (
              <RailNavItem
                key={item.id}
                item={item}
                active={item.active ?? item.id === activeId}
                onSelect={onSelect}
              />
            ))}
            <HelpMenu items={resolvedHelpItems} label={helpLabel} />
            <ProfileMenu
              label={profileLabel}
              profileName={organizationName}
              profileMark={activeProject?.mark}
              profileItems={profileItems}
              theme={theme}
              defaultTheme={defaultTheme}
              onThemeChange={onThemeChange}
              onSignOut={onSignOut}
            />
          </div>
        </nav>
      </TooltipProvider>
    </div>
  )
}

export { Rail }
