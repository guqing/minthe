"use client"

import { List, ListItem } from "@minthe/ui/list"

export function ListStartDemo() {
  return (
    <List variant="numbered" start={3} className="max-w-md">
      <ListItem>Configure the domain</ListItem>
      <ListItem>Wait for DNS verification</ListItem>
      <ListItem>Enable HTTPS redirects</ListItem>
    </List>
  )
}
