"use client"

import { Button } from "@minthe/ui/button"
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPopup,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
  DrawerViewport,
} from "@minthe/ui/drawer"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import { Button } from "@minthe/ui/button";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPopup,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
  DrawerViewport,
} from "@minthe/ui/drawer";

<Drawer>
  <DrawerTrigger
    render={
      <Button size="base" variant="secondary">
        View invoice
      </Button>
    }
  />
  <DrawerPortal>
    <DrawerBackdrop />
    <DrawerViewport>
      <DrawerPopup>
        <DrawerHeader>
          <DrawerTitle>Invoice #1042</DrawerTitle>
          <DrawerDescription>Paid on November 1.</DrawerDescription>
        </DrawerHeader>
        <DrawerContent>
          <p className="text-15-regular text-text-main-base">
            Pro plan, one month: $300.
          </p>
        </DrawerContent>
        <DrawerFooter>
          <DrawerClose
            render={
              <Button size="base" variant="secondary">
                Close
              </Button>
            }
          />
        </DrawerFooter>
      </DrawerPopup>
    </DrawerViewport>
  </DrawerPortal>
</Drawer>`

export function DrawerPlayground() {
  return (
    <PlaygroundPanel
      ariaLabel="Drawer playground preview"
      language="tsx"
      code={code}
      preview={
        <Drawer>
          <DrawerTrigger
            render={
              <Button size="base" variant="secondary">
                View invoice
              </Button>
            }
          />
          <DrawerPortal>
            <DrawerBackdrop />
            <DrawerViewport>
              <DrawerPopup>
                <DrawerHeader>
                  <DrawerTitle>Invoice #1042</DrawerTitle>
                  <DrawerDescription>Paid on November 1.</DrawerDescription>
                </DrawerHeader>
                <DrawerContent>
                  <p className="text-15-regular text-text-main-base">
                    Pro plan, one month: $300.
                  </p>
                </DrawerContent>
                <DrawerFooter>
                  <DrawerClose
                    render={
                      <Button size="base" variant="secondary">
                        Close
                      </Button>
                    }
                  />
                </DrawerFooter>
              </DrawerPopup>
            </DrawerViewport>
          </DrawerPortal>
        </Drawer>
      }
    />
  )
}
