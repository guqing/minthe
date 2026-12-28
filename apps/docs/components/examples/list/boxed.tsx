"use client";

import { List } from "@minthe-ui/ui/list";

const BoxedExample = () => (
  <List.Root className="w-fit max-w-60" marker="box" start={4}>
    <List.Item>Add a custom domain</List.Item>
    <List.Item>Point the CNAME record</List.Item>
    <List.Item>Invite your team</List.Item>
  </List.Root>
);

export default BoxedExample;