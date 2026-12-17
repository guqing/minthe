"use client"

import { Button } from "@minthe/ui/button"
import { ButtonGroup } from "@minthe/ui/button-group"
import { ChevronDown, Plus } from "lucide-react"

export function ButtonGroupDemo() {
  return (
    <ButtonGroup aria-label="Publish actions">
      <Button variant="secondary" size="base">
        Preview
      </Button>
      <Button variant="primary" size="base">
        Publish
      </Button>
    </ButtonGroup>
  )
}

export function ButtonGroupVerticalDemo() {
  return (
    <ButtonGroup orientation="vertical" aria-label="Sort order">
      <Button variant="secondary" size="base">
        Newest
      </Button>
      <Button variant="secondary" size="base">
        Most viewed
      </Button>
      <Button variant="secondary" size="base">
        Recently updated
      </Button>
    </ButtonGroup>
  )
}

export function ButtonGroupRenderDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ButtonGroup
        aria-label="Editor actions"
        render={<nav aria-label="Editor actions" />}
      >
        <Button
          variant="secondary"
          size="base"
          render={<a href="#examples" />}
          nativeButton={false}
        >
          Docs
        </Button>
        <Button variant="secondary" size="base">
          Changelog
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Create actions">
        <Button
          variant="primary"
          size="base"
        >
          <Plus aria-hidden="true" />
          New page
        </Button>
        <Button
          variant="primary"
          size="base"
          shape="square"
          aria-label="More create options"
        >
          <ChevronDown aria-hidden="true" />
        </Button>
      </ButtonGroup>
    </div>
  )
}
