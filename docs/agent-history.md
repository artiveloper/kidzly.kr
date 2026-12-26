# 키즐리 작업 지침 변경 이력

이전 경로와 도구 이름은 변경 당시 기준이다. 현재 지침은 [AGENTS.md](../AGENTS.md)를 따른다.

## 하네스: 어린이집 부모 대상 콘텐츠 크리에이터
| 날짜 | 변경 내용 | 대상 | 사유 |
|------|----------|------|------|
| 2026-06-28 | 초기 구성 | 전체 | - |
| 2026-06-28 | 이미지 생성 방식 변경 (AI 프롬프트 → HTML/CSS + Playwright PNG 캡처, 1080×1080px) | agents/image-director.md, skills/content-creator/scripts/capture.py, skills/content-creator/references/image-html-template.md | 사용자 가이드 반영 |
| 2026-06-28 | 자체 검수 루프 추가 (PNG 캡처 후 Read로 시각 확인 → HTML 수정 → 재캡처, 최대 3회) | agents/image-director.md | 사용자 요청 |
| 2026-06-28 | 예상 읽기 시간·카테고리·태그 메타, 3초 룰, 한 문단 3~4줄, 핵심 포인트 callout, 관련 포스트 추천, 이미지 alt 텍스트 추가 | agents/seo-writer.md | blog-writer 에이전트 참고 |
| 2026-06-28 | 출처 검증 체계 전면 도입 — fact-checker 에이전트 추가, researcher 출처 수집 의무화, seo-writer 인라인 출처 표기, integrator 검증 출처 목록 패키지 포함, 오케스트레이터 Phase 4(팩트체크) 추가 | 전체 | 어린이집 부모 대상 글의 사실 관계·출처 신뢰성 강화 |
| 2026-06-28 | 서브 에이전트·팀원 모델 opus → sonnet (Sonnet 4.6) 변경, 오케스트레이터는 유지 | skills/content-creator/SKILL.md | 비용 최적화 |
| 2026-07-16 | 썸네일(유형 1) 디자인 변경 — 텍스트 기반 타이틀 카드 → 앱 아이콘 스타일(그라디언트 칩 + 대표 이모지, 텍스트 없음), 포인트 컬러 팔레트 8종 추가. 발행된 4개 아티클 썸네일 재생성 반영 | skills/content-creator/references/image-html-template.md, agents/image-director.md, apps/web/public/blog/*/thumbnail.png | 리스트 노출 크기(96~112px)에서 기존 텍스트 기반 썸네일이 안 읽히고 시선 집중력이 낮다는 사용자 피드백 |
| 2026-07-23 | Phase 7(실제 발행) 신설 — `.mdx` 커밋 전 `npx velite build` 실행을 발행의 기계적 게이트로 명문화 | skills/content-creator/SKILL.md, agents/content-integrator.md | "육아기 근로시간 단축 제도" 글이 이스케이프 안 된 `~`(범위 표기)로 인해 velite 컴파일이 실패, 목록에서 조용히 누락된 사고 발생. `~` 이스케이프 규칙이 seo-writer.md·content-integrator.md 체크리스트에 이미 있었음에도 자가 점검만으로는 놓쳐 실제 빌드 검증이 없으면 재발 가능하다고 판단 |
| 2026-08-17 | 구글 2026 랭킹 기준 4개 축 반영 — ①에버그린 주제 판정 + 갱신 데이터 층, ②제목 공식(`키워드 + 후킹 − 군더더기`, 한글 30~40자), ③해결형 프레임 강제·홍보형 금지·CTA를 "다음 행동 안내"로 재정의, ④완결성 우선(글 길이 상한 완화, 구체 수치·조건별 분해·예외 케이스 의무화) + 정보 이득 포인트 최소 2가지 | agents/content-researcher.md, agents/seo-writer.md, agents/content-integrator.md | 기존 기준에 에버그린·완결성 항목이 없었고, "1,500~2,500자" 상한과 필수 CTA가 오히려 완결성·해결형과 충돌. 2026 코어 업데이트 기조(정보 이득, 홍보성 톤 불리, 재검색 불필요한 완결성)를 확인해 반영 |
| 2026-08-17 | 발행 관리 문서 `docs/content/` 신설(README·발행-완료·발행-예정) 및 하네스에 포인터 추가 | CLAUDE.md, docs/content/* | 발행 이력이 `.mdx` frontmatter에만 흩어져 있어 중복 주제 발행과 카테고리 난립 위험이 있었다. 어린이집 생활 클러스터(입학 전 준비·원 생활·결석 대응) 22편 로드맵을 정리하며 함께 구성 |
| 2026-08-20 | 구글 공식 문서 4종 대조 반영 — ①**Who**: 편집·검증 정책 페이지(`/about/editorial`) 신설 + 글 바이라인 + `Article` JSON-LD `author.url`·`publishingPrinciples`, ②**How**: AI 초안 사용과 사람 검수 절차 공개, 검수 기록 규칙, ③**원본 정보**: 정보 이득 2가지 중 1가지 이상을 키즐리 자체 어린이집 데이터에서 확보, ④목표 글자 수·H2 개수·섹션 길이 강제 삭제(구글이 랭킹 무관이라 명시), ⑤참고 자료를 홈페이지 URL → 원문 deep link + 문서명 앵커로 전환하고 fact-checker에 링크 실접속 점검 단계 추가, ⑥표현 변형(공식 용어 ↔ 부모가 쓰는 말) 수집·반영 의무화, ⑦`updatedAt` 갱신 요건과 갱신 이력 기록 신설, ⑧교정·제목/디스크립션 교차 유일성 체크리스트 추가 | agents/content-researcher.md, agents/seo-writer.md, agents/fact-checker.md, agents/content-integrator.md, docs/content/README.md, docs/content/발행-완료.md, apps/web/app/about/editorial/page.tsx, apps/web/app/contents/[slug]/page.tsx, apps/web/lib/structured-data/article.ts, apps/web/app/sitemap.ts, apps/web/components/common/Footer.tsx | 에이전트 파이프라인이 23편을 자동 생성했는데 저자 표기와 자동화 공개가 어디에도 없었다. 구글은 바이라인·저자 배경 링크를 요구하고 "여러 주제에 걸친 광범위한 자동화"를 검색엔진 우선 콘텐츠의 신호로 들며, 보육료·급여·감염병 기준은 YMYL이라 신뢰 신호의 비중이 크다. 동시에 기존 정책의 `1,500~2,500자`·`H2 3~5개` 같은 수치 목표는 구글이 랭킹 무관이라고 명시한 항목이라 완결성 원칙과 충돌하고 있었다 |
| 2026-09-06 | **허브 중복 회피를 리서치 단계의 필수 산출물로 신설** — content-researcher가 같은 클러스터 허브 `.mdx`를 전수로 읽고 브리프에 "중복 회피 목록"(항목별로 재서술/링크 위임 판정)을 남긴다. 계획서 각도의 절반 이상이 이미 다뤄졌으면 각도 재정의를 보고하고 대안 2개 이상을 제시한다. seo-writer는 링크 위임 항목을 본문에서 다시 쓰지 않고, fact-checker에 Step 5(허브 중복 점검)를 추가해 재서술을 🔄로 잡는다 | agents/content-researcher.md, agents/seo-writer.md, agents/fact-checker.md, skills/content-creator/SKILL.md, docs/content/발행-완료.md | B1·A3·D2가 세 번 연속 계획된 각도와 허브 글이 겹쳐 집필 직전에 각도를 틀었고, D2는 그대로 갔으면 70%가 중복될 뻔했다. 발행 계획의 각도는 허브가 쓰이기 전에 잡은 것이라 시간이 지날수록 어긋난다. 같은 사이트 안의 두 글이 같은 주제를 다루면 서로의 검색 순위를 갉아먹으므로 외부 경쟁 글 조사보다 이쪽이 실제 위험이 크다 |
| 2026-09-06 | `readingTime`을 velite에서 자동 산출(공백 제외 글자 수 ÷ 500, 올림, 최소 1분)하고 frontmatter 필드를 스키마·25편 전체에서 제거. 썸네일 "쓰면 안 되는 이모지" 목록(글리프 내 영문 텍스트·축소 시 붕괴·칩 색 충돌) 7종과 선택 기준 3가지, 112px 축소 검수 절차를 명문화 | apps/web/velite.config.ts, apps/web/content/blog/*.mdx, skills/content-creator/references/image-html-template.md, agents/image-director.md, agents/seo-writer.md, agents/content-integrator.md, docs/content/README.md, docs/content/발행-완료.md | 읽기 시간을 사람·에이전트가 매번 추정해 분량과 무관한 값이 섞여 있었다(5,007자 20분, 3,413자 15분, 3,376자 9분). 썸네일은 이모지 선택 실패로 매번 2\~4회 재작업이 돌았고 원인이 세 가지로 반복돼 목록화가 가능했다 |
| 2026-09-09 | **문체를 합쇼체(`~합니다`) → 해요체(`~해요`)로 전환**하고 강조 방식을 이원화(개념어는 `'작은따옴표'`, 부모가 실제로 말할 질문·행동 문장만 **굵게**, 항목당 굵은 문장 1개 원칙). 문장 끝을 `~고요.`로 흐리지 않는 규칙, `돼요`/`예요`·`이에요` 구분 추가. 톤 기준 글을 어린이집-질병별-등원기준 → **어린이집-오리엔테이션-질문**으로 변경. 파일럿으로 오리엔테이션 1편만 변환(나머지 24편은 합쇼체 유지, 확대는 후속 결정) | agents/seo-writer.md, agents/content-integrator.md, apps/web/content/blog/어린이집-오리엔테이션-질문.mdx, docs/content/오리엔테이션-토스어투-샘플.md | 토스피드(tossfeed) 5개 글의 어투를 참고해 부모에게 직접 말 거는 친근한 안내 톤으로 바꾸기로 함. 기존 합쇼체는 YMYL 권위 신호였으나, 실제 이탈 방어에는 친근·공감 톤이 낫다고 판단. 강조를 굵게만 쓰던 방식이 "개념"과 "그 자리에서 말할 문장"을 구분하지 못해 스캔성이 떨어지던 문제도 함께 정리 |
| 2026-09-11 | **읽기 시간 8~12분 밴드를 편집 기준으로 명문화**하고 12분 초과 4편(낮잠시간 16분·질병별 등원기준·하루일과 연령별·준비물 연령별 각 13분)을 곁가지·서술 깊이 압축으로 전부 12분에 안착. 완결성·자체 데이터·출처·정부 인용문·내부 링크·이미지는 보존. 밴드는 랭킹·분량 목표가 아니라 모바일 이탈 방어(UX)이며 12분 초과 글만 대상, 8분 미만은 패딩하지 않는다는 원칙을 README §4·seo-writer 완결성 섹션에 반영 | apps/web/content/blog/{어린이집-낮잠시간,어린이집-질병별-등원기준,어린이집-하루일과-연령별,어린이집-준비물-연령별}.mdx, docs/content/README.md, docs/content/읽기시간-고도화-TODO.md, agents/seo-writer.md | 해요체 전환으로 글자 수가 바뀌며 12분 초과가 5편으로 늘었고, 상위 글의 13~18분 읽기 시간이 모바일 중간 이탈을 유발한다고 판단. 밴드 기준이 그동안 TODO 문서에만 있어 신규 글에 적용되지 않던 문제도 함께 정리. 길이는 구글 랭킹과 무관하므로 완결성을 깎지 않고 곁가지만 걷는 선으로 한정 |
| 2026-09-11 | **해요체를 전 발행글로 확대 확정** — 2026-09-09 파일럿의 "확대는 후속 결정"을 실행했다. 나머지 24편의 본문과 frontmatter `description`을 합쇼체 → 해요체로 변환하고, 합쇼체로 끝나던 H2/H3 제목도 해요체로 통일. 정부 매뉴얼·지침 원문 인용문과 참고자료 문서 제목(고유명사)은 원문 그대로 유지. **강조는 지원금·제도 안내 글에서는 기존 숫자·키워드 굵게를 유지**하기로 결정 — 오리엔테이션의 "말할 질문·행동 문장만 굵게" 재설계는 질문 12개로 구성된 그 글 구조에 한정하고, 제도 안내 글에는 문체 변환만 적용한다. 오리엔테이션 발행본에 남아 있던 규칙 위반 굵게 1개 제거. 전 25편 해요체 통일 완료, `velite build` 에러 0건 | apps/web/content/blog/*.mdx (24편 변환 + 어린이집-오리엔테이션-질문 동기화) | 2026-09-09 파일럿 톤을 사용자가 최종 채택해 사이트 전체 톤 일관성을 확보. seo-writer·content-integrator는 이미 해요체 규칙을 반영해 두어 에이전트 변경은 없고, 기존 글 소급 적용만 남아 있던 상태였다. 강조 규칙을 전 글에 소급하면 제도 안내 글의 숫자·금액 강조를 모두 재설계해야 해 스캔성이 오히려 떨어진다고 판단, 문체와 강조의 적용 범위를 분리했다 |
| 2026-09-12 | **닫는 `**` 앞 구두점으로 볼드가 렌더링되지 않던 12곳 수정**(오리엔테이션 11곳 `**'질문'**조사`, 가정양육수당 1곳 `…끊기나요?**라는`) — 구두점을 굵게 밖으로 빼는 방식으로 통일. 규칙을 seo-writer 강조 예시·MDX 포맷 규칙에 반영하고, 볼드 미적용은 빌드 에러를 내지 않으므로 발행 게이트에 `grep -c '\*\*' apps/web/.velite/blog.json` → `0` 확인 단계를 추가 | apps/web/content/blog/{어린이집-오리엔테이션-질문,가정양육수당-알아보기}.mdx, agents/seo-writer.md, agents/content-integrator.md, skills/content-creator/SKILL.md | CommonMark right-flanking 규칙상 닫는 `**` 앞이 구두점이고 뒤가 한글 조사면 볼드가 걸리지 않아 `**`가 화면에 그대로 노출됐다. 기존 규칙은 `)` 괄호 사례만 다루고 있었고, seo-writer의 강조 예시 자체가 깨진 형태(`**'…'**`)라 에이전트가 그대로 재생산하고 있었다. 한국어는 조사가 거의 항상 붙어 재발 확률이 높은데 velite 빌드는 에러 없이 통과해 자가 점검으로만 막을 수 없었다 |


## 하네스: kidzly-web 개발
| 날짜 | 변경 내용 | 대상 | 사유 |
|------|----------|------|------|
| 2026-07-01 | 초기 구성 | 전체 | temp/ 에이전트/스킬 기반 kidzly-web 개발 하네스 구성 |
| 2026-07-01 | CLAUDE.md 슬림화 — 규칙만 유지, 코드 예시 제거 | CLAUDE.md | 컨텍스트 효율화 + temp/ 패턴 반영 |
| 2026-07-01 | temp/ 컨벤션 전면 반영 — WCAG AA, N+1, 날짜 KST, nuqs, 에러경계, Skeleton 규칙 추가 | CLAUDE.md, agents/*, skills/supabase-guide | temp/ 기준 가이드 통합 |
| 2026-08-16 | "작업 원칙" 9개 조항(생각 먼저, 단순함 우선, 외과적 변경, 목표 기반 실행, 한국어 마침표, 새 파일 한국어 역할 주석, 오류는 읽고 추측 안 함, 실행 검증, 원자적 커밋) 신설, 기존 기술 스펙은 "기술 스펙" 절로 유지하며 10~28번으로 재번호 | CLAUDE.md | 다른 저장소용 CLAUDE.md가 실수로 덮어써진 것을 복구하는 과정에서, 그 문서의 행동 지침 부분이 유용하다고 판단해 키즐리 기준으로 반영 |
| 2026-10-27 | **`kidzly-refactor` 하네스 폐기, `claude-devkits` 플러그인으로 전환** — 에이전트 5개(architect·domain-engineer·ui-engineer·qa-engineer·code-reviewer)와 `kidzly-refactor`·`supabase-guide` 스킬, `react-query-patterns.md` 삭제. common·frontend·nextjs·supabase 킷을 프로젝트 범위로 설치. 로컬 supabase-guide에만 있던 사실(웹은 `@supabase/ssr` 미사용·publishable key 공용)을 §13으로 옮기고, §13의 클라이언트 경로를 실제 위치(`@workspace/supabase/*`)로 정정. §14의 패턴 문서 포인터를 플러그인 `react-query-guide`로 교체 | CLAUDE.md, .claude/settings.json, .claude/agents/*, .claude/skills/{kidzly-refactor,supabase-guide} | 에이전트 본문 대부분이 항상 로드되는 이 문서의 기술 스펙을 다시 적은 것이었고, 2026-08-16 재번호 이후 절 참조(§3·§5 등)가 모두 어긋난 채 방치돼 있었다. 초기 구성 이후 한 번도 갱신·실행된 흔적이 없고(`_workspace` 산출물 없음), 일반 원칙은 여러 프로젝트가 공유하는 플러그인이 대신한다. 로컬 supabase-guide는 스키마 소유권(kidzly-sync)과 충돌하는 마이그레이션 절차까지 담고 있었다 |
| 2026-11-22 | **kidzly-sync 저장소를 `apps/sync`로 편입** — §13의 스키마 소유처를 `apps/sync`의 Alembic으로 정정. sync가 쓰던 `backend-kit`·`python-kit`을 `.claude/settings.json`에 추가 | CLAUDE.md, .claude/settings.json | 스키마 변경과 `types.ts` 갱신이 두 저장소로 나뉘어 배포 순서가 보장되지 않았다. 한 저장소로 합쳐 같은 PR에서 다룬다 |


## 하네스: 사이트 SEO 관리
| 날짜 | 변경 내용 | 대상 | 사유 |
|------|----------|------|------|
| 2026-08-16 | 초기 구성 — seo-auditor(진단, 코드 수정 없음) → 승인 시 seo-engineer(반영) 2단계 파이프라인. 구글 Scaled Content Abuse(2026.3 코어 업데이트) 리스크를 P0 최우선 점검 항목으로 반영, 네이버/다음은 API 자격증명 없이 체크리스트 산출물로 대응 | agents/seo-auditor.md, agents/seo-engineer.md, skills/seo-manager/SKILL.md, skills/seo-manager/references/naver-daum-google-seo-guide.md | 2026년 최신 3사 SEO 리서치 기반 신규 하네스 구성. 기술 SEO와 콘텐츠 SEO(content-creator)의 역할 중복을 피하기 위해 범위를 사이트 구조로 한정 |
| 2026-08-19 | 구글 공식 문서 크로스체크 반영 — §1.4 구조화 데이터 오류 3건 수정(ChildCare 타입 존재, `additionalType` 미지원, `image` 요건), §1.5 AI 항목을 공식 `ai-optimization-guide` 기준으로 재작성, **§1.7 "구글 공식 규정" 신설**(원문 대조 확인 항목만 수록, 감사에서 그대로 인용 가능), 출처를 공식/3자로 등급 분리 | skills/seo-manager/references/naver-daum-google-seo-guide.md, CLAUDE.md | 정책 문서 출처 20개 중 구글 공식 문서가 1개뿐이라 사이트맵 `lastmod`·숨겨진 텍스트 예외·`ItemList` 필수 속성 같은 규정이 통째로 빠져 있었고, 그 결과 직전 감사가 P1 5건을 놓쳤다. 산출물은 [docs/seo/구글-공식문서-크로스체크.md](docs/seo/구글-공식문서-크로스체크.md) |


## 하네스: kidzly-sync
| 날짜 | 변경 내용 | 대상 | 사유 |
|------|----------|------|------|
| 2026-06-25 | 초기 구성 | 전체 | - |
| 2026-10-14 | Kotlin/Spring 기준 → Python/CLI 기준으로 재작성 | 전체 | Kotlin 코드베이스 제거 완료, 문서가 실제 스택과 불일치했음 |
| 2026-10-14 | 프로젝트 전용 skills/agents 제거, claude-devkits 마켓플레이스 킷으로 대체 | 하네스 | Kotlin 시절 스킬을 유지 보수하는 대신 범용 원칙 킷 재사용 |
| 2026-11-22 | kidzly.kr 모노레포의 `apps/sync`로 편입, 킷 선언을 루트 `.claude/settings.json`으로 이동 | 하네스 | 스키마 변경과 웹 `types.ts` 갱신을 한 저장소에서 다루기 위해 |
