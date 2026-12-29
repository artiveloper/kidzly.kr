# DB 변경 및 배포 가이드

스키마는 `database/migrations/versions`의 Alembic 리비전으로 변경한다. 운영 DB 변경은 **DB Migrate**에서만 수동으로 실행한다. 예약 배치와 웹 배포는 리비전을 조회하며 직접 마이그레이션을 실행하지 않는다.

## 변경 경로별 검사

PR의 **Project checks**는 변경 경로의 합집합을 검사한다. 수동 실행하면 전체를 검사한다.

| 변경 경로 | 검사 |
| --- | --- |
| `apps/web` | Supabase 타입, Velite 콘텐츠 생성, Web 타입 |
| `apps/admin` | Supabase 타입, Admin 타입 |
| 공통 패키지, 루트 설정, 타입 생성 스크립트 | Supabase, Web, Admin 타입 |
| Sync 코드, 테스트, 의존성, 배치 워크플로 | Ruff, Python 단위 및 PostgreSQL 통합 테스트 |
| Alembic 리비전과 설정, DB 및 배포 워크플로, 검사 경로 규칙 | 양쪽 전체 |
| 문서와 Codex 설정만 변경 | 경로 판별만 실행 |

PR은 운영 시크릿을 쓰지 않는다. 타입 검사는 커밋된 파일을 기준으로 하므로 실제 DB와의 차이는 `pnpm db:check`로 따로 검증한다. 로컬에서는 Docker 없이 타입 검사와 단위 테스트를 실행할 수 있다.

```bash
pnpm --filter web exec velite build
pnpm db:typecheck
cd apps/sync
uv run --frozen pytest -m 'not integration'
# Docker가 있는 환경
uv run --frozen --extra migrations pytest -m integration
```

## 운영 반영 순서

1. **호환되는 스키마를 먼저 추가한다.** 새 컬럼은 nullable 또는 기존 쓰기와 호환되는 기본값을 사용한다. 적용된 리비전은 수정하지 않는다. 별도 개발 DB가 없다면 리비전 PR을 먼저 병합한다. 운영 반영 전까지 네 가지 배치가 모두 중단될 수 있으므로 실행 일정을 확인하고 병합 직후 다음 단계를 진행한다.
2. **DB를 반영한다.** GitHub Actions에서 DB Migrate를 main의 기본값 `head`로 실행한다. 실행 전후 리비전과 Verify production head 성공을 확인한다. 특정 리비전까지만 적용하면 나머지 변경이 적용될 때까지 배포와 배치가 보류될 수 있다.
3. **타입과 Sync를 갱신한다.** 대상 Supabase 프로젝트를 확인한 뒤 루트에서 `pnpm db:types`, `pnpm db:check`를 실행한다. 생성 파일을 검토하고 Sync 쓰기 로직과 테스트를 반영한다. 새 데이터가 필요한 화면은 동기화와 기존 데이터 보충을 확인한 뒤 공개한다.
4. **Web과 Admin을 반영한다.** 조회 필드, 파서, 뷰, RPC, null 처리를 확인하고 타입 검사를 통과한 변경을 병합한다. Web은 Promote to Deploy가 main을 deploy로 승격하면 Hostinger가 배포한다. Admin 단독 변경은 Web 배포를 트리거하지 않는다. Admin의 실제 배포는 별도 관리한다.
5. **이전 컬럼은 나중에 제거한다.** 이름 변경은 새 컬럼 추가, 병행 쓰기, 데이터 보충, 읽기 전환, 이전 쓰기 중단 순으로 진행한다. 구버전 앱과 배치가 이전 컬럼을 사용하지 않는 것을 확인한 후 별도 리비전으로 제거한다.

## Hostinger 자동 배포 범위

`main`에 푸시한 변경이 모두 [배포 제외 목록](../.github/workflows/promote-deploy.yml)에 속하면 `deploy` 브랜치를 갱신하지 않는다. Sync, Admin, `database`, `.github`, `docs`, `.agents`, `.codex`, 루트 Markdown과 `.gitignore`, `scripts/db-types.mjs`, `scripts/supabase-cli.mjs`가 해당한다.

웹 코드, 공통 패키지, 루트 `package.json`이나 잠금 파일 등 목록 밖의 변경이 하나라도 섞이면 승격을 시도한다. PR 검사와 수동 승격은 이 필터의 영향을 받지 않는다.

## 중단과 복구

- 각 배치는 시작 전에 `alembic current --check-heads`를 실행한다. Web 승격은 마지막 deploy와 대상 커밋 사이에 마이그레이션 또는 Alembic 설정 변경이 있을 때만 같은 검사를 수행한다. 이 검사는 리비전 일치 여부를 확인하며 데이터 보충 완료나 수동 DDL 변경까지 판별하지 않는다.
- 실패하면 DB 접속과 Infisical OIDC 설정, 적용된 리비전, 대상 main 커밋을 확인한다. 마이그레이션 실패 시 트랜잭션과 실제 반영 상태를 확인하고 필요하면 수정 리비전으로 복구한다. 임의로 stamp 또는 downgrade하지 않는다.
- 원인을 해결하고 DB Migrate 성공을 확인한 뒤 누락된 Sync를 재실행한다. 웹 승격이 보류됐다면 최신 main을 검토한 후 Promote to Deploy를 수동 실행한다. DB Migrate 자체는 웹 배포를 재시작하지 않는다.
- 앱 장애는 호환되는 기존 스키마를 유지한 채 앱 변경을 되돌린다. 리비전 파일은 보존한다.

## 어린이집 후기 공개 전 확인

- 리비전 `0006`까지 적용하고 Supabase 타입을 재생성한다. Web 서버에 `SUPABASE_SECRET_KEY`와 독립적으로 생성한 `REVIEW_HASH_SECRET`을 설정한다.
- Web의 `REVIEW_CLIENT_IP_HEADER`에는 프록시가 검증한 접속 IP 한 개로 덮어쓰는 헤더명을 지정한다. 외부에서 애플리케이션에 직접 접근할 수 없도록 하고, 사용자가 보낸 같은 이름의 헤더가 프록시를 통과한 뒤 실제 접속 IP로 바뀌는지 확인한다. 여러 IP가 연결된 전달 헤더는 사용하지 않는다.
- 테스트 어린이집에 후기를 남기고 작성 화면과 다른 브라우저의 공개 상세에서 바로 보이는지 확인한다. 같은 브라우저에서 다른 어린이집에 제출하면 하루 제한이 적용돼야 한다.
