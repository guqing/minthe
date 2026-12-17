import * as React from "react"
import { cn } from "@/lib/cn"

function ArrowUpRightIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
    >
      <path
        clipRule="evenodd"
        d="M5.33333 4.16671C5.33333 3.70647 5.70642 3.33337 6.16666 3.33337H11.8333C12.2936 3.33337 12.6667 3.70647 12.6667 4.16671V9.83337C12.6667 10.2936 12.2936 10.6667 11.8333 10.6667C11.3731 10.6667 11 10.2936 11 9.83337V6.17855L4.75592 12.4226C4.43048 12.7481 3.90284 12.7481 3.57741 12.4226C3.25197 12.0972 3.25197 11.5696 3.57741 11.2441L9.82148 5.00004H6.16666C5.70642 5.00004 5.33333 4.62694 5.33333 4.16671Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  )
}

export interface LinkProps
  extends Omit<React.ComponentProps<"a">, "children"> {
  children?: React.ReactNode
  iconLeft?: boolean | React.ReactNode
  iconRight?: boolean | React.ReactNode
  truncate?: boolean
  disabled?: boolean
  render?: React.ReactElement
}

const iconWrapperClasses =
  "inline text-(--link-icon,var(--icon-main-weaker)) group-not-data-disabled/link:group-hover/link:text-hover-inverse-link-icon [&_svg]:my-[calc((1lh-1.0667em)/2)] [&_svg]:inline [&_svg]:size-[1.0667em] [&_svg]:shrink-0 [&_svg]:align-top"

const labelClasses =
  "border-b border-(--link-stroke,var(--stroke-main-strong)) box-decoration-clone pb-[0.1667em] group-not-data-disabled/link:group-hover/link:border-hover-inverse-link [&_svg]:inline"

function splitTrailingCharacter(children: React.ReactNode): {
  rest: React.ReactNode
  last: string | null
} {
  if (typeof children !== "string" || children.length === 0) {
    return { rest: children, last: null }
  }
  const chars = Array.from(children)
  return {
    rest: chars.slice(0, -1).join(""),
    last: chars[chars.length - 1] ?? null,
  }
}

function isHandlerKey(key: string) {
  return /^on[A-Z]/.test(key)
}

function Link({
  className,
  children,
  iconLeft,
  iconRight,
  truncate = false,
  disabled = false,
  render,
  href,
  onClick,
  ...props
}: LinkProps) {
  const startIcon =
    iconLeft === true ? (
      <ArrowUpRightIcon />
    ) : iconLeft === false || iconLeft === null || iconLeft === undefined ? null : (
      iconLeft
    )
  const endIcon =
    iconRight === true ? (
      <ArrowUpRightIcon />
    ) : iconRight === false || iconRight === null || iconRight === undefined ? null : (
      iconRight
    )

  const { rest: labelContent, last: trailingLabelCharacter } = endIcon
    ? splitTrailingCharacter(children)
    : { rest: children, last: null }

  const label = (content: React.ReactNode) => (
    <span
      data-component-item="link-label"
      data-slot="link-label"
      className={labelClasses}
    >
      {content}
    </span>
  )

  const content = (
    <span
      data-component-item="link-box"
      data-slot="link-box"
      className={cn(
        "rounded-2 pt-[0.1667em] pb-[0.2333em] group-focus-visible/link:shadow-focus-ring",
        truncate
          ? "flex min-w-0 mt-[-0.1667em] mb-[-0.2333em]"
          : "box-decoration-clone"
      )}
    >
      {startIcon ? (
        <span aria-hidden="true" className="whitespace-nowrap">
          <span
            data-component-item="link-start-icon"
            data-slot="link-start-icon"
            className={cn(iconWrapperClasses, "me-[0.2em]")}
          >
            {startIcon}
          </span>
        </span>
      ) : null}
      {truncate ? (
        <span
          className="mb-[-0.2333em] min-w-0 self-baseline truncate pb-[0.2333em]"
          dir="auto"
        >
          {label(labelContent)}
        </span>
      ) : (
        label(labelContent)
      )}
      {endIcon ? (
        <span className="whitespace-nowrap">
          {trailingLabelCharacter !== null
            ? label(trailingLabelCharacter)
            : null}
          <span aria-hidden="true" className={"before:content-['‌']"}>
            <span
              data-component-item="link-end-icon"
              data-slot="link-end-icon"
              className={cn(iconWrapperClasses, "ms-[0.2em] self-end")}
            >
              {endIcon}
            </span>
          </span>
        </span>
      ) : null}
    </span>
  )

  const anchorClassName = cn(
    "group/link touch-manipulation text-15-regular text-(--link-text,var(--text-main-strong)) no-underline focus-visible:outline-hidden in-[.folium]:tracking-[inherit] in-[.folium]:[font:inherit] data-disabled:cursor-not-allowed data-disabled:opacity-50 not-data-disabled:hover:text-hover-inverse-link",
    truncate
      ? "inline-flex max-w-full min-w-0 align-baseline"
      : "inline wrap-anywhere",
    className
  )

  const linkData = {
    "data-component-item": "link",
    "data-slot": "link",
    "data-folium-inline": "",
  }

  if (disabled) {
    return (
      <a
        role="link"
        aria-disabled="true"
        tabIndex={-1}
        data-disabled=""
        className={anchorClassName}
        {...linkData}
        {...props}
      >
        {content}
      </a>
    )
  }

  if (render && React.isValidElement<Record<string, unknown>>(render)) {
    const renderProps = render.props as Record<string, unknown>
    const merged: Record<string, unknown> = {
      ...props,
      href,
      ...renderProps,
      ...linkData,
    }
    for (const key of Object.keys(props) as (keyof typeof props)[]) {
      const keyName = String(key)
      if (isHandlerKey(keyName)) {
        const ours = props[key] as ((...args: unknown[]) => void) | undefined
        const theirs = renderProps[keyName] as
          | ((...args: unknown[]) => void)
          | undefined
        merged[keyName] = (...args: unknown[]) => {
          ours?.(...args)
          theirs?.(...args)
        }
      }
    }
    if (onClick) {
      const theirs = renderProps.onClick as
        | ((...args: unknown[]) => void)
        | undefined
      merged.onClick = (...args: unknown[]) => {
        ;(onClick as (...a: unknown[]) => void)(...args)
        theirs?.(...args)
      }
    }
    for (const key of Object.keys(renderProps)) {
      if (isHandlerKey(key) && key !== "onClick") {
        const theirs = renderProps[key] as
          | ((...args: unknown[]) => void)
          | undefined
        const ours = (props as Record<string, unknown>)[key] as
          | ((...args: unknown[]) => void)
          | undefined
        merged[key] = (...args: unknown[]) => {
          ours?.(...args)
          theirs?.(...args)
        }
      }
    }
    merged.className = cn(anchorClassName, renderProps.className as string | undefined)
    merged.children = content
    return React.cloneElement(render, merged)
  }

  return (
    <a
      onClick={onClick}
      href={href}
      className={anchorClassName}
      {...linkData}
      {...props}
    >
      {content}
    </a>
  )
}

const LinkNamespace = Object.assign(Link, {
  Root: Link,
})

export { LinkNamespace as Link }
