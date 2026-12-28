"use client";

import { Checkbox } from "@minthe-ui/ui/checkbox";
import { List } from "@minthe-ui/ui/list";

const TASKS = [
  { done: true, task: "Write the quickstart" },
  { done: true, task: "Add the API reference" },
  { done: false, task: "Invite your team" },
];

const ChecklistExample = () => (
  <List.Root className="w-fit max-w-60">
    {TASKS.map(({ done, task }) => (
      <List.Item key={task}>
        <List.Marker>
          <Checkbox.Root aria-label={task} checked={done} readOnly>
            <Checkbox.Indicator />
          </Checkbox.Root>
        </List.Marker>
        {task}
      </List.Item>
    ))}
  </List.Root>
);

export default ChecklistExample;