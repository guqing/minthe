"use client";

import { Avatar } from "@minthe-ui/ui/avatar";
import type { AvatarGroupSize } from "@minthe-ui/ui/avatar";
import { Menu } from "@minthe-ui/ui/menu";

const PEOPLE = [
  "Ada Lovelace",
  "Grace Hopper",
  "Linus Torvalds",
  "Margaret Hamilton",
  "Ken Thompson",
  "Barbara Liskov",
];

type OverflowProps = {
  hidden: React.ReactNode[];
  size: AvatarGroupSize;
};

const Overflow = ({ hidden, size }: OverflowProps) => (
  <Menu.Root>
    <Menu.Trigger
      render={<Avatar.Overflow count={hidden.length} size={size} />}
    />
    <Menu.Portal>
      <Menu.Positioner align="start">
        <Menu.Popup>
          {PEOPLE.slice(PEOPLE.length - hidden.length).map((name) => (
            <Menu.Item key={name}>
              <Avatar.Root size={16}>
                <Avatar.Fallback>{name}</Avatar.Fallback>
              </Avatar.Root>
              {name}
            </Menu.Item>
          ))}
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  </Menu.Root>
);

const GroupExample = () => (
  <Avatar.Group
    aria-label="Collaborators"
    max={4}
    overflow={Overflow}
    size={32}
  >
    {PEOPLE.map((name) => (
      <Avatar.Root aria-label={name} key={name} size={32}>
        <Avatar.Fallback>{name}</Avatar.Fallback>
      </Avatar.Root>
    ))}
  </Avatar.Group>
);

export default GroupExample;
