"use client"

import { List, ListItem } from "@minthe/ui/list"

export function ListNumberedDemo() {
  return (
    <List className="w-fit max-w-60" marker="number">
      <ListItem>Install the CLI</ListItem>
      <ListItem>
        Create a project
        <List marker="number">
          <ListItem>Pick a theme</ListItem>
          <ListItem>Add your logo</ListItem>
        </List>
      </ListItem>
      <ListItem>Push to deploy</ListItem>
    </List>
  )
}
