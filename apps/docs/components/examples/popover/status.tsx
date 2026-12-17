"use client"

import { Button } from "@minthe/ui/button"
import {
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverPortal,
  PopoverPositioner,
  PopoverTrigger,
} from "@minthe/ui/popover"

type IconProps = { children: React.ReactNode; className?: string }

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
)

const Info = () => (
  <Icon>
    <path
      clipRule="evenodd"
      d="M8 1.33C4.32 1.33 1.33 4.32 1.33 8C1.33 11.68 4.32 14.67 8 14.67C11.68 14.67 14.67 11.68 14.67 8C14.67 4.32 11.68 1.33 8 1.33ZM6.67 7.33C6.67 7.06 6.89 6.83 7.17 6.83H8C8.28 6.83 8.5 7.06 8.5 7.33L8.5 10.83C8.5 11.11 8.28 11.33 8 11.33C7.72 11.33 7.5 11.11 7.5 10.83L7.5 7.83H7.17C6.89 7.83 6.67 7.61 6.67 7.33ZM8 4.83C7.72 4.83 7.5 5.06 7.5 5.33C7.5 5.61 7.72 5.83 8 5.83C8.28 5.83 8.5 5.61 8.5 5.33C8.5 5.06 8.28 4.83 8 4.83Z"
      fill="currentColor"
      fillRule="evenodd"
      stroke="none"
    />
  </Icon>
)

const PopoverStatusExample = () => (
  <Popover>
    <PopoverTrigger
      render={
        <Button
          aria-label="Site status"
          iconLeft={<Info />}
          shape="square"
          size="base"
          variant="secondary"
        />
      }
    />
    <PopoverPortal>
      <PopoverPositioner side="inline-end">
        <PopoverPopup aria-label="Site status" className="w-64">
          <PopoverDescription>
            Last deployed 4 minutes ago from main.
          </PopoverDescription>
        </PopoverPopup>
      </PopoverPositioner>
    </PopoverPortal>
  </Popover>
)

export default PopoverStatusExample
