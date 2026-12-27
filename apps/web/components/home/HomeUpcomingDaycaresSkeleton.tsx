// HomeUpcomingDaycares와 크기를 맞춘 스켈레톤 — 초기 로딩 시 CLS 방지
const PLACEHOLDER_COUNT = 8

export default function HomeUpcomingDaycaresSkeleton() {
    return (
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {Array.from({ length: PLACEHOLDER_COUNT }).map((_, i) => (
                <li key={i} className="animate-pulse rounded-2xl border border-gray-200 bg-white p-4">
                    <div className="flex h-6 items-center justify-between">
                        <div className="h-5 w-32 rounded bg-gray-200" />
                        <div className="h-5 w-12 rounded bg-gray-200" />
                    </div>
                    <div className="mt-1 h-5 w-full rounded bg-gray-200" />
                    <div className="mt-1 h-4 w-1/2 rounded bg-gray-200" />
                    <div className="mt-2 h-5 w-40 rounded bg-gray-200" />
                </li>
            ))}
        </ol>
    )
}
