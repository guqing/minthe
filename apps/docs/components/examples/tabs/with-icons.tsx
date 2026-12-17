"use client"

import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@minthe/ui/tabs"

type IconProps = { children: React.ReactNode; className?: string }

const Icon = ({ children, className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    height="16"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 16 16"
    width="16"
  >
    {children}
  </svg>
)

const Code = () => (
  <Icon>
    <path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5" />
  </Icon>
)

const Eye = () => (
  <Icon>
    <path d="M14.51 7.7C11.29 1.66 4.71 1.65 1.49 7.7C1.39 7.89 1.39 8.11 1.49 8.3C4.71 14.34 11.29 14.34 14.51 8.3C14.61 8.11 14.61 7.89 14.51 7.7Z" />
    <path d="M10.17 8C10.17 9.2 9.2 10.17 8 10.17C6.8 10.17 5.83 9.2 5.83 8C5.83 6.8 6.8 5.83 8 5.83C9.2 5.83 10.17 6.8 10.17 8Z" />
  </Icon>
)

export function TabsWithIconsDemo() {
  return (
    <Tabs className="w-fit max-w-80 min-w-50" defaultValue="preview">
      <TabsList aria-label="Snippet view">
        <TabsTab value="preview">
          <Eye />
          Preview
        </TabsTab>
        <TabsTab value="code">
          <Code />
          Code
        </TabsTab>
        <TabsIndicator />
      </TabsList>
      <TabsPanel value="preview">The page as readers see it.</TabsPanel>
      <TabsPanel value="code">The MDX source of the page.</TabsPanel>
    </Tabs>
  )
}
