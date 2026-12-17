# Kidzly 공통 DB 스키마

Web, Admin, Sync가 사용하는 테이블, 뷰, 인덱스와 함수의 변경은 `migrations/versions/`에 새 Alembic 리비전으로 작성합니다. 기존 리비전과 `migrations/baseline/0001_schema.sql`은 수정하지 않습니다. 베이스라인은 0001 시점의 스냅샷입니다. [이전 Flyway SQL](../apps/sync/docs/legacy/migration)은 이력 확인용입니다.

## 개발

저장소 루트에서 실행합니다. Python 의존성은 `apps/sync/uv.lock`의 migrations 그룹을 공유합니다. Alembic은 설정 파일 위치를 기준으로 리비전을 찾습니다.

```bash
uv run --project apps/sync --frozen --extra migrations alembic -c database/alembic.ini heads
uv run --project apps/sync --frozen --extra migrations alembic -c database/alembic.ini revision -m "변경 설명"
```

새 리비전의 `upgrade()`와 `downgrade()`에 SQL을 작성하고 기존 앱과의 호환성을 확인합니다. Docker가 있다면 임시 PostgreSQL에서 전체 리비전과 Sync 저장소를 검증합니다.

```bash
cd apps/sync
REQUIRE_TEST_DB=1 uv run --frozen --extra migrations pytest -m integration
```

## 운영

운영 반영은 [DB 변경 및 배포 가이드](../docs/database-release.md)에 따라 **DB Migrate**에서 수동 실행합니다. DB 연결에는 기존 `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`를 사용합니다. 디렉터리 이동만으로는 DB 변경이나 재적용이 필요하지 않습니다.

운영 반영 후 루트에서 `pnpm db:types`와 `pnpm db:check`를 실행합니다. 생성 파일은 [database.types.ts](../packages/supabase/src/database.types.ts), 앱용 타입 별칭은 [types.ts](../packages/supabase/src/types.ts)에서 관리합니다.
