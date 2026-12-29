import 'server-only';
// 독립 어린이집 상세에 공개 후기 목록을 미리 불러온다.
import type { QueryClient } from '@tanstack/react-query';
import { reviewQueryOptions } from '../query-options/review.query-options';

export function prefetchPublishedReviews(daycareId: string) {
    return (client: QueryClient) => client.prefetchQuery(reviewQueryOptions.published(daycareId));
}
