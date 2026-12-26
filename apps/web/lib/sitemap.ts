// 공용과 Google 제출용 사이트맵에서 같은 경로와 수정일 규칙을 적용한다.
import "server-only"
import type { MetadataRoute } from "next"
import { buildRegionPath } from "@/domain/region"
import { fetchSidoNames, fetchSigunguNames } from "@/domain/region/server"
import { getAllPosts } from "@/lib/blog"

const BASE_URL = "https://kidzly.kr"

// lastModified 규칙 — 실제 수정 시각의 근거가 있는 URL에만 넣고, 없으면 생략한다.
// 구글은 lastmod를 "일관되고 정확성을 검증할 수 있는 경우에만" 사용하므로, 빌드 시각 같은
// 부정확한 값이 섞이면 어린이집 상세 24,000여 건의 정확한 lastmod까지 함께 무시될 수 있다.
//
// priority·changefreq는 쓰지 않는다 — 구글이 두 값을 명시적으로 무시하고, sitemaps.org 규격도
// priority가 "검색 엔진의 결과 페이지에서 URL의 순위에 별 영향을 미치지 않는다", changefreq는
// "힌트이지 명령이 아니다"라고 못박는다. 네이버·다음이 사용한다는 근거도 찾지 못했다(2026-08-19).

export type DaycareSitemapEntry = { id: string; lastModified: string | null; sidoName: string | null }

// 랭킹 페이지는 자체 콘텐츠가 아니라 어린이집 데이터의 파생물이므로, 그 데이터의 기준일 최대값을
// lastmod로 쓴다. data_standard_date는 'YYYY-MM-DD' 고정 포맷이라 문자열 비교로 최대값을 구할 수 있다.
function collectLatestDataDates(entries: DaycareSitemapEntry[]) {
    const bySido = new Map<string, string>()
    let overall: string | null = null

    for (const { lastModified, sidoName } of entries) {
        if (!lastModified) continue
        if (!overall || lastModified > overall) overall = lastModified
        if (!sidoName) continue

        const current = bySido.get(sidoName)
        if (!current || lastModified > current) bySido.set(sidoName, lastModified)
    }

    return { bySido, overall }
}

// 정적 페이지 시행일 — 각 page.tsx의 LAST_UPDATED 표시 문구와 동기화 필요
const PRIVACY_POLICY_UPDATED = new Date("2026-06-20")
const TERMS_UPDATED = new Date("2026-07-03")
const EDITORIAL_POLICY_UPDATED = new Date("2026-08-20")

// Google 제출용은 상세를 제외하고 전체 어린이집 조회에 의존하는 시도·랭킹 기준일도 생략한다.
export async function buildSitemap(entries: DaycareSitemapEntry[] = []): Promise<MetadataRoute.Sitemap> {
    const sidoNames = await fetchSidoNames()
    const sigunguEntries = await fetchSigunguNames()
    // 지역 조회 실패로 빈 배열이 오면 누락된 사이트맵을 캐시하지 않는다.
    if (sidoNames.length === 0 || sigunguEntries.length === 0) {
        throw new Error("사이트맵에 필요한 지역 목록이 비어 있습니다.")
    }
    const posts = getAllPosts()

    const { bySido: latestDataDateBySido, overall: latestDataDate } = collectLatestDataDates(entries)

    const daycareEntries: MetadataRoute.Sitemap = entries.map(({ id, lastModified }) => ({
        url: `${BASE_URL}/daycare/${id}`,
        lastModified: lastModified ? new Date(lastModified) : undefined,
    }))

    const contentEntries: MetadataRoute.Sitemap = posts.map((post) => ({
        url: `${BASE_URL}/contents/${encodeURIComponent(post.slug)}`,
        lastModified: new Date(post.updatedAt ?? post.publishedAt),
    }))

    return [
        {
            // 홈·지도·목록은 레이아웃이 바뀔 때만 갱신되므로 근거가 될 수정 시각이 없다 — lastModified 생략
            url: BASE_URL,
        },
        {
            url: `${BASE_URL}/map`,
        },
        {
            url: `${BASE_URL}/daycares`,
        },
        {
            // 인허가예정 — 전국 단위 목록. 인가 예정일이 지나면 빠지므로 근거가 될 수정 시각이 없다
            url: `${BASE_URL}/daycares/upcoming`,
        },
        // 시도별 목록 — 시군구 칩으로 가는 허브. 시군구 페이지와 함께 경로형 URL로 색인된다
        ...sidoNames.map((sido) => {
            const sidoDataDate = latestDataDateBySido.get(sido)

            return {
                url: `${BASE_URL}${buildRegionPath(sido)}`,
                lastModified: sidoDataDate ? new Date(sidoDataDate) : undefined,
            }
        }),
        // 시군구별 개원·폐원 등 실제 목록 변경일을 알 수 없어 시도 기준일을 대신 쓰지 않는다.
        ...sigunguEntries.map(({ sido, sigungu }) => ({
            url: `${BASE_URL}${buildRegionPath(sido, sigungu)}`,
        })),
        {
            url: `${BASE_URL}/rankings`,
            lastModified: latestDataDate ? new Date(latestDataDate) : undefined,
        },
        // 경로형 지역 랭킹 — 쿼리파라미터 대신 색인 가능한 개별 URL
        ...sidoNames.map((sido) => {
            const sidoDataDate = latestDataDateBySido.get(sido)

            return {
                url: `${BASE_URL}/rankings/${encodeURIComponent(sido)}`,
                lastModified: sidoDataDate ? new Date(sidoDataDate) : undefined,
            }
        }),
        {
            // 최신 글 발행일 기준 — 목록 페이지가 실제로 언제 바뀌었는지 반영
            url: `${BASE_URL}/contents`,
            lastModified: posts[0] ? new Date(posts[0].publishedAt) : undefined,
        },
        ...contentEntries,
        {
            url: `${BASE_URL}/about`,
        },
        {
            url: `${BASE_URL}/about/editorial`,
            lastModified: EDITORIAL_POLICY_UPDATED,
        },
        {
            url: `${BASE_URL}/privacy-policy`,
            lastModified: PRIVACY_POLICY_UPDATED,
        },
        {
            url: `${BASE_URL}/terms`,
            lastModified: TERMS_UPDATED,
        },
        ...daycareEntries,
    ]
}
