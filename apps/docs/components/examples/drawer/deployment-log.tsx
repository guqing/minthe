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

const STEPS = [
  "Cloning the repository",
  "Installing dependencies",
  "Reading docs.json",
  "Validating 184 pages",
  "Reading the OpenAPI spec",
  "Generating 62 endpoint pages",
  "Checking internal links",
  "Building search index",
  "Rendering pages",
  "Optimizing 341 images",
  "Uploading assets",
  "Updating llms.txt",
  "Purging the cache",
  "Deployment live",
]

const DrawerDeploymentLogExample = () => (
  <Drawer>
    <DrawerTrigger
      render={
        <Button size="base" variant="secondary">
          View deployment
        </Button>
      }
    />
    <DrawerPortal>
      <DrawerBackdrop />
      <DrawerViewport>
        <DrawerPopup>
          <DrawerHeader>
            <DrawerTitle>Deployment #1482</DrawerTitle>
            <DrawerDescription>
              Triggered by a push to main 4 minutes ago.
            </DrawerDescription>
          </DrawerHeader>
          <DrawerContent>
            <ol className="flex flex-col gap-3">
              {STEPS.map((step, index) => (
                <li className="flex gap-3 text-14-regular" key={step}>
                  <span className="w-6 shrink-0 text-text-main-weak tabular-nums">
                    {index + 1}
                  </span>
                  <span className="text-text-main-base">{step}</span>
                </li>
              ))}
            </ol>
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
)

export default DrawerDeploymentLogExample
