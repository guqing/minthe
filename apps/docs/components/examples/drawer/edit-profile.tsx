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
import { Input } from "@minthe/ui/input"
import { useState } from "react"

const DrawerEditProfileExample = () => {
  const [open, setOpen] = useState(false)

  return (
    <Drawer onOpenChange={setOpen} open={open}>
      <DrawerTrigger
        render={
          <Button size="base" variant="secondary">
            Edit profile
          </Button>
        }
      />
      <DrawerPortal>
        <DrawerBackdrop />
        <DrawerViewport>
          <DrawerPopup>
            <DrawerHeader>
              <DrawerTitle>Edit profile</DrawerTitle>
              <DrawerDescription>
                Your name and role show on pages you author.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerContent>
              <form
                className="flex flex-col gap-4"
                id="profile"
                onSubmit={(event) => {
                  event.preventDefault()
                  setOpen(false)
                }}
              >
                <div className="flex flex-col gap-1.5">
                  <label className="text-13-bold text-text-main-strong">
                    Name
                  </label>
                  <Input autoComplete="name" defaultValue="Ada Park" name="name" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-13-bold text-text-main-strong">
                    Role
                  </label>
                  <Input defaultValue="Developer advocate" name="role" />
                </div>
              </form>
            </DrawerContent>
            <DrawerFooter>
              <DrawerClose
                render={
                  <Button size="base" variant="secondary">
                    Cancel
                  </Button>
                }
              />
              <Button
                form="profile"
                size="base"
                type="submit"
                variant="primary"
              >
                Save
              </Button>
            </DrawerFooter>
          </DrawerPopup>
        </DrawerViewport>
      </DrawerPortal>
    </Drawer>
  )
}

export default DrawerEditProfileExample
