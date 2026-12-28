import fs from "node:fs"
import path from "node:path"

const registry = JSON.parse(fs.readFileSync("registry.json", "utf8"))
const names = new Set(registry.items.map((item) => item.name))
const errors = []

if (names.size !== registry.items.length) {
  errors.push("Registry contains duplicate item names.")
}

for (const item of registry.items) {
  for (const dep of item.registryDependencies ?? []) {
    const name = dep.startsWith("@minthe-ui/") ? dep.slice("@minthe-ui/".length) : dep
    if (!names.has(name)) {
      errors.push(`${item.name}: missing registry dependency ${dep}`)
    }
  }
  for (const file of item.files ?? []) {
    if (!file.path) {
      errors.push(`${item.name}: file entry missing path`)
      continue
    }
    if (!fs.existsSync(file.path)) {
      errors.push(`${item.name}: file not found ${file.path}`)
    }
    if (file.type !== "registry:theme" && !file.target) {
      errors.push(`${item.name}: file ${file.path} missing target`)
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"))
  process.exit(1)
}

console.log(`Registry OK: ${registry.items.length} items`)
