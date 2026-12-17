import registryManifest from "../../../registry.json"

type RegistryItem = {
  name: string
  type: string
  title?: string
}

const items = (registryManifest as { items?: RegistryItem[] }).items ?? []

const groupMeta: { type: string; label: string; description: string }[] = [
  {
    type: "registry:theme",
    label: "Theme",
    description: "Mentha token、字体和亮暗主题的 CSS 变量。",
  },
  {
    type: "registry:lib",
    label: "Libraries",
    description: "cn / utils 等运行时辅助函数。",
  },
  {
    type: "registry:ui",
    label: "UI components",
    description: "可单独安装的组件源码和依赖声明。",
  },
]

export const registryGroups = groupMeta.map((group) => {
  const groupItems = items.filter((item) => item.type === group.type)
  return {
    ...group,
    count: groupItems.length,
    names: groupItems.map((item) => item.name),
  }
})

const knownTypes = new Set(groupMeta.map((group) => group.type))
const otherItems = items.filter((item) => !knownTypes.has(item.type))

export const registryItemCount = items.length

export const registryOtherCount = otherItems.length
