"use client"

import { Link } from "@minthe/ui/link"
import { List, ListItem } from "@minthe/ui/list"

export function ListLinksDemo() {
  return (
    <List variant="bullet" className="max-w-md">
      <ListItem>
        <Link href="/docs/components/accordion">Accordion</Link> for stacked
        disclosure sections.
      </ListItem>
      <ListItem>
        <Link href="/docs/components/pagination">Pagination</Link> for long
        result sets.
      </ListItem>
    </List>
  )
}
