"use client"

import { Checkbox, CheckboxIndicator } from "@minthe/ui/checkbox"
import { List, ListItem, ListMarker } from "@minthe/ui/list"

const TASKS = [
  { done: true, task: "Write the quickstart" },
  { done: true, task: "Add the API reference" },
  { done: false, task: "Invite your team" },
]

export function ListChecklistDemo() {
  return (
    <List className="w-fit max-w-60">
      {TASKS.map(({ done, task }) => (
        <ListItem key={task}>
          <ListMarker>
            <Checkbox aria-label={task} checked={done} readOnly>
              <CheckboxIndicator />
            </Checkbox>
          </ListMarker>
          {task}
        </ListItem>
      ))}
    </List>
  )
}
