"use client"

import { Button } from "@minthe-ui/ui/button";
import { ButtonGroup } from "@minthe-ui/ui/button-group";
import { Menu } from "@minthe-ui/ui/menu";

type IconProps = { children: React.ReactNode; className?: string };

const Icon = ({ children, className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    height="16"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 16 16"
    width="16"
  >
    {children}
  </svg>
);

const ChevronGrabberVertical = () => (
  <Icon>
    <path d="M5.33 6 8 3.33 10.67 6" />
    <path d="M5.33 10 8 12.67 10.67 10" />
  </Icon>
);

const SplitExample = () => (
  <ButtonGroup>
    <Button size="base" variant="primary">
      Publish
    </Button>
    <Menu.Root>
      <Menu.Trigger
        render={
          <Button
            aria-label="More publish options"
            shape="square"
            size="base"
            variant="primary"
          >
            <ChevronGrabberVertical />
          </Button>
        }
      />
      <Menu.Portal>
        <Menu.Positioner align="end">
          <Menu.Popup>
            <Menu.Item>Publish and notify</Menu.Item>
            <Menu.Item>Schedule</Menu.Item>
            <Menu.Item>Save as draft</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  </ButtonGroup>
);

export default SplitExample;
