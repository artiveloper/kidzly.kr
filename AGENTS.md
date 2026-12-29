# AGENTS.md — 키즐리(kidzly.kr) 작업 지침
> Next.js 16 · React 19 · React Query v5 | Lighthouse ≥ 90

이 문서는 키즐리 저장소에서 코드를 다룰 때 지켜야 할 행동 지침이다.
속도보다 신중함을 우선한다. 불필요한 diff가 줄고, 재작성이 줄고, 질문이 앞당겨지면 잘 지켜지고 있는 것이다.

---

## 작업 원칙

### 1. 코딩 전에 생각한다

가정하지 말고, 혼란을 숨기지 말고, 트레이드오프를 드러낸다.

- 가정은 명시한다. 불확실하면 묻는다.
- 해석이 여럿이면 조용히 하나를 고르지 말고 제시한다.
- 더 단순한 방법이 있으면 말한다. 필요하면 반대 의견도 낸다.
- 불명확하면 멈추고, 무엇이 헷갈리는지 이름 붙여 묻는다.

### 2. 단순함 우선

문제를 푸는 최소 코드만 쓴다. 추측성 구현은 없다.

- 요청받지 않은 기능·추상화·"유연성"은 넣지 않는다.
- 일어날 수 없는 시나리오에 대한 에러 처리는 넣지 않는다.
- 200줄인데 50줄로 될 것 같으면 다시 쓴다. "시니어가 과설계라 할까?" 자문한다.

### 3. 외과적 변경

건드려야 하는 것만 건드리고, 내가 만든 것만 치운다.

- 인접 코드·주석·서식을 "개선"하지 않는다. 안 깨진 걸 리팩터링하지 않는다.
- 내가 좋아하는 방식이라도 기존 스타일에 맞춘다.
- 무관한 죽은 코드는 발견하면 언급만 하고 지우지 않는다.
- 단, 내 변경이 만든 미사용 import·변수·함수는 내가 제거한다.

### 4. 목표 기반 실행

성공 기준을 정의하고 검증될 때까지 반복한다.

- "검증 추가"는 "잘못된 입력에 대한 테스트를 쓰고 통과시킨다"로 바꾼다.
- "버그 수정"은 "재현 테스트를 쓰고 통과시킨다"로 바꾼다.
- 다단계 작업은 먼저 짧게 적는다. 단계별 **계획**, 완료를 표시할 **체크리스트**, 결정·전제를 남기는 **컨텍스트 노트**를 두고, 각 단계마다 검증 방법을 명시한다.

### 5. 한국어 출력 시 문장 끝은 마침표

한국어 문장을 콜론(:)으로 끝내지 않는다.

- 다음 줄이 목록·예시여도 문장 종결은 `.` `?` `!` 로 한다.
- 영어 문서로 학습된 콜론 습관이 한국어에 새어 나온다. 잡아낸다.
- 코드·키값 쌍·라벨 안의 콜론은 괜찮다. 문장 종결로만 쓰지 않는다.

### 6. 새 파일 첫 줄은 한국어 역할 주석

새 소스 파일을 만들면 첫 줄에 역할을 한 줄 한국어로 적는다.

- TypeScript는 `// 어린이집 목록을 무한 스크롤로 렌더링하는 리스트 컴포넌트` 처럼 쓴다.
- 필수 지시자(`'use client'`, `'use server'` 등) 바로 아래 둔다.
- 설정 파일(`*.json`, `*.mjs` 설정 등)은 예외다.
- 이유는 에이전트가 파일을 선택적으로 읽기 때문이다. 한 줄 헤더가 다음 세션에 즉시 맥락을 준다.

### 7. 오류는 읽고, 추측하지 않는다

실패하면 실제 에러·로그 줄을 읽는다.

- 전체 에러 메시지와 스택 트레이스를 읽는다. 가정한 로그가 아니라 실제 출력을 본다.
- 원인 확인 전에 "흔한 수정"을 적용하지 않는다. 불명확하면 로그를 찍어 상태를 확인한 뒤 고친다.
- 이 저장소는 Supabase·네이버 지도 SDK 같은 외부 의존이 있다. 실패 시 어느 경계에서 났는지(Server Component fetch/React Query/Supabase 쿼리/지도 SDK) 먼저 특정한다.

### 8. 완료 전에 실행해서 확인한다

코드를 건드렸으면 "다 됐다"고 하기 전에 검증한다.

- 린트·타입체크를 맞춘다(`pnpm lint`, `pnpm typecheck`, 웹만이면 `apps/web`에서 동일 스크립트).
- 빌드로 확인한다(`pnpm build`, Next.js는 `next build`로 라우트·타입 오류까지 잡힌다).
- 사용자가 "끝", "완료"라고 하기 전에 선제적으로 검증한다.

### 9. 커밋은 원자적·의미 단위로

되돌릴 수 있게, 한 번에 하나의 논리적 변경만 커밋한다.

- 무관한 변경을 한 커밋에 섞지 않는다. 리팩터링과 기능 추가를 분리한다.
- 커밋 메시지는 "무엇을 왜"가 드러나게 쓴다.
- 커밋·푸시는 사용자가 요청할 때 한다. `main` 에 직접 커밋·푸시한다(별도 브랜치를 만들지 않는다).

---

## 기술 스펙

### 10. Stack

- Next.js 16 (App Router) · React 19 · TypeScript strict
- TanStack React Query v5 · nuqs v2 · Tailwind CSS v4
- Supabase JS v2 (`@supabase/supabase-js`) — public read-only, no auth
- `server-only` 패키지

---

### 11. Architecture

- Domain-based directory structure — **MANDATORY**
- Server Components 기본; Client Components 최소화·명시적
- 서버 데이터 상태 → React Query만 (`useState`+fetch 금지)
- UI 컴포넌트에 데이터 패칭 로직 작성 금지 → domain hooks 사용

---

### 12. Domain Structure

```
apps/web/domain/{name}/
├── index.ts          — client-safe public API
├── server.ts         — server-only (import "server-only" 필수)
├── types/index.ts
├── apis/{name}.api.ts
├── parser/{name}.parser.ts   ← 단수형 강제 (parsers/ 금지)
├── query-keys/{name}.query-keys.ts
├── query-options/{name}.query-options.ts
├── hooks/{name}.hooks.ts
└── prefetch/{name}.prefetch.ts  (import "server-only" 필수)
```

**Import 규칙:**
- deep import 금지, `export *` 금지
- Client Component → `index.ts` entry만
- Server page → `server.ts` entry 사용

**Entry point:**
- `index.ts`: types, hooks, queryKeys, queryOptions export
- `server.ts`: prefetch만 re-export

---

### 13. APIs Layer

- 스키마 변경 전 Sync 쓰기 경로, Web·Admin 조회와 파서, 뷰와 RPC 사용처를 함께 확인한다. [DB 변경 및 배포 가이드](./docs/database-release.md)에 따라 기존 코드와 호환되는 리비전을 먼저 배포한다.
- 운영 반영 후 루트에서 `pnpm db:types`와 `pnpm db:check`를 실행한다. `database.types.ts`는 직접 수정하지 않는다. 앱 별칭은 `packages/supabase/src/types.ts`에 두고 `pnpm db:typecheck`로 검사한다.

- 스키마는 루트 [database](./database/README.md)의 Alembic 리비전(`database/migrations/versions/`)으로 관리 — 웹 앱·`packages/`에서 테이블·인덱스·뷰를 만들거나 바꾸지 않는다. Supabase SQL 에디터 직접 실행 금지. 배치 작업 규칙은 `apps/sync/AGENTS.md`
- 클라이언트는 `@workspace/supabase/client`(`createBrowserClient`) / `@workspace/supabase/server`(`createServerClient`, 준정적 조회는 `createCachedServerClient`) 사용
- 웹은 로그인이 없어 `@supabase/ssr`를 쓰지 않는다 — `supabase-js` 직접, 브라우저·서버 모두 `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`(공개 읽기 전용). `@supabase/ssr` 세션 인증은 `apps/admin`만 쓴다
- non-null assertion(`!`) 금지 — 명시적 null 체크 후 에러 throw
- 에러 → throw (React Query가 error state 처리)
- Supabase 쿼리는 `apis/` 레이어에서만

---

### 14. React Query

- queryKey: 팩토리 함수만 — inline 직접 작성 금지
- queryFn: queryOptions 팩토리만 — inline useQuery 금지
- `useSuspenseQuery` 기본; `useQuery`는 Suspense 불가 시만
- `useEffect` 내 fetch 금지
- `router.refresh()` 데이터 갱신 금지 → `invalidateQueries`
- `useInfiniteQuery`: hooks 파일에 직접 정의 (queryKey는 팩토리 사용)
- staleTime override: 실시간·정적 데이터만; 일반 리스트는 global 사용

> 일반 구현 패턴: `nextjs-kit`의 `react-query-guide` 스킬. 이 절의 규칙이 우선한다

---

### 15. Prefetch

- 리스트·상세 페이지: **필수**
- 무한 스크롤 첫 페이지: `prefetchInfiniteQuery` 필수
- 이후 페이지·모달 전용 데이터: 금지
- `prefetch.ts` + `server.ts` 모두 `import "server-only"` 필수
- queryOptions 재사용으로 prefetch↔hook queryKey 일치 보장
- Page에서 직접 QueryClient 다루지 않음 → `runPrefetch` 사용

---

### 16. 상태 소유권

| 상태 유형 | 도구 |
|----------|------|
| 서버 데이터 | React Query |
| URL 상태 (필터·정렬·페이지·탭) | nuqs |
| 로컬 UI (모달 open, 입력값) | useState |

판단 흐름: 서버 데이터? → React Query / URL 복원 필요? → nuqs / 컴포넌트 내부? → useState

---

### 17. nuqs 규칙

- 목록 필터·검색·정렬·페이지·탭은 `useQueryState`/`useQueryStates` 사용
- nuqs 값을 queryOptions 파라미터로 전달 → queryKey에 포함
- Server Component: `searchParams`로 초기값 읽어 prefetch에 반영
- 검색 입력: 300ms 디바운스 후 URL 반영 (매 키 입력마다 리패치 금지)
- `null`이면 query param 제거

---

### 18. Mutation

- `invalidateQueries`로 갱신 — UI 상태 직접 수정 금지
- `router.refresh()` 금지 (인증 세션 갱신 예외)
- 낙관적 업데이트: `onMutate` + `onError` + `onSettled` 패턴

---

### 19. Server/Client 경계

- `server.ts`, `prefetch`: `import "server-only"` 필수
- `apis`: server-only 불필요 (양쪽 모두 사용)
- hooks: server-only 불필요 (클라이언트 전용)

---

### 20. Suspense & Error 경계 (3계층)

| 계층 | 파일 | 대상 |
|------|------|------|
| 전역 | `global-error.tsx` | 루트 레이아웃 실패 |
| 라우트 | `error.tsx` + `loading.tsx` | 페이지 단위 |
| 컴포넌트 | `<ErrorBoundary>` + `<Suspense>` | 독립 데이터 영역 |

- `useSuspenseQuery` → 반드시 `<Suspense>` 안에
- `loading.tsx` → 세그먼트 자동 Suspense (streaming skeleton)
- `QueryErrorResetBoundary` + `ErrorBoundary` 연결 필수
- 예상된 실패(폼·mutation): `isError`/`ActionResult` 인라인 처리 (바운더리 throw 금지)
- 404 → `notFound()`, 인증 만료 → redirect

---

### 21. 로딩 · 에러 · 빈 상태

- 로딩 텍스트(`"불러오는 중..."`) 금지 → Skeleton 컴포넌트 사용
- Skeleton은 최종 레이아웃 크기와 일치 (CLS 방지)
- 에러: 사용자 친화 메시지 — 원본 Error 객체 UI 노출 금지
- 빈 상태: 에러 아님 — 왜 비었는지 설명하는 UI 제공

---

### 22. 날짜 · 시간

- **모든** 날짜·시간 표시: `lib/format.ts`의 `formatDate` / `formatDateTime` 사용 (KST)
- `new Date(x).toLocaleDateString('ko-KR')` timeZone 누락 형태 금지

---

### 23. TypeScript

- `any` 금지
- non-null assertion (`!`) 금지
- `type` 사용 (`interface` 아님)
- 타입 조기 좁히기 (narrow early)

---

### 24. 코드 포맷 (MANDATORY)

- 들여쓰기: **4공백** (탭·2공백 금지)
- TypeScript · JavaScript · JSON · JSX/TSX 전체 적용

---

### 25. Mobile-First (MANDATORY)

- 모바일 기준 시작 → `sm:` `md:` `lg:` 순 확장
- 터치 타겟 최소 44×44px
- hover-only 인터랙션 금지 — tap 대안 필수
- 넘치는 테이블: `overflow-x-auto`

---

### 26. 컴포넌트 규칙

- 파일당 컴포넌트 1개, default export
- 200줄 초과 또는 props 과다 시 분리
- 데이터(domain hooks)와 표현(render) 분리 — 컴포넌트는 렌더링만

---

### 27. 접근성 (WCAG AA)

- 시맨틱 HTML, 폼 `label`/`aria-*` 필수
- 명암비: 본문 4.5:1, 큰 텍스트·UI 컴포넌트 3:1
- 인터랙티브 요소 `focus-visible` 제거 금지
- 이미지 `alt` 필수 (장식 이미지는 `alt=""`)
- `<img>` 태그 금지 → `next/image` 사용

---

### 28. Performance

- `useEffect` fetch 금지 (React Query 사용)
- 자주 렌더링되는 컴포넌트 내 dynamic import 금지
- Server Components 우선
- 하이드레이션 페이로드 최소화
- Supabase: 필요한 컬럼만 `select()`, 목록 조회 `limit()` 강제, N+1 쿼리 금지

---

## 하네스: 어린이집 부모 대상 콘텐츠 크리에이터

**목표:** 어린이집·유치원 부모를 대상으로 한 SEO 최적화 블로그 아티클 + 이미지 기획을 에이전트 팀이 자동 생성

**트리거:** 부모 대상 콘텐츠 작성, SEO 글쓰기, 이미지 기획 요청 시 `$content-creator` 스킬을 사용하라. 단순 질문은 직접 응답 가능.

**발행 관리:** 새 글을 기획하기 전에 `docs/content/`를 먼저 읽는다. 중복 주제 발행과 카테고리 난립을 막기 위해서다.
- `docs/content/README.md` — 발행 워크플로, frontmatter 스키마, 카테고리 체계, 집필 규칙
- `docs/content/발행-완료.md` — 발행된 글 인벤토리
- `docs/content/발행-예정.md` — 후보 주제, 우선순위, 집필 전 검증 사항

발행이 끝나면 해당 항목을 `발행-예정.md`에서 지우고 `발행-완료.md`로 옮긴다.


---

## 하네스: kidzly-web 개발

[Codex Devkits](https://github.com/artiveloper/codex-devkits/tree/547ac6bac399d9432f0605c179dec81abc73d65b)의 개발 스킬을 `.agents/skills/`에, 검토 역할을 `.codex/agents/`에 포함했다. 전역 플러그인 설치 없이 프로젝트 스킬 이름으로 호출한다.

- 단순 수정은 직접 처리한다. 복합 기능이나 여러 계층에 걸친 버그는 `$orchestrate`로 진행한다.
- 세션에 스킬이 보이지 않으면 해당 `.agents/skills/<이름>/SKILL.md`를 직접 읽는다. 역할을 호출할 수 없으면 해당 지침으로 직접 검토한다.
- `backend-kit`과 `python-kit`은 서버·DB 및 동기화 작업에서 사용한다. `apps/sync/AGENTS.md`도 따른다.
- `project-docs-kit`의 `$init-project-docs`는 프로젝트 문서 초기화 요청에 사용한다.
- `common-kit` — 시스템 아키텍처(`system-architect`)
- `frontend-kit` — 프론트 구조·디자인 시스템·프론트 QA(`frontend-architect`, `design-reviewer`, `qa-frontend`)
- `nextjs-kit` — `nextjs-guide`, `react-query-guide` (함께 설치되는 `drizzle-guide`·`auth-guide`는 이 프로젝트에서 쓰지 않는다)
- shadcn/ui 컴포넌트 작업에는 로컬 `shadcn` 스킬을 사용한다. [공식 스킬 원본](https://github.com/shadcn-ui/ui/tree/00d00f6a6c64c5854dcfa5be1351d9f00c57383c/skills/shadcn)
- `supabase-kit` — `supabase-guide` (`@supabase/ssr` 인증 내용은 `apps/admin`에만 해당)

**우선순위:** 개발 스킬와 이 문서가 충돌하면 이 문서의 "기술 스펙"을 따른다. 코드 리뷰는 Codex의 리뷰 기능을 사용한다.


---

## 하네스: 사이트 SEO 관리

**목표:** 구글·네이버·다음 3사 기준으로 kidzly-web의 기술 SEO(메타데이터·구조화 데이터·sitemap/robots)를 진단하고, 승인 시 코드에 반영

**트리거:** SEO 점검, 검색 노출 진단, 구조화 데이터 추가, 메타태그 점검 요청 시 `$seo-manager` 스킬을 사용하라. 글 단위 SEO 카피라이팅은 `content-creator`(`seo-writer`)가 계속 담당 — 역할이 겹치지 않는다.

[이전 작업 지침 변경 이력](docs/agent-history.md)
