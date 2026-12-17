"use client"

import { Button } from "@minthe/ui/button"
import { ButtonGroup } from "@minthe/ui/button-group"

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
