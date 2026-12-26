import type { MetadataRoute } from "next"
import { fetchDaycareIdsPaginated } from "@/domain/daycare/server"
import { buildSitemap, type DaycareSitemapEntry } from "@/lib/sitemap"

export const revalidate = 86400 // 24시간 캐시

const BATCH_SIZE = 1_000

// 배치 조회는 빌드 중 DB 부하가 몰리면 statement timeout이 날 수 있다. 실패를 삼키면 그 배치부터
// 끝까지가 사이트맵에서 조용히 사라지므로, 재시도한 뒤에도 실패하면 사이트맵 생성 자체를 실패시킨다.
const BATCH_RETRIES = 2

async function fetchDaycareBatch(afterCode: string | null): Promise<DaycareSitemapEntry[]> {
    for (let attempt = 0; ; attempt++) {
        try {
            return await fetchDaycareIdsPaginated({ afterCode, limit: BATCH_SIZE })
        } catch (error) {
            if (attempt >= BATCH_RETRIES) throw error
            await new Promise((resolve) => setTimeout(resolve, 1_000 * (attempt + 1)))
        }
    }
}

async function fetchAllDaycareEntries(): Promise<DaycareSitemapEntry[]> {
    const entries: DaycareSitemapEntry[] = []
    let afterCode: string | null = null

    while (true) {
        const batch = await fetchDaycareBatch(afterCode)
        entries.push(...batch)
        if (batch.length < BATCH_SIZE) break
        // 정렬 기준(daycare_code)의 마지막 값을 다음 페이지 커서로 넘긴다
        const last = batch[batch.length - 1]
        if (!last) break
        afterCode = last.id
    }

    return entries
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    return buildSitemap(await fetchAllDaycareEntries())
}
