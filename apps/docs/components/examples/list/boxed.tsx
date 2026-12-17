"use client"

import { List, ListItem } from "@minthe/ui/list"

export function ListBoxedDemo() {
  return (
    <List className="w-fit max-w-60" marker="box" start={4}>
      <ListItem>Add a custom domain</ListItem>
      <ListItem>Point the CNAME record</ListItem>
      <ListItem>Invite your team</ListItem>
    </List>
  )
}
