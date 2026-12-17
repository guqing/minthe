import type { ReactNode } from "react"

export type PropRow = {
  name: string
  type: string
  default?: string
  required?: boolean
  description: string
}

export type PartProps = {
  part: string
  props: PropRow[]
}

export type Example = {
  id: string
  title: string
  description?: string
  render?: ReactNode
  code?: string
}

export type Pattern = {
  title: string
  description?: string
  render?: ReactNode
  code?: string
}

export type KeyboardRow = {
  keys: string
  action: string
}

export type StylingHook = {
  name: string
  description: string
}

export type ClassNameRow = {
  part: string
  accepts: string
  guidance?: string
}

export type ComponentDoc = {
  slug: string
  title: string
  description: string
  group: string
  install?: string
  playground?: ReactNode
  examples: Example[]
  anatomy?: string
  props?: PartProps[]
  keys?: KeyboardRow[]
  stylingHooks?: StylingHook[]
  classNameContract?: ClassNameRow[]
  accessibility?: string[]
  gotchas?: string[]
  patterns?: Pattern[]
}

export function defineComponentDoc(doc: ComponentDoc): ComponentDoc {
  return doc
}
