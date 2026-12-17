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
import { InputControl, InputGroup, InputHeader, InputLabel, InputRoot } from "@minthe/ui/input"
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
                <InputRoot name="name">
                  <InputHeader>
                    <InputLabel>Name</InputLabel>
                  </InputHeader>
                  <InputGroup size="base" surface={2}>
                    <InputControl
                      autoComplete="name"
                      defaultValue="Ada Park"
                    />
                  </InputGroup>
                </InputRoot>
                <InputRoot name="role">
                  <InputHeader>
                    <InputLabel>Role</InputLabel>
                  </InputHeader>
                  <InputGroup size="base" surface={2}>
                    <InputControl defaultValue="Developer advocate" />
                  </InputGroup>
                </InputRoot>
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
