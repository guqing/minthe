"use client";

import { List } from "@minthe-ui/ui/list";

const NumberedExample = () => (
  <List.Root className="w-fit max-w-60" marker="number">
    <List.Item>Install the CLI</List.Item>
    <List.Item>
      Create a project
      <List.Root marker="number">
        <List.Item>Pick a theme</List.Item>
        <List.Item>Add your logo</List.Item>
      </List.Root>
    </List.Item>
    <List.Item>Push to deploy</List.Item>
  </List.Root>
);

export default NumberedExample;