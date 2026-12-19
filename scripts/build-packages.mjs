import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const tsc = path.join(root, "node_modules/.pnpm/node_modules/.bin/tsc")

function runTsc(cwd, project) {
  execFileSync(tsc, ["-p", project], { cwd, stdio: "inherit" })
}

function rewriteImports(distDir) {
  const distRoot = path.posix.resolve(distDir)
  const files = []
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) walk(full)
      else if (/\.(?:js|d\.ts)$/.test(entry.name)) files.push(full)
    }
  }
  walk(distDir)
  const pattern = /(\b(?:from|import)\s*(?:\(\s*)?)(["'])([^"']+)\2/g
  for (const file of files) {
    const isDts = file.endsWith(".d.ts")
    const fileDir = path.posix.resolve(path.dirname(file))
    const source = fs.readFileSync(file, "utf8")
    const rewritten = source.replace(pattern, (whole, lead, quote, specifier) => {
      if (specifier.startsWith("@/")) {
        const target = path.posix.join(distRoot, specifier.slice(2))
        const ext = isDts ? ".d.ts" : ".js"
        if (!fs.existsSync(`${target}${ext}`)) {
          throw new Error(`Unresolved alias ${specifier} in ${path.relative(root, file)}`)
        }
        let relative = path.posix.relative(fileDir, target)
        if (!relative.startsWith(".")) relative = `./${relative}`
        return `${lead}${quote}${relative}.js${quote}`
      }
      if (/^\.{1,2}\//.test(specifier) && path.posix.extname(specifier) === "") {
        return `${lead}${quote}${specifier}.js${quote}`
      }
      return whole
    })
    if (rewritten !== source) fs.writeFileSync(file, rewritten)
  }
}

function build(name, dir) {
  const pkgDir = path.join(root, "packages", name)
  const distDir = path.join(pkgDir, "dist")
  fs.rmSync(distDir, { recursive: true, force: true })
  runTsc(pkgDir, "tsconfig.build.json")
  rewriteImports(distDir)
}

const requested = process.argv.slice(2)
const targets = requested.length > 0 ? requested : ["theme", "ui"]
for (const name of targets) {
  if (name === "theme" || name === "ui") build(name)
  else throw new Error(`Unknown package: ${name}`)
}
console.log(`Built packages: ${targets.join(", ")}`)
