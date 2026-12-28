import { spawnSync } from "node:child_process"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const apps = ["docs", "parity"]
let failed = false

for (const app of apps) {
  const cwd = path.join(root, "apps", app)
  const result = spawnSync(path.join(cwd, "node_modules/.bin/oxlint"), ["."], {
    cwd,
    stdio: "inherit",
  })
  if (result.status !== 0) failed = true
}

process.exit(failed ? 1 : 0)
