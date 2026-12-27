// 인허가예정 어린이집 목록 — 전국 기준, 지역 세그먼트를 두지 않는다
import type { Metadata } from 'next'
import { fetchDaycareRankingUpcoming } from '@/domain/daycare/server'
import { buildBreadcrumbJsonLd } from '@/lib/structured-data/breadcrumb'
import DaycaresShell from '@/components/daycare/list/DaycaresShell'
import UpcomingDaycareList from '@/components/home/UpcomingDaycareList'

const BASE_URL = 'https://kidzly.kr'
const URL = `${BASE_URL}/daycares/upcoming`
const TITLE = '인허가예정 어린이집 | 곧 문 여는 어린이집 - 키즐리'
const DESCRIPTION =
    '시도별 인허가예정 어린이집 수와 목록을 인가 예정일이 가까운 순서로 확인하세요.'
const HEADING = '인허가예정 어린이집'

export const revalidate = 86400 // 24시간 — 데이터 동기화 주기에 맞춤

// 지역·필터 어느 것도 URL에서 읽지 않으므로 정적으로 생성되고 하루 1회 갱신된다(데이터 동기화 주기에 맞춤).
// 인가 예정일이 지난 건은 다음 갱신에서 목록에서 빠진다.
export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
        type: 'website',
        locale: 'ko_KR',
        siteName: '키즐리',
        url: URL,
        title: TITLE,
        description: DESCRIPTION,
        images: [{ url: '/og-image.png', width: 1200, height: 630, alt: '인허가예정 어린이집 키즐리' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: TITLE,
        description: DESCRIPTION,
        images: ['/og-image.png'],
    },
}

export default async function UpcomingDaycaresPage() {
    const items = await fetchDaycareRankingUpcoming('all')

    const breadcrumbLd = buildBreadcrumbJsonLd([
        { name: '키즐리', url: BASE_URL },
        { name: '어린이집 목록', url: `${BASE_URL}/daycares` },
        { name: HEADING, url: URL },
    ])

    return (
        <DaycaresShell
            activeTab="upcoming"
            heading="어린이집 목록"
            seo={
                <>
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
                    />
                    <div className="daum-wm-title hidden">{TITLE}</div>
                    <div className="daum-wm-content hidden">{DESCRIPTION}</div>
                </>
            }
        >
            <UpcomingDaycareList items={items} />
        </DaycaresShell>
    )
}
