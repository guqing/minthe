import { Button } from "@minthe/ui/button"
import { Input } from "@minthe/ui/input"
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
          <div className="flex flex-col gap-1.5">
            <label className="text-13-bold text-text-main-strong">Title</label>
            <Input defaultValue="Getting started" name="title" />
          </div>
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
