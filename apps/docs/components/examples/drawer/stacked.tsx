"use client"

import { Button } from "@minthe-ui/ui/button";
import { Drawer } from "@minthe-ui/ui/drawer";

const StackedExample = () => (
  <Drawer.Root>
    <Drawer.Trigger
      render={
        <Button size="base" variant="secondary">
          Billing
        </Button>
      }
    />
    <Drawer.Portal>
      <Drawer.Backdrop />
      <Drawer.Viewport>
        <Drawer.Popup>
          <Drawer.Header>
            <Drawer.Title>Billing</Drawer.Title>
            <Drawer.Description>You are on the Pro plan.</Drawer.Description>
          </Drawer.Header>
          <Drawer.Content>
            <p className="text-15-regular text-text-main-base">
              Next invoice: $300 on January 1.
            </p>
          </Drawer.Content>
          <Drawer.Footer>
            <Drawer.Root>
              <Drawer.Trigger
                render={
                  <Button size="base" variant="secondary">
                    Change plan
                  </Button>
                }
              />
              <Drawer.Portal>
                <Drawer.Backdrop />
                <Drawer.Viewport>
                  <Drawer.Popup>
                    <Drawer.Header>
                      <Drawer.Title>Change plan</Drawer.Title>
                      <Drawer.Description>
                        The new price starts next month.
                      </Drawer.Description>
                    </Drawer.Header>
                    <Drawer.Content>
                      <p className="text-15-regular text-text-main-base">
                        Enterprise adds SSO and audit logs.
                      </p>
                    </Drawer.Content>
                    <Drawer.Footer>
                      <Drawer.Close
                        render={
                          <Button size="base" variant="secondary">
                            Back
                          </Button>
                        }
                      />
                      <Drawer.Close
                        render={
                          <Button size="base" variant="primary">
                            Contact sales
                          </Button>
                        }
                      />
                    </Drawer.Footer>
                  </Drawer.Popup>
                </Drawer.Viewport>
              </Drawer.Portal>
            </Drawer.Root>
            <Drawer.Close
              render={
                <Button size="base" variant="primary">
                  Done
                </Button>
              }
            />
          </Drawer.Footer>
        </Drawer.Popup>
      </Drawer.Viewport>
    </Drawer.Portal>
  </Drawer.Root>
);

export default StackedExample;
