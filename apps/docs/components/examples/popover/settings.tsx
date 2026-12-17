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
import { Switch } from "@minthe/ui/switch"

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
          <label className="flex items-center justify-between gap-3">
            <span className="text-13-bold text-text-main-strong">
              Show in navigation
            </span>
            <Switch defaultChecked size="small" />
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-13-bold text-text-main-strong">
              Hide from search
            </span>
            <Switch size="small" />
          </label>
        </PopoverPopup>
      </PopoverPositioner>
    </PopoverPortal>
  </Popover>
)

export default PopoverSettingsExample
