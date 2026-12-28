// /daycares 라우트 계열(지역별·인허가예정)이 공유하는 페이지 골격 — 제목·탭 바·본문 컨테이너
import type { ReactNode } from 'react'
import Link from 'next/link'
import { Badge } from '@workspace/ui/components/badge'
import Header from '@/components/common/Header'
import Footer from '@/components/common/Footer'

// 두 탭 모두 자기 경로를 가진다 — 인허가예정은 지역과 무관한 전국 화면이라 지역 세그먼트를 두지 않는다
const TABS = [
    { key: 'region', label: '지역별', href: '/daycares' },
    { key: 'upcoming', label: '인허가예정', href: '/daycares/upcoming' },
] as const

export type DaycaresTab = (typeof TABS)[number]['key']

type Props = {
    activeTab: DaycaresTab
    heading: string
    /** 구조화 데이터·다음 웹마스터도구용 숨김 마크업 — 기존 DOM 위치를 지키려고 최상단에 둔다 */
    seo: ReactNode
    children: ReactNode
}

export default function DaycaresShell({ activeTab, heading, seo, children }: Props) {
    return (
        <div className="min-h-screen bg-white">
            {seo}
            <Header />

            <main className="pt-14">
                <h1 className="mx-auto max-w-2xl px-4 pt-7 text-xl font-bold text-gray-900 sm:px-5">{heading}</h1>

                <nav aria-label="어린이집 목록" className="mx-auto flex w-full max-w-2xl flex-wrap justify-start gap-2 px-4 pt-2 sm:px-5">
                    {TABS.map((tab) => (
                        <Link
                            key={tab.key}
                            href={tab.href}
                            aria-current={activeTab === tab.key ? 'page' : undefined}
                            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded"
                        >
                            <Badge variant={activeTab === tab.key ? 'default' : 'secondary'} className="h-8 px-4 text-base">
                                {tab.label}
                            </Badge>
                        </Link>
                    ))}
                </nav>

                <div className="mx-auto max-w-2xl px-4 sm:px-5 pt-3 pb-12">{children}</div>
            </main>

            <Footer />
        </div>
    )
}
