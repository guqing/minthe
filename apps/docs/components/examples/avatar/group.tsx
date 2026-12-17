"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarOverflow,
  type AvatarGroupSize,
} from "@minthe/ui/avatar";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@minthe/ui/menu";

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
  <Menu>
    <MenuTrigger render={<AvatarOverflow count={hidden.length} size={size} />} />
    <MenuContent align="start">
      {PEOPLE.slice(PEOPLE.length - hidden.length).map((name) => (
        <MenuItem key={name}>
          <Avatar size={16}>
            <AvatarFallback>{name}</AvatarFallback>
          </Avatar>
          {name}
        </MenuItem>
      ))}
    </MenuContent>
  </Menu>
);

const GroupExample = () => (
  <AvatarGroup aria-label="Collaborators" max={4} overflow={Overflow} size={32}>
    {PEOPLE.map((name) => (
      <Avatar aria-label={name} key={name} size={32}>
        <AvatarFallback>{name}</AvatarFallback>
      </Avatar>
    ))}
  </AvatarGroup>
);

export default GroupExample;
