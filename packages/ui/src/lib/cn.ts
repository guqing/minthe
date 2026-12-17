import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "title",
            "heading",
            "subheading",
            "heading-sm",
            "body-lg",
            "body-lg-strong",
            "label",
            "body",
            "meta",
            "meta-sm",
            "code",
            "code-sm",
          ],
        },
      ],
      "text-color": [
        {
          text: [
            "foreground",
            "muted-foreground",
            "primary-foreground",
            "secondary-foreground",
            "accent-foreground",
            "popover-foreground",
            "card-foreground",
            "sidebar-foreground",
            "sidebar-accent-foreground",
            "destructive",
            "success",
            "warning",
            "info",
            "brand",
            "brand-foreground",
            "icon",
            "icon-muted",
            "icon-subtle",
            "stroke",
            "stroke-strong",
            "stroke-stronger",
            "weak",
          ],
        },
      ],
      "bg-color": [
        {
          bg: [
            "background",
            "foreground",
            "card",
            "popover",
            "primary",
            "secondary",
            "muted",
            "accent",
            "destructive",
            "destructive-surface",
            "success",
            "success-surface",
            "warning",
            "warning-surface",
            "info",
            "info-surface",
            "border",
            "input",
            "ring",
            "brand",
            "surface-raised",
            "surface-overlay",
            "surface-sunken",
            "backdrop",
            "sidebar",
            "sidebar-accent",
            "sidebar-primary",
            "hover",
            "primary-hover",
            "secondary-hover",
            "card-hover",
            "selection",
          ],
        },
      ],
      "border-color": [
        {
          border: [
            "border",
            "input",
            "ring",
            "sidebar-border",
            "stroke",
            "stroke-strong",
            "stroke-stronger",
            "destructive",
            "destructive-border",
            "success",
            "success-border",
            "warning",
            "warning-border",
            "info",
            "info-border",
          ],
        },
      ],
      "ring-color": [
        {
          ring: [
            "ring",
            "brand",
            "destructive",
            "success",
            "warning",
            "info",
          ],
        },
      ],
      shadow: [
        {
          shadow: [
            "weak",
            "base",
            "strong",
            "stronger",
            "toast",
            "weak-focus",
            "weak-destructive",
            "weak-brand",
            "weak-no-inset",
            "focus-ring",
          ],
        },
      ],
      rounded: [
        {
          rounded: ["sm", "md", "lg", "xl"],
        },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
