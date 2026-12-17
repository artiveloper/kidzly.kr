import { execFileSync } from "node:child_process"
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { format, resolveConfig } from "prettier"

const output = "packages/supabase/src/database.types.ts"
const read = (path) => readFileSync(path, "utf8")
const url =
  process.env.NEXT_PUBLIC_SUPABASE_URL ??
  ["apps/web/.env.local", "apps/web/.env"]
    .filter(existsSync)
    .map(
      (file) =>
        read(file).match(/^NEXT_PUBLIC_SUPABASE_URL=["']?([^"'\s]+)/m)?.[1]
    )
    .find(Boolean)
const ref =
  process.env.SUPABASE_PROJECT_ID ??
  url?.match(/^https:\/\/([a-z0-9]+)\.supabase\.co\/?$/)?.[1]

if (!ref || !/^[a-z0-9]+$/.test(ref)) {
  console.error("SUPABASE_PROJECT_ID에 프로젝트 ref를 지정하세요.")
  process.exit(1)
}

function generate() {
  try {
    return execFileSync(
      "pnpm",
      [
        "--silent",
        "run",
        "supabase:cli",
        "gen",
        "types",
        "typescript",
        "--output-format=text",
        `--remote=${ref}`,
        "--schema",
        "public",
      ],
      {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "inherit"],
        maxBuffer: 16 * 1024 * 1024,
      }
    )
  } catch (error) {
    if (error.stdout) console.error(error.stdout)
    console.error(
      "Supabase CLI 다운로드와 인증 상태를 확인하세요. 로그인은 pnpm supabase:cli login 으로 진행하세요."
    )
    process.exit(1)
  }
}

const raw = generate()
if (!/export type Database\s*=/.test(raw) || !/\bdaycares:/.test(raw)) {
  throw new Error("Kidzly 스키마를 확인할 수 없어 기존 파일을 유지합니다.")
}
const types = await format(raw, {
  ...(await resolveConfig(output)),
  filepath: output,
})
if (process.argv.includes("--check")) {
  if (types !== read(output)) {
    console.error(
      "원격 타입과 다릅니다. pnpm db:types 실행 후 변경 내용을 확인하세요."
    )
    process.exitCode = 1
  } else {
    console.log("✓ Supabase 타입 정합성 검증 완료")
    console.log("✓ 로컬 타입과 원격 DB에서 생성한 타입이 일치합니다.")
  }
} else {
  writeFileSync(output, types)
}
