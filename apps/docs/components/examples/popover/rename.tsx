"use client"

import { Button } from "@minthe/ui/button"
import { InputControl, InputGroup, InputHeader, InputLabel, InputRoot } from "@minthe/ui/input"
import {
  Popover,
  PopoverClose,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverPopup,
  PopoverPortal,
  PopoverPositioner,
  PopoverTitle,
  PopoverTrigger,
} from "@minthe/ui/popover"

const PopoverRenameExample = () => (
  <Popover>
    <PopoverTrigger
      render={
        <Button size="base" variant="secondary">
          Rename page
        </Button>
      }
    />
    <PopoverPortal>
      <PopoverPositioner align="start">
        <PopoverPopup className="w-80">
          <PopoverHeader>
            <PopoverTitle>Rename page</PopoverTitle>
            <PopoverDescription>
              The slug updates with the title.
            </PopoverDescription>
          </PopoverHeader>
          <InputRoot name="title">
            <InputHeader>
              <InputLabel>Title</InputLabel>
            </InputHeader>
            <InputGroup size="base" surface={2}>
              <InputControl defaultValue="Getting started" />
            </InputGroup>
          </InputRoot>
          <PopoverFooter>
            <PopoverClose
              render={
                <Button size="small" variant="secondary">
                  Cancel
                </Button>
              }
            />
            <PopoverClose
              render={
                <Button size="small" variant="primary">
                  Save
                </Button>
              }
            />
          </PopoverFooter>
        </PopoverPopup>
      </PopoverPositioner>
    </PopoverPortal>
  </Popover>
)

export default PopoverRenameExample
