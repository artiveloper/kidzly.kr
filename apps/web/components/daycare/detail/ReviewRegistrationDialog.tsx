'use client';
// 어린이집 상세에서 후기 입력 다이얼로그를 열고 제출 결과를 표시한다.
import { useState } from 'react';
import { Button } from '@workspace/ui/components/button';
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogTitle, DialogTrigger } from '@workspace/ui/components/dialog';
import { useReviewForm } from '@/domain/review';

export default function ReviewRegistrationDialog({ daycareId }: { daycareId: string }) {
    const [body, setBody] = useState('');
    const [state, action, pending] = useReviewForm(daycareId);

    return (
        <Dialog>
            <DialogTrigger render={<Button type="button" variant="outline" className="min-h-11" />}>
                후기 등록
            </DialogTrigger>
            <DialogContent
                className="z-[61] max-h-[calc(100dvh-2rem)] gap-4 overflow-y-auto rounded-2xl p-4 sm:p-6"
                overlayClassName="z-[60]"
                showCloseButton={false}
            >
                <DialogTitle>어린이집 후기 등록</DialogTitle>
                {state.status === 'success' ? (
                    <>
                        <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">{state.message}</p>
                        <DialogFooter>
                            <DialogClose render={<Button type="button" className="min-h-11" />}>닫기</DialogClose>
                        </DialogFooter>
                    </>
                ) : (
                    <form action={action} className="space-y-3">
                        <label className="block text-sm font-medium">
                            후기 내용
                            <textarea
                                name="body"
                                placeholder={"다른 학부모에게 도움이 될 수 있도록 어린이집 이용 경험을 솔직하게 남겨주세요.\n욕설이나 일방적인 비방이 담긴 후기는 삭제될 수 있어요."}
                                rows={6}
                                required
                                minLength={10}
                                maxLength={1000}
                                value={body}
                                onChange={(event) => setBody(event.target.value)}
                                className="mt-1 block w-full rounded-lg border border-gray-300 p-3 text-base"
                            />
                        </label>
                        {state.status === 'error' && <p role="alert" className="text-sm text-red-700">{state.message}</p>}
                        <DialogFooter>
                            <DialogClose render={<Button type="button" variant="outline" className="min-h-11" />}>닫기</DialogClose>
                            <Button type="submit" disabled={pending} className="min-h-11">
                                {pending ? '접수 중…' : '후기 남기기'}
                            </Button>
                        </DialogFooter>
                    </form>
                )}
            </DialogContent>
        </Dialog>
    );
}
