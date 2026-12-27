// 인허가예정 어린이집을 시도별로 묶어 예정일 순서대로 표시한다.
import Image from 'next/image'
import type { DaycareRecentItem } from '@/domain/daycare'
import { getSidoShort, sortSido } from '@/domain/region'
import { landmarks } from '@/components/region/landmarks'
import UpcomingDaycareItem from './UpcomingDaycareItem'

export default function UpcomingDaycareList({ items }: { items: DaycareRecentItem[] }) {
    if (items.length === 0) {
        return <p className="py-10 text-center text-sm text-gray-600">인허가 예정인 어린이집이 없습니다.</p>
    }

    const groups = new Map<string, DaycareRecentItem[]>()
    for (const item of items) {
        const sido = item.sidoName || '지역 미상'
        const group = groups.get(sido)
        if (group) group.push(item)
        else groups.set(sido, [item])
    }

    return (
        <div className="space-y-8">
            {sortSido([...groups.keys()]).map((sido) => {
                const group = groups.get(sido)
                if (!group) return null
                const label = getSidoShort(sido)
                const icon = landmarks[label]
                return (
                    <section key={sido}>
                        <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-gray-900">
                            {icon && (
                                <Image src={`/regions/${icon}.webp`} alt="" width={32} height={32} unoptimized />
                            )}
                            {label}
                        </h2>
                        <ol className="space-y-3">
                            {group.map((item) => (
                                <li key={item.id}>
                                    <UpcomingDaycareItem item={item} groupedBySido />
                                </li>
                            ))}
                        </ol>
                    </section>
                )
            })}
        </div>
    )
}
