import * as React from "react"
import {
  MermaidActions,
  MermaidCanvas,
  MermaidDialogCanvas,
  MermaidDialogClose,
  MermaidDialogHeader,
  MermaidDialogReset,
  MermaidDialogResetIcon,
  MermaidDialogRoot,
  MermaidDialogTitle,
  MermaidDialogToolbar,
  MermaidDialogViewport,
  MermaidDialogZoom,
  MermaidDialogZoomLevel,
  MermaidError,
  MermaidErrorMessage,
  MermaidExpand,
  MermaidHeader,
  MermaidLabel,
  MermaidRoot,
  MermaidTitle,
  MermaidZoomIn,
  MermaidZoomOut,
  type MermaidRootProps,
} from "./mermaid-client"

export { renderMermaid, type MermaidRenderResult } from "./mermaid-render"
export type { TextMeasurer } from "./mermaid-font"

export {
  MermaidActions,
  MermaidCanvas,
  MermaidDialogCanvas,
  MermaidDialogClose,
  MermaidDialogHeader,
  MermaidDialogReset,
  MermaidDialogResetIcon,
  MermaidDialogRoot,
  MermaidDialogTitle,
  MermaidDialogToolbar,
  MermaidDialogViewport,
  MermaidDialogZoom,
  MermaidDialogZoomLevel,
  MermaidError,
  MermaidErrorMessage,
  MermaidExpand,
  MermaidHeader,
  MermaidLabel,
  MermaidRoot,
  MermaidTitle,
  MermaidZoomIn,
  MermaidZoomOut,
  type MermaidRootProps,
}

/**
 * Wraps a client component so the namespace objects below can be rendered from
 * server components as well as client components. A namespace exported straight
 * from a `"use client"` module is a client reference in RSC, and its properties
 * (`Mermaid.Root`) are not readable on the server.
 */
function clientPart<Props>(
  Component: (props: Props) => React.ReactNode,
  displayName: string
): (props: Props) => React.ReactNode {
  function Wrapped(props: Props) {
    const Inner = Component as unknown as React.FunctionComponent<Record<string, unknown>>
    return React.createElement(Inner, props as React.Attributes & Record<string, unknown>)
  }
  Wrapped.displayName = displayName
  return Wrapped
}

const MermaidRootPart = clientPart(MermaidRoot, "Mermaid.Root")
const MermaidActionsPart = clientPart(MermaidActions, "Mermaid.Actions")
const MermaidCanvasPart = clientPart(MermaidCanvas, "Mermaid.Canvas")
const MermaidErrorPart = clientPart(MermaidError, "Mermaid.Error")
const MermaidErrorMessagePart = clientPart(MermaidErrorMessage, "Mermaid.ErrorMessage")
const MermaidExpandPart = clientPart(MermaidExpand, "Mermaid.Expand")
const MermaidHeaderPart = clientPart(MermaidHeader, "Mermaid.Header")
const MermaidLabelPart = clientPart(MermaidLabel, "Mermaid.Label")
const MermaidTitlePart = clientPart(MermaidTitle, "Mermaid.Title")
const MermaidZoomInPart = clientPart(MermaidZoomIn, "Mermaid.ZoomIn")
const MermaidZoomOutPart = clientPart(MermaidZoomOut, "Mermaid.ZoomOut")

const Mermaid = Object.assign(MermaidRootPart, {
  Root: MermaidRootPart,
  Actions: MermaidActionsPart,
  Canvas: MermaidCanvasPart,
  Error: MermaidErrorPart,
  ErrorMessage: MermaidErrorMessagePart,
  Expand: MermaidExpandPart,
  Header: MermaidHeaderPart,
  Label: MermaidLabelPart,
  Title: MermaidTitlePart,
  ZoomIn: MermaidZoomInPart,
  ZoomOut: MermaidZoomOutPart,
})

const MermaidDialogRootPart = clientPart(MermaidDialogRoot, "MermaidDialog.Root")
const MermaidDialogCanvasPart = clientPart(MermaidDialogCanvas, "MermaidDialog.Canvas")
const MermaidDialogClosePart = clientPart(MermaidDialogClose, "MermaidDialog.Close")
const MermaidDialogHeaderPart = clientPart(MermaidDialogHeader, "MermaidDialog.Header")
const MermaidDialogResetPart = clientPart(MermaidDialogReset, "MermaidDialog.Reset")
const MermaidDialogResetIconPart = clientPart(MermaidDialogResetIcon, "MermaidDialog.ResetIcon")
const MermaidDialogTitlePart = clientPart(MermaidDialogTitle, "MermaidDialog.Title")
const MermaidDialogToolbarPart = clientPart(MermaidDialogToolbar, "MermaidDialog.Toolbar")
const MermaidDialogZoomPart = clientPart(MermaidDialogZoom, "MermaidDialog.Zoom")
const MermaidDialogZoomLevelPart = clientPart(MermaidDialogZoomLevel, "MermaidDialog.ZoomLevel")

const MermaidDialog = Object.assign(MermaidDialogRootPart, {
  Root: MermaidDialogRootPart,
  Canvas: MermaidDialogCanvasPart,
  Close: MermaidDialogClosePart,
  Header: MermaidDialogHeaderPart,
  Reset: MermaidDialogResetPart,
  ResetIcon: MermaidDialogResetIconPart,
  Title: MermaidDialogTitlePart,
  Toolbar: MermaidDialogToolbarPart,
  Zoom: MermaidDialogZoomPart,
  ZoomLevel: MermaidDialogZoomLevelPart,
})

export { Mermaid, MermaidDialog }
