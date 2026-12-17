import * as React from "react"
import { cn } from "@/lib/cn"

export interface ColorPaletteItem {
  name: string
  value: string
  color?: string
  description?: string
}

export interface ColorSwatchProps extends React.ComponentProps<"div"> {
  name: string
  value: string
  color?: string
  description?: string
}

function ColorSwatch({
  name,
  value,
  color,
  description,
  className,
  ...props
}: ColorSwatchProps) {
  return (
    <div
      data-slot="color-swatch"
      className={cn(
        "overflow-hidden rounded-md border border-border bg-card shadow-weak",
        className
      )}
      {...props}
    >
      <div
        data-slot="color-swatch-chip"
        aria-hidden="true"
        className="h-14 w-full"
        style={{ backgroundColor: color ?? value }}
      />
      <div className="flex flex-col gap-0.5 px-2 py-1.5">
        <span
          data-slot="color-swatch-name"
          className="truncate text-label text-foreground"
        >
          {name}
        </span>
        <span
          data-slot="color-swatch-value"
          className="truncate font-mono text-code-sm text-muted-foreground"
        >
          {value}
        </span>
        {description ? (
          <span
            data-slot="color-swatch-description"
            className="text-meta-sm text-muted-foreground"
          >
            {description}
          </span>
        ) : null}
      </div>
    </div>
  )
}

export interface ColorPaletteProps
  extends Omit<React.ComponentProps<"div">, "title"> {
  colors: ColorPaletteItem[]
  layout?: "grid" | "rows"
  title?: React.ReactNode
  description?: React.ReactNode
}

function ColorPalette({
  colors,
  layout = "grid",
  title,
  description,
  className,
  ...props
}: ColorPaletteProps) {
  const hasDescription = colors.some((item) => item.description)

  return (
    <div
      data-slot="color-palette"
      data-layout={layout}
      className={cn("flex flex-col gap-3", className)}
      {...props}
    >
      {title || description ? (
        <div
          data-slot="color-palette-header"
          className="flex flex-col gap-0.5"
        >
          {title ? (
            <div
              data-slot="color-palette-title"
              className="text-heading-sm text-foreground"
            >
              {title}
            </div>
          ) : null}
          {description ? (
            <p
              data-slot="color-palette-description"
              className="text-body text-muted-foreground"
            >
              {description}
            </p>
          ) : null}
        </div>
      ) : null}

      {layout === "grid" ? (
        <div
          data-slot="color-palette-grid"
          className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-2"
        >
          {colors.map((item, index) => (
            <ColorSwatch
              key={`${item.name}-${index}`}
              name={item.name}
              value={item.value}
              color={item.color}
              description={item.description}
            />
          ))}
        </div>
      ) : (
        <div
          data-slot="color-palette-table-wrap"
          className="overflow-x-auto rounded-lg border border-border"
        >
          <table
            data-slot="color-palette-table"
            className="w-full text-left text-body"
          >
            <thead className="bg-muted text-meta text-muted-foreground">
              <tr>
                <th scope="col" className="w-10 px-3 py-2">
                  <span className="sr-only">Swatch</span>
                </th>
                <th scope="col" className="px-3 py-2 font-medium">
                  Name
                </th>
                <th scope="col" className="px-3 py-2 font-medium">
                  Value
                </th>
                {hasDescription ? (
                  <th scope="col" className="px-3 py-2 font-medium">
                    Usage
                  </th>
                ) : null}
              </tr>
            </thead>
            <tbody>
              {colors.map((item, index) => (
                <tr
                  key={`${item.name}-${index}`}
                  data-slot="color-palette-row"
                  className="border-t border-border"
                >
                  <td className="px-3 py-2">
                    <span
                      data-slot="color-palette-chip"
                      aria-hidden="true"
                      className="block size-5 rounded-sm border border-border"
                      style={{ backgroundColor: item.color ?? item.value }}
                    />
                  </td>
                  <td
                    data-slot="color-palette-name"
                    className="px-3 py-2 text-label text-foreground"
                  >
                    {item.name}
                  </td>
                  <td
                    data-slot="color-palette-value"
                    className="px-3 py-2 font-mono text-code-sm text-muted-foreground"
                  >
                    {item.value}
                  </td>
                  {hasDescription ? (
                    <td
                      data-slot="color-palette-usage"
                      className="px-3 py-2 text-meta-sm text-muted-foreground"
                    >
                      {item.description ?? "—"}
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export { ColorPalette, ColorSwatch }
