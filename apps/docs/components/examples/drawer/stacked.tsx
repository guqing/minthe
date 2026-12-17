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

const DrawerStackedExample = () => (
  <Drawer>
    <DrawerTrigger
      render={
        <Button size="base" variant="secondary">
          Billing
        </Button>
      }
    />
    <DrawerPortal>
      <DrawerBackdrop />
      <DrawerViewport>
        <DrawerPopup>
          <DrawerHeader>
            <DrawerTitle>Billing</DrawerTitle>
            <DrawerDescription>You are on the Pro plan.</DrawerDescription>
          </DrawerHeader>
          <DrawerContent>
            <p className="text-15-regular text-text-main-base">
              Next invoice: $300 on January 1.
            </p>
          </DrawerContent>
          <DrawerFooter>
            <Drawer>
              <DrawerTrigger
                render={
                  <Button size="base" variant="secondary">
                    Change plan
                  </Button>
                }
              />
              <DrawerPortal>
                <DrawerBackdrop />
                <DrawerViewport>
                  <DrawerPopup>
                    <DrawerHeader>
                      <DrawerTitle>Change plan</DrawerTitle>
                      <DrawerDescription>
                        The new price starts next month.
                      </DrawerDescription>
                    </DrawerHeader>
                    <DrawerContent>
                      <p className="text-15-regular text-text-main-base">
                        Enterprise adds SSO and audit logs.
                      </p>
                    </DrawerContent>
                    <DrawerFooter>
                      <DrawerClose
                        render={
                          <Button size="base" variant="secondary">
                            Back
                          </Button>
                        }
                      />
                      <DrawerClose
                        render={
                          <Button size="base" variant="primary">
                            Contact sales
                          </Button>
                        }
                      />
                    </DrawerFooter>
                  </DrawerPopup>
                </DrawerViewport>
              </DrawerPortal>
            </Drawer>
            <DrawerClose
              render={
                <Button size="base" variant="primary">
                  Done
                </Button>
              }
            />
          </DrawerFooter>
        </DrawerPopup>
      </DrawerViewport>
    </DrawerPortal>
  </Drawer>
)

export default DrawerStackedExample
