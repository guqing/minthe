"use client"

import { useState } from "react"
import {
  Alert,
  AlertAction,
  AlertActions,
  AlertClose,
  AlertContent,
  AlertDescription,
  AlertTitle,
  type AlertLayout,
  type AlertVariant,
} from "@minthe-ui/ui/alert"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const variantOptions = [
  { label: "default", value: "default" },
  { label: "info", value: "info" },
  { label: "success", value: "success" },
  { label: "warning", value: "warning" },
  { label: "destructive", value: "destructive" },
]

const layoutOptions = [
  { label: "default", value: "default" },
  { label: "banner", value: "banner" },
]

function buildCode(
  variant: AlertVariant,
  layout: AlertLayout,
  description: boolean,
  showActions: boolean
) {
  const layoutAttr = layout === "banner" ? ' layout="banner"' : ""
  const actions =
    layout === "banner"
      ? [
          "    <AlertAction>Publish</AlertAction>",
          "    <AlertClose>Dismiss</AlertClose>",
        ]
      : [
          "    <AlertClose>Dismiss</AlertClose>",
          "    <AlertAction>Publish</AlertAction>",
        ]
  return [
    'import { Alert, AlertAction, AlertActions, AlertClose, AlertContent, AlertDescription, AlertTitle } from "@minthe-ui/ui/alert";',
    "",
    `<Alert${layoutAttr} variant="${variant}">`,
    "  <AlertContent>",
    `    <AlertTitle variant="${variant}">Unpublished changes</AlertTitle>`,
    description
      ? "    <AlertDescription>Visitors see your edits after you publish.</AlertDescription>"
      : null,
    "  </AlertContent>",
    showActions ? "  <AlertActions>" : null,
    ...(showActions ? actions : []),
    showActions ? "  </AlertActions>" : null,
    "</Alert>",
  ]
    .filter((line): line is string => line !== null)
    .join("\n")
}

export function AlertPlayground() {
  const [variant, setVariant] = useState<AlertVariant>("warning")
  const [layout, setLayout] = useState<AlertLayout>("default")
  const [description, setDescription] = useState(true)
  const [showActions, setShowActions] = useState(true)

  const actions =
    layout === "banner" ? (
      <>
        <AlertAction>Publish</AlertAction>
        <AlertClose>Dismiss</AlertClose>
      </>
    ) : (
      <>
        <AlertClose>Dismiss</AlertClose>
        <AlertAction>Publish</AlertAction>
      </>
    )

  return (
    <PlaygroundPanel
      language="tsx"
      ariaLabel="Alert playground preview"
      code={buildCode(variant, layout, true, true)}
      preview={
        <div className="w-full">
          <Alert layout={layout} variant={variant}>
            <AlertContent>
              <AlertTitle variant={variant}>Unpublished changes</AlertTitle>
              {description ? (
                <AlertDescription>
                  Visitors see your edits after you publish.
                </AlertDescription>
              ) : null}
            </AlertContent>
            {showActions ? <AlertActions>{actions}</AlertActions> : null}
          </Alert>
        </div>
      }
      controls={[
        {
          type: "select",
          label: "variant",
          value: variant,
          options: variantOptions,
          onChange: (value) => setVariant(value as AlertVariant),
        },
        {
          type: "segmented",
          label: "layout",
          value: layout,
          options: layoutOptions,
          onChange: (value) => setLayout(value as AlertLayout),
        },
        {
          type: "switch",
          label: "description",
          checked: description,
          onChange: setDescription,
        },
        {
          type: "switch",
          label: "actions",
          checked: showActions,
          onChange: setShowActions,
        },
      ]}
    />
  )
}
