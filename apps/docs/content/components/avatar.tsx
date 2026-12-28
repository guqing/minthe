import { AvatarPlayground } from "@/components/playgrounds/avatar"
import SizesExample from "@/components/examples/avatar/sizes"
import ContentExample from "@/components/examples/avatar/content"
import GroupExample from "@/components/examples/avatar/group"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "avatar",
  title: "Avatar",
  description: "Square identity chip (from 16 to 48px) showing an image, a first-letter fallback, an icon, or a seeded dither pattern, with a built-in shimmer while a slow photo loads; `Avatar.Group` stacks them with overflow.",
  group: "Components",
  playground: <AvatarPlayground />,
  examples: [
    {
      id: "sizes",
      title: "Sizes",
      description: "Eight sizes, 16–48px. Pass the full name, and the fallback shows its first letter.",
      render: <SizesExample />,
      code: exampleSources["avatar/sizes"],
    },
    {
      id: "content",
      title: "Photo, letter, icon, and pattern",
      description: "A photo with a letter behind it, a letter alone, an icon, and a seeded pattern for a workspace without a logo.",
      render: <ContentExample />,
      code: exampleSources["avatar/content"],
    },
    {
      id: "group",
      title: "Group with overflow",
      description: "`Avatar.Group` overlaps the avatars and hands everything past `max` to your overflow component, here a menu.",
      render: <GroupExample />,
      code: exampleSources["avatar/group"],
    },
  ],
  anatomy: "import { Avatar, AvatarFallback, AvatarImage } from \"@minthe-ui/ui/avatar\";\n\n<Avatar aria-label=\"Ada Lovelace\" size={20}>\n  <AvatarImage src=\"/ada.jpg\" />\n  <AvatarFallback>Ada Lovelace</AvatarFallback>\n</Avatar>;",
  props: [
    {
      part: "Root",
      props: [
        {
          name: "size",
          required: true,
          type: "16 | 18 | 20 | 24 | 28 | 32 | 40 | 48",
          description: "A number literal (`size={20}`). Sets box, radius, text and fallback SVG size.",
        },
        {
          name: "seed",
          type: "string",
          description: "Deterministic dither pattern shown until an `Image` loads; hides `Fallback`. For workspaces and organizations, not people.",
        },
        {
          name: "aria-label",
          type: "string",
          description: "Gives `Root` `role=\"img\"`; without it the avatar is decorative.",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "Base UI pass-through.",
        },
      ],
    },
    {
      part: "Image",
      props: [
        {
          name: "src",
          type: "string",
          description: "",
        },
        {
          name: "alt",
          type: "string",
          default: "\"\"",
          description: "Leave it empty; `Root` 's `aria-label` names the avatar.",
        },
        {
          name: "pending",
          type: "boolean",
          default: "false",
          description: "The `src` itself is still resolving (signed URL, lookup): shows the loading shimmer. Drop it once `src` is set.",
        },
        {
          name: "onLoadingStatusChange",
          type: "(status) => void",
          description: "Avatar uses it for the shimmer and still calls yours.",
        },
      ],
    },
    {
      part: "Fallback",
      props: [
        {
          name: "children",
          type: "string | ReactNode",
          description: "A string collapses to its first code point, uppercased; an `<svg>` renders as is.",
        },
        {
          name: "delay",
          type: "number",
          default: "0",
          description: "Milliseconds before the fallback mounts. Leave it; the shimmer already covers an unresolved photo.",
        },
      ],
    },
    {
      part: "Group",
      props: [
        {
          name: "size",
          required: true,
          type: "28 | 32",
          description: "Also picks the overlap (5px at 28, 6px at 32).",
        },
        {
          name: "max",
          type: "number",
          description: "Children past `max` go to `overflow`. Defaults to all.",
        },
        {
          name: "overflow",
          required: true,
          type: "ComponentType<{ hidden: ReactNode[]; size: AvatarGroupSize }>",
          description: "Rendered last, only when something is hidden.",
        },
        {
          name: "aria-label",
          type: "string",
          description: "`Group` has `role=\"group\"`; name it.",
        },
      ],
    },
    {
      part: "Overflow",
      props: [
        {
          name: "count",
          required: true,
          type: "number",
          description: "Becomes `aria-label=\"{count} more\"`.",
        },
        {
          name: "size",
          required: true,
          type: "28 | 32",
          description: "32 maps to Button `size=\"base\"`, 28 to `size=\"small\"`.",
        },
      ],
    },
  ],
  stylingHooks: [
    {
      name: "data-component-item=\"avatar\"",
      description: "The root chip. While loading, target `[data-component-item=\"avatar\"]:has(> [data-loading])`.",
    },
    {
      name: "data-component-item=\"avatar-image\"",
      description: "The image. During the fade it has `data-starting-style` / `data-ending-style`.",
    },
    {
      name: "data-component-item=\"avatar-fallback\"",
      description: "The letter, icon, or custom fallback. `Image` and `Fallback` take turns in the DOM, so expect one of them outside the crossfade.",
    },
    {
      name: "data-component-item=\"avatar-group\"",
      description: "The group wrapper.",
    },
    {
      name: "data-component-item=\"avatar-overflow\" / \"avatar-overflow-icon\"",
      description: "The overflow button is a Button, so it has `data-disabled` and `data-popup-open` as a Menu or Popover trigger; its icon is the `avatar-overflow-icon`. There is no size attribute.",
    },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["m-*", "order-*", "self-*", "col-*"],
        lookWith: [],
      },
      {
        part: "Group",
        accepts: ["m-*", "order-*", "self-*", "col-*"],
        lookWith: [],
      },
      {
        part: "Overflow",
        accepts: ["m-*", "order-*", "self-*", "col-*"],
        lookWith: [],
      },
    ],
  },
  gotchas: [
    "Always render both `Image` and `Fallback`; never `src ? <Image /> : <Fallback />`. The `<img>` stays out of the DOM until loaded and `Fallback` shows while `src` is missing, loading, or broken, so the ternary only adds a flash. Keep `Fallback` with `seed` too.",
    "The loading shimmer is built in, server-rendered, and fades as the photo fades in; on error the pattern or letter returns. Don't wrap an avatar in `Skeleton` or gate it on a `loaded` flag.",
    "The shimmer only tracks the `<img>`. When `src` comes from a request, pass `pending={isPending}` instead of branching.",
    "Pass the full name to `Fallback`: `\"AL\"` renders `\"A\"`. Two-letter initials are not supported.",
    "`Group` and `Overflow` take only `28 | 32`; 40 and 48 are for standalone avatars.",
    "Omit `aria-label` on `Root` when adjacent text names the person (Menu item, table cell), or it is read twice.",
    "`Group` counts direct children, so a `Tooltip` wrapper counts as one avatar and a fragment defeats `max`.",
    "`hidden` is the array of hidden elements, not names. Keep your own list to render the overflow contents.",
    "`Root` is a non-focusable `<span>`. For a keyboard-reachable tooltip, add `tabIndex={0}` to the `Avatar` you pass to `TooltipTrigger render`.",
    "Never use a bare `Avatar` as a `MenuTrigger` or `PopoverTrigger`; it has no button semantics. Wrap it in `Button shape=\"square\" variant=\"ghost\"` with the `aria-label` on the Button. The stack's overflow trigger is `AvatarOverflow`.",
    "No status dots or presence rings are built in; compose them outside the chip.",
  ],
  patterns: [
    {
      title: "Letter, icon, pattern",
      description: "Use the full name for the fallback, an `<svg>` for icons, and a stable `seed` for workspaces.",
      code: "<Avatar aria-label=\"Ada Lovelace\" size={24}><AvatarFallback>Ada Lovelace</AvatarFallback></Avatar>\n<Avatar aria-label=\"Luna\" size={28}><AvatarFallback><User /></AvatarFallback></Avatar>\n<Avatar aria-label={workspace.name} seed={workspace.id} size={32}>\n  <AvatarImage src={workspace.logo} />\n  <AvatarFallback>{workspace.name}</AvatarFallback>\n</Avatar>",
    },
    {
      title: "Inside a Menu item",
      description: "The text names it, so no `aria-label`; the item spaces it, so no margin.",
      code: "<MenuItem>\n  <Avatar size={16}>\n    <AvatarFallback>{name}</AvatarFallback>\n  </Avatar>\n  {name}\n</MenuItem>",
    },
    {
      title: "Group with an overflow Menu",
      description: "`hidden` is the array of hidden elements; render the overflow contents from your own list.",
      code: "const Overflow = ({\n  hidden,\n  size,\n}: {\n  hidden: React.ReactNode[];\n  size: AvatarGroupSize;\n}) => (\n  <Menu>\n    <MenuTrigger render={<AvatarOverflow count={hidden.length} size={size} />} />\n    <MenuContent align=\"start\">\n      {PEOPLE.slice(PEOPLE.length - hidden.length).map((name) => (\n        <MenuItem key={name}>{name}</MenuItem>\n      ))}\n    </MenuContent>\n  </Menu>\n);\n\n<AvatarGroup aria-label=\"Collaborators\" max={4} overflow={Overflow} size={32}>\n  {PEOPLE.map((name) => (\n    <Avatar key={name} aria-label={name} size={32}>\n      <AvatarFallback>{name}</AvatarFallback>\n    </Avatar>\n  ))}\n</AvatarGroup>",
    },
  ],
})
