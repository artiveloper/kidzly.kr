# 작업 분배

주 에이전트만 위임한다. 현재 세션에서 호출 가능한 역할과 사용 가능한 스킬을 확인한다. 플러그인 설치만으로 같은 이름의 전문 역할이 등록됐다고 가정하지 않는다. 역할을 호출할 수 없으면 아래 대응 스킬의 SKILL.md와 프로젝트 코드로 직접 검토한다. 프로젝트와 플러그인에 같은 스킬이 있으면 프로젝트 지침에 맞는 한 곳만 사용한다. 자동 설치나 프로젝트 설정 변경은 하지 않는다.

| 판단할 내용 | 리뷰 역할 | 관련 스킬 |
|---|---|---|
| 여러 계층의 구조나 요구사항 경계 | system-architect | system-architecture |
| API 계약, 서비스 경계 | backend-architect | backend-architecture |
| 스키마, 쿼리, 마이그레이션 | dba-advisor | db-architecture |
| 화면 구조와 상태 | frontend-architect | frontend-architecture |
| 디자인 토큰과 접근성 | design-reviewer | design-system |
| 서버 테스트 공백 | qa-backend | qa-backend-strategy |
| 화면 테스트 공백 | qa-frontend | qa-frontend-strategy |

마켓에서 설치한 스킬은 `backend-kit:db-architecture`처럼 킷 이름을 포함한 세션의 실제 이름으로 찾는다. 관련 스킬도 없으면 프로젝트 코드와 테스트를 기준으로 판단한다. QA 검토는 구현 후 진행한다.

상위 구조 결정이 선행되어야 하면 먼저 검토한다. 독립적인 검토만 병렬로 요청한다. 각 역할에 관련 경로와 질문, 완료 조건을 전달하고 파일 편집과 재위임 없이 근거 위치, 우선순위, 개선안, 추가 질문을 받는다. 중복을 제거하고 상충하는 제안은 사용자 요구와 프로젝트 제약, 검증 가능한 코드 근거로 결정한다.
