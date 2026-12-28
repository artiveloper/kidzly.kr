// 지역별 어린이집 카드의 이름, 유형, 주소에 맞춘 로딩 화면
export default function RegionDaycareListSkeleton() {
    return (
        <div className="grid grid-cols-1 gap-3 animate-pulse">
            {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="rounded-2xl border border-gray-200 bg-white p-4">
                    <div className="flex h-6 items-center gap-1.5">
                        <div className="h-5 w-2/5 rounded bg-gray-100" />
                        <div className="h-5 w-10 rounded bg-gray-100" />
                    </div>
                    <div className="mt-1 h-5 w-4/5 rounded bg-gray-100" />
                </div>
            ))}
        </div>
    );
}
