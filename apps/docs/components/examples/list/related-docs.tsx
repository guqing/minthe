"use client"

import { Link } from "@minthe/ui/link"
import { List, ListItem } from "@minthe/ui/list"

export function ListRelatedDocsDemo() {
  return (
    <List variant="bullet" className="max-w-md">
      <ListItem>
        <Link href="/docs/components/docs-table">Docs table</Link> builds paged
        reference tables on top of Table.
      </ListItem>
      <ListItem>
        <Link href="/docs/components/middle-truncation">Middle truncation</Link>{" "}
        keeps long identifiers readable in tables.
      </ListItem>
      <ListItem>
        <Link href="/docs/components/api-field">API field</Link> documents
        request and response parameters.
      </ListItem>
    </List>
  )
}
