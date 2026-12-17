"use client"

import { useState } from "react"
import { Button } from "@minthe/ui/button"
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogDismiss,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
  type DialogVariant,
} from "@minthe/ui/dialog"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const variantOptions = [
  { label: "default", value: "default" },
  { label: "announcement", value: "announcement" },
  { label: "document", value: "document" },
]

const imports = `import { Button } from "@minthe/ui/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogDismiss,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
} from "@minthe/ui/dialog";`

function defaultCode() {
  return `${imports}

<Dialog>
  <DialogTrigger
    render={
      <Button size="base" variant="secondary">
        Publish
      </Button>
    }
  />
  <DialogPortal>
    <DialogBackdrop />
    <DialogViewport>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>Publish changes</DialogTitle>
          <DialogDescription>Your edits go live for every reader.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose
            render={
              <Button size="base" variant="secondary">
                Cancel
              </Button>
            }
          />
          <DialogClose
            render={
              <Button size="base" variant="primary">
                Publish
              </Button>
            }
          />
        </DialogFooter>
      </DialogPopup>
    </DialogViewport>
  </DialogPortal>
</Dialog>`
}

function announcementCode() {
  return `${imports}

<Dialog variant="announcement">
  <DialogTrigger
    render={
      <Button size="base" variant="secondary">
        Show news
      </Button>
    }
  />
  <DialogPortal>
    <DialogViewport>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>Dark mode</DialogTitle>
          <DialogDescription>Switch themes from the header.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogDismiss>Not now</DialogDismiss>
          <DialogClose
            render={
              <Button size="base" variant="primary">
                Try it
              </Button>
            }
          />
        </DialogFooter>
      </DialogPopup>
    </DialogViewport>
  </DialogPortal>
</Dialog>`
}

function documentCode() {
  return `${imports}

<Dialog variant="document">
  <DialogTrigger
    render={
      <Button size="base" variant="secondary">
        What’s new
      </Button>
    }
  />
  <DialogPortal>
    <DialogBackdrop />
    <DialogViewport>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>Changelog</DialogTitle>
          <DialogDescription>Nov 28</DialogDescription>
        </DialogHeader>
        <DialogContent className="gap-6">
          <section className="flex flex-col gap-1">
            <h3 className="text-15-bold text-text-main-strong">Faster search</h3>
            <p className="text-15-regular text-text-main-base">Exact title matches now rank first.</p>
          </section>
          <section className="flex flex-col gap-1">
            <h3 className="text-15-bold text-text-main-strong">Preview links</h3>
            <p className="text-15-regular text-text-main-base">Pull requests get a link to every changed page.</p>
          </section>
          <section className="flex flex-col gap-1">
            <h3 className="text-15-bold text-text-main-strong">Broken link check</h3>
            <p className="text-15-regular text-text-main-base">The editor flags broken internal links before you publish.</p>
          </section>
        </DialogContent>
      </DialogPopup>
    </DialogViewport>
  </DialogPortal>
</Dialog>`
}

export function DialogPlayground() {
  const [variant, setVariant] = useState<DialogVariant>("default")
  const code =
    variant === "announcement"
      ? announcementCode()
      : variant === "document"
        ? documentCode()
        : defaultCode()

  return (
    <PlaygroundPanel
      ariaLabel="Dialog playground preview"
      language="tsx"
      code={code}
      preview={
        variant === "announcement" ? (
          <Dialog variant="announcement">
            <DialogTrigger
              render={
                <Button size="base" variant="secondary">
                  Show news
                </Button>
              }
            />
            <DialogPortal>
              <DialogViewport>
                <DialogPopup>
                  <DialogHeader>
                    <DialogTitle>Dark mode</DialogTitle>
                    <DialogDescription>
                      Switch themes from the header.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogDismiss>Not now</DialogDismiss>
                    <DialogClose
                      render={
                        <Button size="base" variant="primary">
                          Try it
                        </Button>
                      }
                    />
                  </DialogFooter>
                </DialogPopup>
              </DialogViewport>
            </DialogPortal>
          </Dialog>
        ) : variant === "document" ? (
          <Dialog variant="document">
            <DialogTrigger
              render={
                <Button size="base" variant="secondary">
                  What’s new
                </Button>
              }
            />
            <DialogPortal>
              <DialogBackdrop />
              <DialogViewport>
                <DialogPopup>
                  <DialogHeader>
                    <DialogTitle>Changelog</DialogTitle>
                    <DialogDescription>Nov 28</DialogDescription>
                  </DialogHeader>
                  <DialogContent className="gap-6">
                    <section className="flex flex-col gap-1">
                      <h3 className="text-15-bold text-text-main-strong">
                        Faster search
                      </h3>
                      <p className="text-15-regular text-text-main-base">
                        Exact title matches now rank first.
                      </p>
                    </section>
                    <section className="flex flex-col gap-1">
                      <h3 className="text-15-bold text-text-main-strong">
                        Preview links
                      </h3>
                      <p className="text-15-regular text-text-main-base">
                        Pull requests get a link to every changed page.
                      </p>
                    </section>
                    <section className="flex flex-col gap-1">
                      <h3 className="text-15-bold text-text-main-strong">
                        Broken link check
                      </h3>
                      <p className="text-15-regular text-text-main-base">
                        The editor flags broken internal links before you
                        publish.
                      </p>
                    </section>
                  </DialogContent>
                </DialogPopup>
              </DialogViewport>
            </DialogPortal>
          </Dialog>
        ) : (
          <Dialog>
            <DialogTrigger
              render={
                <Button size="base" variant="secondary">
                  Publish
                </Button>
              }
            />
            <DialogPortal>
              <DialogBackdrop />
              <DialogViewport>
                <DialogPopup>
                  <DialogHeader>
                    <DialogTitle>Publish changes</DialogTitle>
                    <DialogDescription>
                      Your edits go live for every reader.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose
                      render={
                        <Button size="base" variant="secondary">
                          Cancel
                        </Button>
                      }
                    />
                    <DialogClose
                      render={
                        <Button size="base" variant="primary">
                          Publish
                        </Button>
                      }
                    />
                  </DialogFooter>
                </DialogPopup>
              </DialogViewport>
            </DialogPortal>
          </Dialog>
        )
      }
      controls={[
        {
          type: "select",
          label: "variant",
          value: variant,
          options: variantOptions,
          onChange: (value) => setVariant(value as DialogVariant),
        },
      ]}
    />
  )
}
