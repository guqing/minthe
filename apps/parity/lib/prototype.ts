/**
 * Prototype content copied from sujian (`apps/web/src/prototype/content.ts`)
 * as fixture data for the Minthe parity dashboard. The rendering in
 * apps/parity is an independent reimplementation on @minthe-ui/ui and the
 * Minthe tokens; only the document data comes from the sujian prototype.
 */
export type Inline =
  | { type: "text"; text: string }
  | { type: "strong"; text: string }
  | { type: "code"; text: string }
  | { type: "link"; text: string; href: string }

export type Block =
  | { type: "p"; text: string; inlines?: Inline[] }
  | { type: "quote"; text: string; blocks?: Block[] }
  | { type: "h1"; id: string; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; id: string; text: string }
  | { type: "list"; items: { title?: string; text: string; code?: string; codeAt?: number }[] }
  | {
      type: "callout"
      text: string
      code?: string
      codeAt?: number
      links?: { label: string; href: string }[]
      example?: { before: string; link: string; href: string; after?: string }
    }
  | { type: "cards"; items: { title: string; text: string; href: string; code?: string; codeAt?: number }[] }
  | { type: "steps"; items: { title: string; text: string; code?: string }[] }
  | { type: "code"; language: string; filename?: string; code: string }

export type DocPage = {
  slug: string
  title: string
  description: string
  group: string
  edited?: boolean
  personal?: boolean
  file?: boolean
  icon?: string
  blocks: Block[]
}

export const navigation: { id: string; label: string; pages: string[] }[] = [
  { id: "start", label: "开始", pages: ["introduction", "quickstart"] },
  { id: "writing", label: "写作", pages: ["components", "navigation"] },
  { id: "ship", label: "上线", pages: ["publish", "assistant"] },
]

export const seedPages: DocPage[] = [
  {
    slug: "introduction",
    title: "介绍",
    description: "用素笺把产品文档写成一个可以发布的站点。",
    group: "start",
    edited: true,
    blocks: [
      {
        type: "p",
        text: "这一页先写给读者看的说明。标题、简介和下面的块会原样留在发布后的站点里，名称和导航则改在站点配置。",
      },
      {
        type: "callout",
        text: "先改这一页。标题、简介和下面的组件都会原样出现在发布后的站点里。导航和站点名称在站点配置里改。",
        code: "代码",
        codeAt: 6,
        links: [{ label: "快速开始", href: "/quickstart" }],
      },
      { type: "h2", id: "about", text: "素笺做什么" },
      {
        type: "p",
        text: "素笺是一个文档平台。页面用 MDX 写，导航、名称和外观集中在一份配置里。写的时候看到的样子，就是读者打开站点时看到的样子。",
      },
      {
        type: "list",
        items: [
          {
            title: "在页面里直接排版。",
            text: "提示、卡片、步骤和代码块都是正文的一部分，不用另做一套模板。",
          },
          {
            title: "用一份配置管住全站。",
            text: "站点名称、分组和页面顺序写在一起，侧栏会跟着变。",
            code: "代码",
            codeAt: 5,
          },
          {
            title: "发布前可以预览。",
            text: "预览用的是同一套页面。确认之后再发布，读者才会看到新版本。",
          },
          {
            title: "改完可以再看一遍。",
            text: "同一套页面先在预览里确认，再交给读者。",
          },
        ],
      },
      {
        type: "cards",
        items: [
          {
            title: "快速开始",
            text: "准备第一篇页面，并写好站点配置。",
            href: "/quickstart",
          },
          {
            title: "组件",
            text: "用卡片、提示和步骤把页面分成读者能扫读的块。",
            href: "/components",
          },
          {
            title: "发布",
            text: "预览站点，然后把这一版交给读者。",
            code: "代码",
            codeAt: 13,
            href: "/publish",
          },
        ],
      },
      {
        type: "p",
        text: "写完这一页，就可以从旁边的卡片继续。",
      },
    ],
  },
  {
    slug: "quickstart",
    title: "快速开始",
    description: "三步写出第一篇文档，并让侧栏按你的结构排好。",
    group: "start",
    edited: true,
    blocks: [
      { type: "p", text: "先写读者打开时第一眼要懂的事，再决定它出现在侧栏的哪里。" },
      { type: "p", text: "写的时候就能预览。确认之后再发布，读者才会看到这一版。" },
      { type: "h2", id: "before", text: "开始之前" },
      { type: "p", text: "动手前先确认这两件事已经齐了。" },
      {
        type: "list",
        items: [{ text: "有一页能打开的文档" }, { text: "侧栏里能看到分组" }],
      },
      { type: "h2", id: "steps", text: "写出第一篇" },
      {
        type: "steps",
        items: [
          {
            title: "新建页面",
            text: "在侧栏底部新建一页，写下读者打开时第一眼要懂的事。",
            code: "npm install your-package",
          },
          {
            title: "放进分组",
            text: "页面属于一个分组。分组的名字会出现在站点侧栏上。",
            code: "your-cli init",
          },
          {
            title: "预览再发布",
            text: "先看整站，再发布。发布记录里可以回到上一版。",
            code: "your-cli start",
          },
        ],
      },
      {
        type: "callout",
        text: "读者卡住时，给一个能继续的入口。",
        example: { before: "例如：需要帮助就去", link: "支持", href: "/studio", after: "。" },
      },
      { type: "h2", id: "config", text: "站点配置" },
      {
        type: "p",
        text: "导航不散落在每一页里。下面这一段决定站点叫什么、侧栏怎么分组。",
      },
      {
        type: "code",
        language: "json",
        filename: "docs.json",
        code: `{
  "name": "素笺",
  "navigation": [
    { "group": "开始", "pages": ["introduction", "quickstart"] },
    { "group": "写作", "pages": ["components", "navigation"] },
    { "group": "上线", "pages": ["publish", "assistant"] }
  ]
}`,
      },
    ],
  },
  {
    slug: "components",
    title: "组件",
    description: "正文里可以直接用的几种结构。",
    group: "writing",
    blocks: [
      {
        type: "p",
        text: "组件是为了让读者少读一整面字。每一种都有固定的样子，写的人和看的人用的是同一套。",
      },
      { type: "h2", id: "set", text: "这一套里有什么" },
      {
        type: "cards",
        items: [
          {
            title: "提示",
            text: "把读者现在就要知道的一句话从正文里抬出来。",
            href: "/introduction",
          },
          {
            title: "步骤",
            text: "按顺序做的事，用编号和一条竖线串起来。",
            href: "/quickstart",
          },
          {
            title: "卡片",
            text: "把下一站收成可以点的入口，而不是一串链接。",
            href: "/navigation",
          },
        ],
      },
      { type: "h2", id: "code", text: "代码" },
      {
        type: "p",
        text: "配置和命令放在代码块里。右上角可以复制。语言名写在块的顶上，读者不用猜这是哪一种文件。",
      },
    ],
  },
  {
    slug: "navigation",
    title: "导航",
    description: "分组、顺序和页面路径怎么对应。",
    group: "writing",
    blocks: [
      {
        type: "p",
        text: "读者只在侧栏里找路。分组是侧栏上的小标题，页面是下面的条目。顺序就是配置里的顺序。",
      },
      { type: "h2", id: "shape", text: "一条导航长什么样" },
      {
        type: "list",
        items: [
          {
            title: "分组。",
            text: "一组相关的页面，例如「开始」或「上线」。",
          },
          {
            title: "页面路径。",
            text: "路径和文件名一致。介绍页放在站点根上，其余页面用自己的路径。",
          },
          {
            title: "草稿。",
            text: "还没准备给读者看的页面留在个人草稿里，不会出现在发布后的侧栏。",
          },
        ],
      },
      {
        type: "callout",
        text: "改完分组之后先预览。侧栏的顺序错了，读者会在第一屏就走丢。",
      },
    ],
  },
  {
    slug: "publish",
    title: "发布",
    description: "预览确认这一版，再把它交给读者。",
    group: "ship",
    blocks: [
      { type: "h2", id: "flow", text: "一次发布" },
      {
        type: "steps",
        items: [
          {
            title: "预览",
            text: "预览打开的是读者会看到的站点，包括侧栏、目录和这一页的组件。",
          },
          {
            title: "发布",
            text: "发布会记下这一版。进行中的构建可以在发布记录里看到。",
          },
          {
            title: "需要时退回",
            text: "上一版还在。出了问题，不必把页面再改回去才能恢复。",
          },
        ],
      },
      {
        type: "p",
        text: "域名、是否允许被搜索、预览要不要登录，都在设置里，不写进正文。",
      },
    ],
  },
  {
    slug: "assistant",
    title: "助手",
    description: "让读者在文档旁边提问，答案只来自这些页面。",
    group: "ship",
    blocks: [
      {
        type: "p",
        text: "助手站在页面边上。它回答的范围是已经写好的文档，不另编一套说法。写作的时候也可以把助手叫出来，让它按当前这一页的结构提建议。",
      },
      { type: "h2", id: "where", text: "它出现在哪" },
      {
        type: "list",
        items: [
          {
            title: "写作时。",
            text: "用 ⌘J 打开。它看的是你正在改的这一页。",
          },
          {
            title: "阅读时。",
            text: "站点右下角有一个入口。读者不用离开当前页。",
          },
        ],
      },
      {
        type: "callout",
        text: "助手的开场白和是否展示，在助手设置里改。改完可以用旁边的预览试一句。",
      },
    ],
  },
  {
    slug: "notes",
    title: "草稿",
    description: "还没决定要不要放进导航的页面。",
    group: "personal",
    personal: true,
    blocks: [
      {
        type: "p",
        text: "草稿只在写作台里。放进导航之后，它才会出现在发布后的侧栏。",
      },
    ],
  },
  {
    slug: "readme",
    title: "",
    description: "",
    group: "files",
    file: true,
    blocks: [
      { type: "h1", id: "title", text: "文件" },
      { type: "h3", id: "next", text: "小节" },
      {
        type: "p",
        text: "这一段包含链接、加粗和代码。",
        inlines: [
          { type: "text", text: "这一段包含" },
          { type: "link", text: "链接", href: "/quickstart" },
          { type: "text", text: "、" },
          { type: "strong", text: "加粗" },
          { type: "text", text: "和" },
          { type: "code", text: "代码" },
          { type: "text", text: "。" },
        ],
      },
      {
        type: "list",
        items: [{ text: "第一项" }, { text: "第二项" }, { text: "第三项" }],
      },
    ],
  },
  {
    slug: "agents",
    title: "",
    description: "",
    group: "files",
    file: true,
    blocks: [
      {
        type: "quote",
        text: "这是一段引用。",
        blocks: [
          { type: "p", text: "这是一段引用。" },
          { type: "list", items: [{ text: "第一项" }, { text: "第二项" }] },
          { type: "p", text: "引用到这里结束。" },
        ],
      },
      { type: "h1", id: "next", text: "下一节" },
    ],
  },
]

export function publicHref(slug: string) {
  return slug === "introduction" ? "/" : `/${slug}`
}

export function studioHref(slug: string) {
  return slug === "introduction" ? "/studio" : `/studio/edit/${slug}`
}

export function pageBySlug(pages: DocPage[], slug: string) {
  return pages.find((page) => page.slug === slug)
}

export function publicPages(pages: DocPage[]) {
  return pages.filter((page) => !page.personal && !page.file)
}

export function headings(page: DocPage) {
  return page.blocks.flatMap((block) =>
    block.type === "h1" || block.type === "h2" || block.type === "h3" ? [{ id: block.id, text: block.text }] : [],
  )
}

export function neighbors(pages: DocPage[], slug: string) {
  const list = publicPages(pages)
  const index = list.findIndex((page) => page.slug === slug)
  return {
    prev: index > 0 ? list[index - 1] : undefined,
    next: index >= 0 ? list[index + 1] : undefined,
  }
}

export const pageIcons = {
  BookOpen: "介绍",
  Rocket: "发布",
  Blocks: "组件",
  ListTree: "导航",
  Lightbulb: "提示",
} as const

export type PageIconName = keyof typeof pageIcons
