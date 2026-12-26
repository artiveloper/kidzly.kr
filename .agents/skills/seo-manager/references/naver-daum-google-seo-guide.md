# 키즐리 검색 진단 기준

## 증거와 우선순위

공식 문서로 엔진의 동작과 요건을 확인하고, 응답·포털·코드로 키즐리의 실제 상태를 확인한다. 변경 가능성이 있는 기능과 제한은 조사 시 공식 원문을 다시 열고 링크와 확인일을 기록한다. 과거 감사, 커밋의 원인 추정, 외부 분석은 검증할 가설로 취급한다.

| 분류 | 판단 기준 |
|---|---|
| P0 | 색인이 목표인 핵심 경로가 의도치 않게 광범위하게 차단되거나 실패함을 확인했다. |
| P1 | 일부 경로의 발견·렌더링·표준화에 중대한 문제가 재현되거나 실제 정책 위반 근거가 있다. |
| P2 | 제목·본문·검색 결과 표시·성능 등 구체적인 개선 여지가 있다. |
| P3 | 선택적 공유 카드 등 부가 개선이다. |
| 정책 검토 / 조사 필요 | 의도된 제외 또는 증거가 부족한 가설이다. 심각도와 별도로 기록한다. |

발견한 항목명만으로 등급을 정하지 않는다. 영향 경로·재현성·사용자 피해를 근거로 정한다. 과거 급감 이후 추가한 제외는 현재 대상 수를 제한할 수 있지만 급감 이전까지 설명하지 못한다.

## 발견부터 색인까지

1. **발견.** 홈과 목록에서 공개 URL로 이어지는 실제 a[href]를 따라간다. 필터, 무한 스크롤, 클릭 전용 링크, 고립 페이지를 구분한다. [링크 권장사항](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)
2. **사이트맵.** robots 선언과 제출 내역, XML·인덱스 하위 파일, 절대 URL, 중복·누락, 리다이렉트, canonical과 제외 지시를 비교한다. 전체·고유·경로별 수량과 표본에서 추정한 수량을 구분한다. 공용 목록에 Google 전용 제외가 있어도 다른 엔진의 필요를 확인한다. 사이트맵 URL 수는 색인 수가 아니다. Google 기준 파일당 5만 URL과 비압축 50MB 한도를 검사한다. priority와 changefreq는 추가하지 않는다. lastmod는 중요한 변경을 입증할 수 있을 때만 쓴다. [사이트맵 제작](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
3. **접근.** 호스트별 robots.txt 응답·대상 그룹·경로와 쿼리 매칭 및 필수 리소스를 점검한다. Google에서 크롤링을 막으면 본문의 noindex를 읽지 못할 수 있다. 최종 URL까지 각 상태 코드, 반복 리다이렉트, 403·429·5xx, CDN 차단 화면과 200 오류 화면을 확인한다. 로컬 요청이나 User-Agent 변경만으로 실제 봇 접근을 단정하지 않는다. [기술 요건](https://developers.google.com/search/docs/essentials/technical) · [robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
4. **색인 지시.** 최종 GET의 모든 X-Robots-Tag와 전체 HTML의 robots·googlebot 메타를 함께 읽는다. Google에는 적용되는 지시 중 더 제한적인 규칙이 우선한다. 상위 레이아웃, 페이지별 덮어쓰기, 실패 분기, CDN 헤더를 구분한다. [로봇 지시어](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
5. **렌더링.** 원본 HTML, 스크립트 실행 후 DOM, 가능하면 URL 검사 렌더링 결과에서 고유 본문·링크·메타를 비교한다. 스트리밍 완료 전 결과와 hydration 데이터 문자열만 보고 본문 유무를 판단하지 않는다. API 차단이 핵심 콘텐츠에 미친 영향은 실제 렌더링으로 확인한다. [JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
6. **표준화.** HTML과 HTTP Link의 canonical, 리다이렉트, 내부 링크, 사이트맵이 같은 대표 URL을 가리키는지 확인한다. 한글 인코딩과 쿼리 변형을 대조한다. Google이 선택한 URL은 URL 검사에서 확인한다. 중복 통합 수단으로 robots 차단이나 noindex를 쓰지 않는다. [표준 URL](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)

## Google Search Console

[페이지 색인 생성](https://support.google.com/webmasters/answer/7440203?hl=ko)과 [URL 검사](https://support.google.com/webmasters/answer/9012289?hl=ko)를 함께 본다. 도메인 속성 또는 URL 접두어, 프로토콜·호스트, 전체/제출된 페이지 필터, 보고서 갱신일을 먼저 대조한다. 검색 실적 URL 수와 site: 결과로 총 색인 수를 계산하지 않는다.

| 관측 | 다음 확인 |
|---|---|
| 발견됨, 현재 미색인 | 내부 링크 깊이, 제출·발견 시점, 크롤링 통계와 서버 오류를 비교한다. |
| 크롤링됨, 현재 미색인 | 마지막 수집 당시 응답, 렌더링된 고유 정보와 유사 URL, 표준 URL을 대조한다. 품질 제재를 단정하지 않는다. |
| noindex 또는 robots 차단 | 수집 시각 기준으로 엔진별 의도와 실제 헤더·메타·경로 규칙을 비교한다. |
| 중복 또는 대체 페이지 | 사용자 선언과 Google 선택 표준 URL을 비교하고 정상 통합을 제외한다. |
| Soft 404, 404, 리다이렉트, 서버 오류 | 정상·존재하지 않는 ID·일시적 조회 실패를 재현하고 캐시와 원본 서버를 구분한다. |
| 사이트 전반 급락 | 속성과 필터를 재확인하고 변경 이력, 직접 조치·보안 문제, 호스트 상태, 정상 대조군과 시계열을 비교한다. |

저장된 검사 결과와 실시간 테스트를 분리한다. 실시간 성공은 현재 색인 여부를 입증하지 않는다. 자료가 없으면 제외 사유별 건수와 대표 URL 검사 화면 등 필요한 자료만 요청한다. 포털 내보내기의 예시 URL을 전체 모집단으로 간주하지 않는다.

## 본문과 검색 결과

- 공공데이터의 비교·탐색 효용, 출처, 갱신일, 경로별 차이를 표본으로 확인한다. 템플릿 수나 JSON-LD 유무로 대규모 콘텐츠 악용을 판정하지 않는다. 순위 조작 목적과 낮은 사용자 가치의 근거를 확인한다. 접근성용 숨김과 검색엔진만을 위한 텍스트도 구분한다. [스팸 정책](https://developers.google.com/search/docs/essentials/spam-policies)
- 제목·설명과 실제 질문의 일치, 중복, 모바일에서 본문 접근성을 점검한다. 편집상 글자 수와 검색엔진 요구를 구별한다. 실사용 성능 자료와 Lighthouse 측정은 별도 기록한다.
- [구조화 데이터 일반 지침](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)에 따라 일반 색인, schema.org 문법, Google 리치 결과 자격을 분리한다. 기능별 지원 대상부터 확인한다. [캐러셀](https://developers.google.com/search/docs/appearance/structured-data/carousel) 요건을 모든 ItemList에 강제하지 않는다.
- 어린이집에는 실제 유형에 맞는 [ChildCare](https://schema.org/ChildCare)를 검토한다. [LocalBusiness](https://developers.google.com/search/docs/appearance/structured-data/local-business)의 필수 속성은 name·address다. url·telephone은 권장한다. 공통 로고를 개별 시설 사진으로 쓰지 않는다. [Article](https://developers.google.com/search/docs/appearance/structured-data/article)은 실제 저자·발행일·수정일·대표 이미지와 비교한다.

## 네이버와 다음

- [네이버 서치어드바이저](https://searchadvisor.naver.com/guide/seo-basic-intro)에서 소유 확인·수집·색인·사이트맵 처리와 Yeti 접근을 구분한다. 검색 유입 상위 경로를 대조군으로 둔다. 네이버 블로그 관련 추정을 일반 웹페이지에 적용하지 않는다.
- [다음 검색등록](https://register.search.daum.net/)과 웹마스터 도구의 등록·수집 상태를 구별한다. 인증 주석 존재만으로 유효성을 판정하지 않는다.
- 각 엔진의 공식 근거가 없는 지시어 지원·제출 한도·처리 기간은 미확인으로 둔다. Google 전용 제외를 공통 robots로 바꾸거나 공용 사이트맵에서 일괄 삭제하기 전에 다른 엔진에 미치는 영향을 조사한다.
