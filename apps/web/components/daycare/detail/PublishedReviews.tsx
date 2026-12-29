'use client';
// 어린이집 상세에서 공개된 후기 목록을 표시한다.
import { usePublishedReviews } from '@/domain/review';
import { formatDate } from '@/lib/format';

export default function PublishedReviews({ daycareId }: { daycareId: string }) {
    const { data } = usePublishedReviews(daycareId);

    if (!data.length) {
        return <p className="text-base text-gray-600">등록된 후기가 없어요.</p>;
    }

    return (
        <ul className="divide-y divide-gray-100">
            {data.map((review) => (
                <li key={review.id} className="space-y-1 py-3">
                    <time dateTime={review.review_day} className="text-xs text-gray-600">{formatDate(review.review_day)}</time>
                    <p className="whitespace-pre-wrap text-base text-gray-800 [overflow-wrap:anywhere]">{review.body}</p>
                </li>
            ))}
        </ul>
    );
}
