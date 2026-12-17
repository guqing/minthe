"use client"

import { List, ListItem } from "@minthe/ui/list"

export function ListChecklistDemo() {
  return (
    <List variant="checked" className="max-w-md">
      <ListItem>Published site</ListItem>
      <ListItem>Verified custom domain</ListItem>
      <ListItem>Invited the team</ListItem>
      <ListItem>Enabled weekly backups</ListItem>
    </List>
  )
}
