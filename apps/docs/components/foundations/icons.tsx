import {
  Bell,
  CircleCheck,
  Copy,
  Globe,
  Pencil,
  Plus,
  Search,
  Settings,
  Trash2,
} from "lucide-react"
import { Alert, AlertContent, AlertTitle } from "@minthe/ui/alert"
import { Badge } from "@minthe/ui/badge"
import { Button } from "@minthe/ui/button"
import { Input } from "@minthe/ui/input"
import { Link } from "@minthe/ui/link"
import {
  FoundationSection,
  InlineCode,
  PreviewStage,
  Prose,
  ProseCodeBlock,
  ProseTable,
} from "@/components/foundations/foundation-primitives"

const buttonWithIconCode = `<Button aria-label="Settings" variant="ghost" size="base" shape="square">
  <Settings />
</Button>`

export function IconsFoundation() {
  return (
    <>
      <FoundationSection id="preview" title="Preview">
        <PreviewStage label="Icon preview" className="min-h-[160px]">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button variant="primary" size="base">
              <Plus />
              New page
            </Button>
            <Button variant="secondary" size="base">
              <Copy />
              Copy link
            </Button>
            <Button
              variant="ghost"
              size="base"
              shape="square"
              aria-label="Settings"
            >
              <Settings />
            </Button>
          </div>
        </PreviewStage>
      </FoundationSection>

      <FoundationSection id="the-set" title="The set">
        <Prose>
          Minthe does not export an icon set. Components accept any{" "}
          <InlineCode>currentColor</InlineCode> SVG, and the docs and built-in
          glyphs use <InlineCode>lucide-react</InlineCode>. Stay on one set so
          stroke weights match within a row.
        </Prose>
        <PreviewStage label="Icon set sample" className="min-h-[120px]">
          <div className="flex flex-wrap items-center justify-center gap-5 text-icon">
            <Bell aria-hidden="true" className="size-5" />
            <Search aria-hidden="true" className="size-5" />
            <Pencil aria-hidden="true" className="size-5" />
            <Trash2 aria-hidden="true" className="size-5" />
            <Globe aria-hidden="true" className="size-5" />
            <CircleCheck aria-hidden="true" className="size-5" />
          </div>
        </PreviewStage>
        <ProseTable
          head={["Name", "Use"]}
          rows={[
            ["lucide-react", "The icon set used by Minthe components and docs examples"],
            ["@central-icons-react/round-outlined-radius-2-stroke-2", "Optional alternative; stay on one set per row"],
            ["inline SVG", "Any currentColor SVG sized and colored by the host slot"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="slots" title="Slots">
        <Prose>
          Components size and color the icons you pass. Inside a slot, add no
          classes.
        </Prose>
        <PreviewStage label="Icon slots" className="min-h-[200px]">
          <div className="flex w-full max-w-xl flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button variant="secondary" size="base">
                <Pencil />
                Edit
              </Button>
              <Badge variant="secondary">
                <CircleCheck />
                Draft saved
              </Badge>
              <Link href="#slots" iconLeft={<Search />}>
                Search docs
              </Link>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Input aria-label="Search field" placeholder="Search" className="w-48" />
              <Alert className="w-auto py-2">
                <AlertContent>
                  <AlertTitle icon={<CircleCheck />}>Draft saved</AlertTitle>
                </AlertContent>
              </Alert>
            </div>
          </div>
        </PreviewStage>
        <ProseTable
          head={["Prop", "Use"]}
          rows={[
            ["Button children, Link iconLeft / iconRight", "16px, sized by the host slot"],
            ["Badge children", "12px, sized by the badge"],
            ["CardHeader icon", "16px inside the icon tile"],
            ["Alert variant icon", "16px, built in; pass your own SVG as the first child to replace it"],
            ["Menu, Select, Combobox rows", "16px, with an 8px gap to the label"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="color" title="Color">
        <Prose>
          Outside a slot, size the icon with <InlineCode>size-4</InlineCode> and
          color it with an icon token.
        </Prose>
        <PreviewStage label="Icon colors" className="min-h-[120px]">
          <div className="flex items-center gap-8">
            <div className="flex flex-col items-center gap-2">
              <Settings aria-hidden="true" className="size-4 text-icon" />
              <span className="font-mono text-meta-sm text-weak">base</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Settings aria-hidden="true" className="size-4 text-icon-muted" />
              <span className="font-mono text-meta-sm text-weak">weak</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Settings aria-hidden="true" className="size-4 text-icon-subtle" />
              <span className="font-mono text-meta-sm text-weak">weaker</span>
            </div>
          </div>
        </PreviewStage>
        <ProseTable
          head={["Class", "Use"]}
          rows={[
            ["text-icon", "Icons that carry meaning"],
            ["text-icon-muted", "Quiet icons next to a label"],
            ["text-icon-subtle", "Decorative only"],
          ]}
        />
      </FoundationSection>

      <FoundationSection id="meaning" title="Meaning">
        <Prose>
          Lucide icons render <InlineCode>aria-hidden=&quot;true&quot;</InlineCode>{" "}
          by default. Name the control, not the icon.
        </Prose>
        <PreviewStage label="Icon button labeling" className="min-h-[120px]">
          <Button
            variant="ghost"
            size="base"
            shape="square"
            aria-label="Settings"
          >
            <Settings />
          </Button>
        </PreviewStage>
        <ProseCodeBlock code={buttonWithIconCode} language="tsx" />
        <ProseTable
          head={["Name", "Use"]}
          rows={[
            ["aria-label", "Required on an icon-only button and checked by the minthe/icon-button-needs-label rule"],
            ["rtl:rotate-180", "Arrows and chevrons on right-to-left (RTL) pages"],
          ]}
        />
        <Prose>
          For keyboard glyphs use <InlineCode>Kbd</InlineCode>, not arrow or
          command icons placed inline. A standalone meaningful icon takes{" "}
          <InlineCode>aria-hidden=&quot;false&quot;</InlineCode> and{" "}
          <InlineCode>role=&quot;img&quot;</InlineCode> with a label.
        </Prose>
      </FoundationSection>
    </>
  )
}
