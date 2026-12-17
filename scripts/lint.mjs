import { spawnSync } from "node:child_process"
import path from "node:path"

const cwd = path.resolve("apps/docs")
const result = spawnSync(path.join(cwd, "node_modules/.bin/eslint"), ["."], {
  cwd,
  stdio: "inherit",
})

process.exit(result.status ?? 1)
