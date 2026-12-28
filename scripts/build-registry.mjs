import fs from "node:fs"
import path from "node:path"

const root = process.cwd()

function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(root, file), "utf8"))
}

function normalizeItem(item, baseDir) {
  const files = (item.files ?? []).map((file) => ({
    ...file,
    path: path.posix.join(baseDir, file.path),
  }))
  return { ...item, files }
}

const items = []

const theme = readJson("packages/theme/registry.json")
for (const item of theme.items ?? []) {
  items.push(normalizeItem(item, "packages/theme"))
}

const ui = readJson("packages/ui/registry.json")
for (const item of ui.items ?? []) {
  items.push(normalizeItem(item, "packages/ui"))
}

const groupFiles = fs
  .readdirSync(path.join(root, "packages/ui"))
  .filter(
    (file) =>
      file.startsWith("registry-") && file.endsWith(".json")
  )
  .sort()

for (const file of groupFiles) {
  const group = readJson(`packages/ui/${file}`)
  for (const item of group.items ?? []) {
    items.push(normalizeItem(item, "packages/ui"))
  }
}

const blocks = readJson("packages/blocks/registry.json")
for (const item of blocks.items ?? []) {
  items.push(normalizeItem(item, "packages/blocks"))
}

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "minthe-ui",
  homepage: "https://www.npmjs.com/package/@minthe-ui/ui",
  items,
}

fs.writeFileSync(
  path.join(root, "registry.json"),
  JSON.stringify(registry, null, 2) + "\n"
)

console.log(`Merged ${items.length} registry items`)
