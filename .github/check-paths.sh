#!/usr/bin/env bash
# git diff --no-renames --name-only -z 로 이동 전후 경로를 모두 검사한다.
set -eu
web=false admin=false sync=false
while IFS= read -r -d '' path; do
  case "$path" in
    database/migrations/*|database/alembic.ini|.github/workflows/db-*.yml|.github/check-paths.sh|.github/actions/db-access/*|.github/workflows/promote-deploy.yml)
      web=true admin=true sync=true ;;
    docs/*|.agents/*|.codex/*|*.md) ;;
    apps/sync/*|.github/workflows/sync-*.yml) sync=true ;;
    apps/web/*) web=true ;;
    apps/admin/*) admin=true ;;
    *) web=true admin=true ;;
  esac
done
printf 'web=%s\nadmin=%s\nsync=%s\n' "$web" "$admin" "$sync"
