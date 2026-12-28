"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage, type AvatarSize } from "@minthe-ui/ui/avatar"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const PHOTO =
  "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=128&h=128&fit=crop&dpr=2&q=80"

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

const User = () => (
  <Icon>
    <circle cx="8" cy="5.25" r="2.5" />
    <path d="M2.75 13.5a5.25 5.25 0 0 1 10.5 0" />
  </Icon>
)

const sizeOptions = ["16", "18", "20", "24", "28", "32", "40", "48"].map((value) => ({
  label: value,
  value,
}))

const contentOptions = [
  { label: "photo", value: "photo" },
  { label: "letter", value: "letter" },
  { label: "icon", value: "icon" },
  { label: "pattern", value: "pattern" },
]

const userHelpers = `type IconProps = { children: React.ReactNode; className?: string };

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
);

const User = () => (
  <Icon>
    <circle cx="8" cy="5.25" r="2.5" />
    <path d="M2.75 13.5a5.25 5.25 0 0 1 10.5 0" />
  </Icon>
);`

export function AvatarPlayground() {
  const [size, setSize] = useState("40")
  const [content, setContent] = useState("photo")

  const numericSize = Number(size) as AvatarSize

  let preview: React.ReactNode
  let code: string

  if (content === "letter") {
    preview = (
      <Avatar aria-label="Grace Hopper" size={numericSize}>
        <AvatarFallback>Grace Hopper</AvatarFallback>
      </Avatar>
    )
    code = [
      `import { Avatar, AvatarFallback } from "@minthe-ui/ui/avatar";`,
      "",
      `<Avatar aria-label="Grace Hopper" size={${size}}>`,
      "  <AvatarFallback>Grace Hopper</AvatarFallback>",
      "</Avatar>",
    ].join("\n")
  } else if (content === "icon") {
    preview = (
      <Avatar aria-label="Guest" size={numericSize}>
        <AvatarFallback>
          <User />
        </AvatarFallback>
      </Avatar>
    )
    code = [
      `import { Avatar, AvatarFallback } from "@minthe-ui/ui/avatar";`,
      "",
      userHelpers,
      "",
      `<Avatar aria-label="Guest" size={${size}}>`,
      "  <AvatarFallback>",
      "    <User />",
      "  </AvatarFallback>",
      "</Avatar>",
    ].join("\n")
  } else if (content === "pattern") {
    preview = (
      <Avatar aria-label="Acme docs" seed="acme-docs" size={numericSize}>
        <AvatarFallback>Acme docs</AvatarFallback>
      </Avatar>
    )
    code = [
      `import { Avatar, AvatarFallback } from "@minthe-ui/ui/avatar";`,
      "",
      `<Avatar aria-label="Acme docs" seed="acme-docs" size={${size}}>`,
      "  <AvatarFallback>Acme docs</AvatarFallback>",
      "</Avatar>",
    ].join("\n")
  } else {
    preview = (
      <Avatar aria-label="Luna" size={numericSize}>
        <AvatarImage src={PHOTO} />
        <AvatarFallback>Luna</AvatarFallback>
      </Avatar>
    )
    code = [
      `import { Avatar, AvatarFallback, AvatarImage } from "@minthe-ui/ui/avatar";`,
      "",
      `<Avatar aria-label="Luna" size={${size}}>`,
      `  <AvatarImage src="${PHOTO}" />`,
      "  <AvatarFallback>Luna</AvatarFallback>",
      "</Avatar>",
    ].join("\n")
  }

  return (
    <PlaygroundPanel
      ariaLabel="Avatar playground preview"
      language="tsx"
      code={code}
      preview={preview}
      controls={[
        {
          type: "select",
          label: "size",
          value: size,
          options: sizeOptions,
          onChange: setSize,
        },
        {
          type: "select",
          label: "content",
          value: content,
          options: contentOptions,
          onChange: setContent,
        },
      ]}
    />
  )
}
