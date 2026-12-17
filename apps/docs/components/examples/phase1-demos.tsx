"use client"

import {
  Check,
  ChevronRight,
  Command,
  Mail,
  Plus,
  Search,
  Settings,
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
import { Label } from "@minthe/ui/label"
import { RadioGroup, RadioGroupItem } from "@minthe/ui/radio"
import { ScrollArea } from "@minthe/ui/scroll-area"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe/ui/segmented-control"
import { Separator } from "@minthe/ui/separator"
import { Skeleton } from "@minthe/ui/skeleton"
import { Spinner } from "@minthe/ui/spinner"
import { Switch } from "@minthe/ui/switch"
import { Textarea } from "@minthe/ui/textarea"

export function ButtonDemo() {
  return (
    <div className="flex flex-col gap-3">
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
    </div>
  )
}

export function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="success">
        <Check />
        Published
      </Badge>
      <Badge variant="warning">Needs review</Badge>
      <Badge variant="info">Info</Badge>
    </div>
  )
}

export function KbdDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3 text-body text-muted-foreground">
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>S</Kbd>
      </KbdGroup>
      <Kbd>Esc</Kbd>
    </div>
  )
}

export function InputDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Input placeholder="yourdomain.com/docs" />
      <Input defaultValue="素笺" aria-invalid />
    </div>
  )
}

export function TextareaDemo() {
  return (
    <Textarea
      className="max-w-sm"
      placeholder="Write a short description for this page."
      defaultValue="素笺是一个文档平台。页面用 MDX 写，导航和外观集中在一份配置里。"
    />
  )
}

export function FieldDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Field>
        <FieldLabel htmlFor="demo-site-name">Site name</FieldLabel>
        <Input id="demo-site-name" placeholder="素笺" />
        <FieldDescription>
          Shown in the browser tab and navigation.
        </FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="demo-domain">Custom domain</FieldLabel>
        <Input id="demo-domain" placeholder="yourdomain.com/docs" />
        <FieldDescription>Add a domain after publishing.</FieldDescription>
      </Field>
    </div>
  )
}

export function LabelDemo() {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="demo-label">Field label</Label>
      <Input id="demo-label" placeholder="14px, 500 weight" />
    </div>
  )
}

export function CheckboxDemo() {
  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center gap-2 text-body">
        <Checkbox defaultChecked />
        Publish to search engines
      </label>
      <label className="flex items-center gap-2 text-body">
        <Checkbox />
        Enable comments
      </label>
      <label className="flex items-center gap-2 text-body opacity-50">
        <Checkbox disabled />
        Disabled
      </label>
    </div>
  )
}

export function RadioDemo() {
  return (
    <RadioGroup defaultValue="team" className="gap-3">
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
  )
}

export function SwitchDemo() {
  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center justify-between gap-8 text-body">
        Assistant
        <Switch defaultChecked />
      </label>
      <label className="flex items-center justify-between gap-8 text-body">
        Comments
        <Switch />
      </label>
      <label className="flex items-center justify-between gap-8 text-body opacity-50">
        Disabled
        <Switch disabled />
      </label>
    </div>
  )
}

export function SegmentedControlDemo() {
  return (
    <SegmentedControl defaultValue={["30d"]} aria-label="Date range">
      <SegmentedControlItem value="7d">7 days</SegmentedControlItem>
      <SegmentedControlItem value="30d">30 days</SegmentedControlItem>
      <SegmentedControlItem value="90d">90 days</SegmentedControlItem>
    </SegmentedControl>
  )
}

export function SpinnerDemo() {
  return (
    <div className="flex items-center gap-3">
      <Spinner />
      <Spinner className="size-6" />
      <span className="text-body text-muted-foreground">Loading</span>
    </div>
  )
}

export function SkeletonDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  )
}

export function SeparatorDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <span className="text-body">Above</span>
      <Separator />
      <span className="text-body">Below</span>
      <div className="flex h-8 items-center gap-3">
        <span className="text-body">Left</span>
        <Separator orientation="vertical" />
        <span className="text-body">Right</span>
      </div>
    </div>
  )
}

export function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-40 w-64 rounded-md border border-border">
      <div className="flex flex-col gap-2 p-3">
        {Array.from({ length: 20 }, (_, index) => (
          <div key={index} className="flex items-center gap-2 text-body">
            <Mail className="size-4 text-icon" />
            Item {index + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}

export function CommandDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2 text-body text-muted-foreground">
      <Command className="size-4" />
      <Search className="size-4" />
      <Settings className="size-4" />
      <ChevronRight className="size-4" />
    </div>
  )
}
