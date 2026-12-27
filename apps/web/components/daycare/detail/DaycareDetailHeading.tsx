'use client';

// 독립 상세의 제목과 지도 패널의 뒤로가기·공유 도구를 표시한다.
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Check, Share2 } from 'lucide-react';
import { Button } from '@workspace/ui/components/button';
import { sendGAEvent } from '@next/third-parties/google';
import type { DaycareDetail } from '@/domain/daycare';
import { popDaycareReturnUrl } from '@/lib/navigation';

type Props = {
    detail: DaycareDetail;
    standalone: boolean;
    onClose?: () => void;
};

export default function DaycareDetailHeading({ detail, standalone, onClose }: Props) {
    const router = useRouter();
    const [copied, setCopied] = useState(false);
    const id = detail.id;

    const handleShare = async () => {
        const url = `${window.location.origin}/daycare/${id}`;
        const shareData = { title: detail.name, url };
        if (navigator.share && navigator.canShare?.(shareData)) {
            try {
                await navigator.share(shareData);
                sendGAEvent('event', 'share', { method: 'native', content_type: 'daycare', item_id: id });
            } catch {
                // 사용자가 취소한 경우 무시
            }
        } else {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
            sendGAEvent('event', 'share', { method: 'clipboard', content_type: 'daycare', item_id: id });
        }
    };

    const handleBack = () => {
        if (detail.latitude && detail.longitude) {
            sessionStorage.setItem(
                'map_initial_center',
                JSON.stringify({ lat: detail.latitude, lng: detail.longitude })
            );
        }
        router.replace(popDaycareReturnUrl());
    };

    return (
        <div className={standalone
            ? 'flex items-center gap-2 border-b border-gray-100 px-3 py-4'
            : 'sticky top-0 z-10 flex items-center border-b border-gray-200 bg-white px-2 py-2'
        }>
            {!standalone && (
                <Button variant="ghost" size="icon" onClick={onClose ?? handleBack} aria-label="뒤로가기" className="size-11 shrink-0">
                    <ArrowLeft size={18} />
                </Button>
            )}
            <h1 className={standalone
                ? 'min-w-0 flex-1 text-xl font-bold break-words text-gray-900 sm:text-2xl'
                : 'min-w-0 flex-1 truncate px-2 text-center text-sm leading-snug font-semibold text-gray-900'
            }>
                {detail.name}
            </h1>
            <Button variant="ghost" size="icon" onClick={handleShare} aria-label={copied ? '링크 복사 완료' : '공유'} className="size-11 shrink-0">
                {copied ? <Check size={18} className="text-emerald-700" /> : <Share2 size={18} />}
            </Button>
        </div>
    );
}
