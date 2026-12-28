"use client"

import { Button } from "@minthe-ui/ui/button";
import { Drawer } from "@minthe-ui/ui/drawer";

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
];

const DeploymentLogExample = () => (
  <Drawer.Root>
    <Drawer.Trigger
      render={
        <Button size="base" variant="secondary">
          View deployment
        </Button>
      }
    />
    <Drawer.Portal>
      <Drawer.Backdrop />
      <Drawer.Viewport>
        <Drawer.Popup>
          <Drawer.Header>
            <Drawer.Title>Deployment #1482</Drawer.Title>
            <Drawer.Description>
              Triggered by a push to main 4 minutes ago.
            </Drawer.Description>
          </Drawer.Header>
          <Drawer.Content>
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
          </Drawer.Content>
          <Drawer.Footer>
            <Drawer.Close
              render={
                <Button size="base" variant="secondary">
                  Close
                </Button>
              }
            />
          </Drawer.Footer>
        </Drawer.Popup>
      </Drawer.Viewport>
    </Drawer.Portal>
  </Drawer.Root>
);

export default DeploymentLogExample;
