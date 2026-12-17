"use client"

import { Button } from "@minthe/ui/button"
import { ButtonGroup } from "@minthe/ui/button-group"

export function ButtonGroupRenderDemo() {
  return (
    <ButtonGroup
      aria-label="Editor actions"
      render={<nav aria-label="Editor actions" />}
    >
      <Button
        variant="secondary"
        size="base"
        render={<a href="/docs" />}
        nativeButton={false}
      >
        Docs
      </Button>
      <Button variant="secondary" size="base">
        Changelog
      </Button>
    </ButtonGroup>
  )
}
