// 서버와 클라이언트가 공유하는 공개 후기 조회 옵션이다.
import { queryOptions } from '@tanstack/react-query';
import { fetchPublishedReviews } from '../apis/review.api';
import { reviewQueryKeys } from '../query-keys/review.query-keys';

export const reviewQueryOptions = {
    published: (daycareId: string) => queryOptions({
        queryKey: reviewQueryKeys.published(daycareId),
        queryFn: () => fetchPublishedReviews(daycareId),
        refetchOnMount: 'always',
    }),
};
