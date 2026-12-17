"use client"

import { List, ListItem } from "@minthe/ui/list"

export function ListBulletedDemo() {
  return (
    <List className="w-fit max-w-60">
      <ListItem>Install the CLI</ListItem>
      <ListItem>
        Create a project
        <List>
          <ListItem>Pick a theme</ListItem>
          <ListItem>Add your logo</ListItem>
        </List>
      </ListItem>
      <ListItem>Push to deploy</ListItem>
    </List>
  )
}
