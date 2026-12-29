'use client';
// 어린이집 상세에서 로그인 없이 후기를 작성하고 공개된 후기를 읽는다.
import { Suspense, useState } from 'react';
import { QueryErrorResetBoundary } from '@tanstack/react-query';
import { Button } from '@workspace/ui/components/button';
import { Skeleton } from '@workspace/ui/components/skeleton';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import PublishedReviews from './PublishedReviews';
import ReviewRegistrationDialog from './ReviewRegistrationDialog';

export default function DaycareReviews({ daycareId }: { daycareId: string }) {
    const [listAttempt, setListAttempt] = useState(0);

    return (
        <section className="space-y-4 border-t-6 border-gray-100 px-3 py-5">
            <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold">어린이집 후기</h2>
                <ReviewRegistrationDialog daycareId={daycareId} />
            </div>
            <QueryErrorResetBoundary>
                {({ reset }) => (
                    <ErrorBoundary key={listAttempt} fallback={(
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                            <p>후기를 불러오지 못했어요.</p>
                            <Button type="button" variant="outline" className="min-h-11" onClick={() => {
                                reset();
                                setListAttempt((attempt) => attempt + 1);
                            }}>다시 시도</Button>
                        </div>
                    )}>
                        <Suspense fallback={<Skeleton className="h-16 w-full" />}>
                            <PublishedReviews daycareId={daycareId} />
                        </Suspense>
                    </ErrorBoundary>
                )}
            </QueryErrorResetBoundary>
        </section>
    );
}
