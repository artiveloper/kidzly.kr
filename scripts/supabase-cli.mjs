import { spawnSync } from "node:child_process"

const [version, ...args] = process.argv.slice(2)
const installed = spawnSync("supabase", ["--version"], { encoding: "utf8" })
const local = installed.status === 0 && installed.stdout.trim() === version
const result = local
  ? spawnSync("supabase", args, { stdio: "inherit" })
  : spawnSync("pnpm", ["dlx", `supabase@${version}`, ...args], {
      stdio: "inherit",
    })

if (result.error) console.error(result.error.message)
process.exitCode = result.status ?? 1
