"use client"

import { List, ListItem } from "@minthe/ui/list"

export function ListVariantsDemo() {
  return (
    <div className="grid w-full max-w-2xl gap-6 sm:grid-cols-3">
      <div className="flex flex-col gap-2">
        <span className="text-meta text-muted-foreground">Bulleted</span>
        <List variant="bullet" aria-label="Features">
          <ListItem>Local preview</ListItem>
          <ListItem>Custom domain</ListItem>
          <ListItem>Search indexing</ListItem>
        </List>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-meta text-muted-foreground">Numbered</span>
        <List variant="numbered" aria-label="Setup steps">
          <ListItem>Install the CLI</ListItem>
          <ListItem>Connect the repository</ListItem>
          <ListItem>Publish the docs</ListItem>
        </List>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-meta text-muted-foreground">Checked</span>
        <List variant="checked" aria-label="Checklist">
          <ListItem>Published site</ListItem>
          <ListItem>Verified domain</ListItem>
          <ListItem>Invited the team</ListItem>
        </List>
      </div>
    </div>
  )
}
