"use client"

import { useState } from "react"
import { Button, type ButtonVariant } from "@minthe/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@minthe/ui/dialog"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const triggerVariants = [
  { label: "primary", value: "primary" },
  { label: "secondary", value: "secondary" },
  { label: "brand", value: "brand" },
]

export function DialogPlayground() {
  const [triggerVariant, setTriggerVariant] =
    useState<ButtonVariant>("primary")
  const [showClose, setShowClose] = useState(true)

  const code = [
    "<Dialog>",
    `  <DialogTrigger render={<Button variant="${triggerVariant}" size="base" />}>`,
    "    Open dialog",
    "  </DialogTrigger>",
    `  <DialogContent${showClose ? "" : " showCloseButton={false}"}>`,
    "    <DialogHeader>",
    "      <DialogTitle>Publish this page?</DialogTitle>",
    "      <DialogDescription>",
    "        Readers will see the new version as soon as it is published.",
    "      </DialogDescription>",
    "    </DialogHeader>",
    "    <DialogFooter>",
    '      <DialogClose render={<Button variant="secondary" size="base" />}>Cancel</DialogClose>',
    '      <DialogClose render={<Button variant="primary" size="base" />}>Publish</DialogClose>',
    "    </DialogFooter>",
    "  </DialogContent>",
    "</Dialog>",
  ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <Dialog>
          <DialogTrigger
            render={
              <Button variant={triggerVariant} size="base" />
            }
          >
            Open dialog
          </DialogTrigger>
          <DialogContent showCloseButton={showClose}>
            <DialogHeader>
              <DialogTitle>Publish this page?</DialogTitle>
              <DialogDescription>
                Readers will see the new version as soon as it is published.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose
                render={<Button variant="secondary" size="base" />}
              >
                Cancel
              </DialogClose>
              <DialogClose render={<Button variant="primary" size="base" />}>
                Publish
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      }
      controls={[
        {
          type: "select",
          label: "trigger variant",
          value: triggerVariant,
          options: triggerVariants,
          onChange: (value) => setTriggerVariant(value as ButtonVariant),
        },
        {
          type: "switch",
          label: "close button",
          checked: showClose,
          onChange: setShowClose,
        },
      ]}
    />
  )
}
