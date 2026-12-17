"use client"

import { Button } from "@minthe/ui/button"
import {
  Popover,
  PopoverHeader,
  PopoverPopup,
  PopoverPortal,
  PopoverPositioner,
  PopoverTitle,
  PopoverTrigger,
} from "@minthe/ui/popover"
import { Switch, SwitchContent, SwitchField, SwitchHeader, SwitchLabel, SwitchThumb } from "@minthe/ui/switch"

const PopoverSettingsExample = () => (
  <Popover>
    <PopoverTrigger
      render={
        <Button size="base" variant="secondary">
          Page settings
        </Button>
      }
    />
    <PopoverPortal>
      <PopoverPositioner align="start">
        <PopoverPopup className="w-72">
          <PopoverHeader>
            <PopoverTitle>Page settings</PopoverTitle>
          </PopoverHeader>
          <SwitchField side="end">
            <Switch defaultChecked size="small">
              <SwitchThumb />
            </Switch>
            <SwitchContent>
              <SwitchHeader>
                <SwitchLabel>Show in navigation</SwitchLabel>
              </SwitchHeader>
            </SwitchContent>
          </SwitchField>
          <SwitchField side="end">
            <Switch size="small">
              <SwitchThumb />
            </Switch>
            <SwitchContent>
              <SwitchHeader>
                <SwitchLabel>Hide from search</SwitchLabel>
              </SwitchHeader>
            </SwitchContent>
          </SwitchField>
        </PopoverPopup>
      </PopoverPositioner>
    </PopoverPortal>
  </Popover>
)

export default PopoverSettingsExample
