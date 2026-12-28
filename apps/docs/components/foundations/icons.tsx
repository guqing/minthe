"use client"

import { Fragment, type ReactNode, type SVGProps } from "react"
import { Alert, AlertContent, AlertTitle } from "@minthe-ui/ui/alert"
import { Button } from "@minthe-ui/ui/button"
import { Link } from "@minthe-ui/ui/link"
import { Heading } from "@/components/docs-heading"
import {
  FoundationContent,
  FoundationStage,
  InlineCode,
  Prose,
  ProseCodeBlock,
  Swatch,
  TextTable,
} from "@/components/foundations/foundation-primitives"

const iconCode = `<Button
  aria-label="Settings"
  iconLeft={<IconSettingsGear1 />}
  shape="square"
  size="base"
  variant="ghost"
/>`

function Glyph({
  children,
  ...props
}: SVGProps<SVGSVGElement> & { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="16"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="16"
      {...props}
    >
      {children}
    </svg>
  )
}

function IconSearch(props: SVGProps<SVGSVGElement>) {
  return (
    <Glyph {...props}>
      <path d="M11 18C14.866 18 18 14.866 18 11C18 7.134 14.866 4 11 4C7.134 4 4 7.134 4 11C4 14.866 7.134 18 11 18Z" />
      <path d="M20 20L16.05 16.05" />
    </Glyph>
  )
}

function IconSettings(props: SVGProps<SVGSVGElement>) {
  return (
    <Glyph {...props}>
      <path d="M18.98 6.926L12.98 3.552C12.372 3.209 11.628 3.209 11.02 3.552L5.019 6.926C4.39 7.281 4 7.947 4 8.67V15.331C4 16.053 4.39 16.719 5.02 17.074L11.02 20.448C11.628 20.791 12.372 20.791 12.98 20.448L18.98 17.073C19.61 16.719 20 16.053 20 15.33V8.67C20 7.947 19.61 7.281 18.98 6.926Z" />
      <path d="M15 12C15 13.657 13.657 15 12 15C10.343 15 9 13.657 9 12C9 10.343 10.343 9 12 9C13.657 9 15 10.343 15 12Z" />
    </Glyph>
  )
}

function IconFolder(props: SVGProps<SVGSVGElement>) {
  return (
    <Glyph {...props}>
      <path d="M3 6V17C3 18.105 3.895 19 5 19H19C20.105 19 21 18.105 21 17V9C21 7.895 20.105 7 19 7H12.535C12.201 7 11.889 6.833 11.703 6.555L10.594 4.891C10.223 4.334 9.598 4 8.93 4H5C3.895 4 3 4.895 3 6Z" />
    </Glyph>
  )
}

function IconTrash(props: SVGProps<SVGSVGElement>) {
  return (
    <Glyph {...props}>
      <path d="M5 6.5L5.872 19.138C5.944 20.186 6.816 21 7.867 21H16.133C17.184 21 18.056 20.186 18.128 19.138L19 6.5" />
      <path d="M10 11V16" />
      <path d="M14 11V16" />
      <path d="M3.5 6H20.5" />
      <path d="M8.071 5.746C8.423 3.897 10.049 2.5 12 2.5C13.951 2.5 15.576 3.897 15.929 5.746" />
    </Glyph>
  )
}

function IconPencil(props: SVGProps<SVGSVGElement>) {
  return (
    <Glyph {...props}>
      <path d="M18.414 3.914L20.086 5.586C20.867 6.367 20.867 7.633 20.086 8.414L18 10.5L7.793 20.707C7.605 20.895 7.351 21 7.086 21H3V16.914C3 16.649 3.105 16.395 3.293 16.207L13.5 6L15.586 3.914C16.367 3.133 17.633 3.133 18.414 3.914Z" />
      <path d="M13.5 6L18 10.5" />
    </Glyph>
  )
}

function IconArrowRight(props: SVGProps<SVGSVGElement>) {
  return (
    <Glyph {...props}>
      <path d="M14 6L20 12L14 18" />
      <path d="M19 12H4" />
    </Glyph>
  )
}

function IconChevronRight(props: SVGProps<SVGSVGElement>) {
  return (
    <Glyph {...props}>
      <path d="M9 4L15.586 10.586C16.367 11.367 16.367 12.633 15.586 13.414L9 20" />
    </Glyph>
  )
}

function IconInfo(props: SVGProps<SVGSVGElement>) {
  return (
    <Glyph {...props}>
      <path d="M11 11H12V16M21 12C21 16.971 16.971 21 12 21C7.029 21 3 16.971 3 12C3 7.029 7.029 3 12 3C16.971 3 21 7.029 21 12Z" />
      <circle cx="12" cy="8" fill="currentColor" r="0.75" />
    </Glyph>
  )
}

function IconPlus(props: SVGProps<SVGSVGElement>) {
  return (
    <Glyph {...props}>
      <path d="M12 7V12M12 12V17M12 12H7M12 12H17" />
    </Glyph>
  )
}

const setIcons = [
  IconSearch,
  IconSettings,
  IconFolder,
  IconTrash,
  IconPencil,
  IconArrowRight,
  IconChevronRight,
  IconInfo,
]

export function IconsFoundation() {
  return (
    <FoundationContent>
      <FoundationStage
        label="Icons in a button and an icon-only button"
        minHeight="min-h-50"
      >
        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="base"
            iconLeft={<IconPlus aria-hidden="true" />}
          >
            New page
          </Button>
          <Button
            aria-label="Settings"
            variant="ghost"
            size="base"
            shape="square"
            iconLeft={<IconSettings aria-hidden="true" />}
          />
        </div>
      </FoundationStage>

      <Heading as="h2" id="the-set">
        The set
      </Heading>
      <Prose>
        Minthe does not export an icon set. Use{" "}
        <Link
          href="https://centralicons.com"
          rel="noreferrer"
          target="_blank"
          iconRight
        >
          Central Icons
        </Link>
        , the set Minthe is designed with, in its round outlined variant. Stay on
        that one set so stroke weights match within a row.
      </Prose>
      <FoundationStage label="Central Icons, round outlined" minHeight="min-h-40">
        <div className="flex flex-wrap items-center justify-center gap-5 @max-[18.75rem]:grid @max-[18.75rem]:grid-cols-4 @max-[18.75rem]:justify-items-center">
          {setIcons.map((Icon, index) => (
            <Icon
              key={index}
              aria-hidden="true"
              className="size-5 text-icon-main-base"
            />
          ))}
        </div>
      </FoundationStage>
      <TextTable
        head={["Name", "Use"]}
        rows={[
          [
            <code key="round">round-outlined-radius-2-stroke-2</code>,
            "The one variant to use",
          ],
          [
            <Fragment key="other">
              <code>lucide-react</code> <code>@heroicons</code>
            </Fragment>,
            <Fragment key="other-use">
              Other icon sets. The review in the <code>minthe</code> skill flags
              them.
            </Fragment>,
          ],
        ]}
      />

      <Heading as="h2" id="slots">
        Slots
      </Heading>
      <Prose>
        Components size and color the icons you pass. Inside a slot, add no
        classes.
      </Prose>
      <FoundationStage
        label="Icon sizes in a button, a field, and an alert"
        minHeight="min-h-50"
      >
        <div className="flex flex-wrap items-center justify-center gap-8 @max-[26.75rem]:grid @max-[26.75rem]:justify-items-center">
          <div className="flex flex-col items-center gap-3">
            <Button
              variant="secondary"
              size="base"
              iconLeft={<IconPencil aria-hidden="true" />}
            >
              Edit
            </Button>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              16 in a button
            </span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <span className="flex h-8 w-40 items-center gap-1.5 rounded-6 bg-surface-main-surface-2 px-2.5 text-14-regular text-text-main-weak shadow-weak">
              <IconSearch
                aria-hidden="true"
                className="size-4 shrink-0 text-icon-main-weak"
              />
              Search
            </span>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              16 in a field
            </span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-60">
              <Alert variant="info">
                <AlertContent>
                  <AlertTitle variant="info">Draft saved</AlertTitle>
                </AlertContent>
              </Alert>
            </div>
            <span className="font-mono text-[0.75rem]/4 text-text-main-weak">
              20 in an alert
            </span>
          </div>
        </div>
      </FoundationStage>
      <TextTable
        head={["Prop", "Use"]}
        rows={[
          [
            <Fragment key="sides">
              <code>iconLeft</code> <code>iconRight</code>
            </Fragment>,
            <Fragment key="sides-use">
              Button and <code>SegmentedControl.Item</code>, 16px
            </Fragment>,
          ],
          [
            <code key="icon">icon</code>,
            <Fragment key="icon-use">
              Badge and <code>Input.Description</code>, 16px
            </Fragment>,
          ],
          [
            <Fragment key="alert">
              <code>icon</code> on <code>Alert.Title</code>
            </Fragment>,
            "A filled icon, 20px",
          ],
        ]}
      />

      <Heading as="h2" id="color">
        Color
      </Heading>
      <Prose>
        Outside a slot, size the icon with <InlineCode>size-4</InlineCode> and
        color it with an icon token.
      </Prose>
      <TextTable
        head={["Class", "Use"]}
        rows={[
          [
            <>
              <Swatch token="icon-main-base" />
              <code>text-icon-main-base</code>
            </>,
            "Icons that carry meaning",
          ],
          [
            <>
              <Swatch token="icon-main-weak" />
              <code>text-icon-main-weak</code>
            </>,
            "Quiet icons next to a label",
          ],
          [
            <>
              <Swatch token="icon-main-weaker" />
              <code>text-icon-main-weaker</code>
            </>,
            "Decorative only",
          ],
        ]}
      />

      <Heading as="h2" id="meaning">
        Meaning
      </Heading>
      <Prose>
        Central Icons are hidden from screen readers by default. Name the
        control, not the icon.
      </Prose>
      <ProseCodeBlock
        code={iconCode}
        language="tsx"
        title="toolbar.tsx"
        lineNumbers
      />
      <TextTable
        head={["Name", "Use"]}
        rows={[
          [
            <code key="aria-label">aria-label</code>,
            <Fragment key="aria-label-use">
              Required on an icon-only button and checked by the{" "}
              <code>minthe/icon-button-needs-label</code> rule
            </Fragment>,
          ],
          [
            <code key="rtl">rtl:rotate-180</code>,
            "Arrows and chevrons on right-to-left (RTL) pages",
          ],
        ]}
      />
    </FoundationContent>
  )
}
