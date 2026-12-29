// 상세 화면에서 공개 후기를 읽고 작성 결과를 목록에 반영한다.
import { useActionState } from 'react';
import { useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { submitReview } from '../actions/review.actions';
import { reviewQueryKeys } from '../query-keys/review.query-keys';
import { reviewQueryOptions } from '../query-options/review.query-options';

export function usePublishedReviews(daycareId: string) {
    return useSuspenseQuery(reviewQueryOptions.published(daycareId));
}

type ReviewFormState = Awaited<ReturnType<typeof submitReview>> | { status: 'idle'; message: '' };

export function useReviewForm(daycareId: string) {
    const client = useQueryClient();

    return useActionState<ReviewFormState, FormData>(async (_, form) => {
        const result = await submitReview(daycareId, form);
        if (result.status === 'success') {
            await client.invalidateQueries({ queryKey: reviewQueryKeys.published(daycareId) });
        }
        return result;
    }, { status: 'idle', message: '' });
}
