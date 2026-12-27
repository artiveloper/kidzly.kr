// 인허가예정 어린이집 1건 카드 — 홈 미리보기, /daycares 인허가예정 탭에서 공용
import Link from 'next/link'
import { CalendarDays, ChevronRight } from 'lucide-react'
import type { DaycareRecentItem } from '@/domain/daycare'
import { formatLocation } from '@/domain/region'
import { formatDate } from '@/lib/format'
import TypeBadge from '@/components/rankings/TypeBadge'

type Props = {
    item: DaycareRecentItem
    groupedBySido?: boolean
}

export default function UpcomingDaycareItem({ item, groupedBySido = false }: Props) {
    const address = item.address.trim() || (groupedBySido ? item.sigunguName : formatLocation(item.sidoName, item.sigunguName))

    return (
        <Link
            href={`/daycare/${item.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-4 transition-colors hover:border-gray-400 active:bg-gray-50"
        >
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                <p className="text-base font-semibold break-words text-gray-900">{item.name}</p>
                {item.typeName && <TypeBadge typeName={item.typeName} className="text-xs!" />}
            </div>
            {address && <p className="mt-1 text-sm break-words text-gray-600">{address}</p>}
            <div className="mt-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                <CalendarDays size={16} className="text-gray-500" aria-hidden="true" />
                <span>{formatDate(item.certifiedDate)} 인허가 예정</span>
                <ChevronRight size={18} className="ml-auto text-gray-500" aria-hidden="true" />
            </div>
            <span className="sr-only">새 탭에서 열기</span>
        </Link>
    )
}
