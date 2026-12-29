'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import { useDaycareDetail } from '@/domain/daycare';
import type { BlogPostMeta } from '@/lib/blog';
import DaycareDetailHeading from './DaycareDetailHeading';
import DaycareDetailContent from './DaycareDetailContent';
import DaycareReviews from './DaycareReviews';
import DaycareNearbySection from './DaycareNearbySection';
import DaycareNearbySectionError from './DaycareNearbySectionError';
import DaycareNearbySectionSkeleton from './DaycareNearbySectionSkeleton';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import CoupangBanner from '@/components/common/CoupangBanner';
import { formatDate } from '@/lib/format';

type DaycareDetailInnerProps = {
    id: string;
    latestPosts?: BlogPostMeta[];
    /**
     * 같은 지역 목록으로 가는 경로형 링크. 시군구 코드를 sigungus에서 역참조해야 만들 수 있어
     * 서버 렌더(DaycareDetailSSR)에서만 넘어온다. 없으면 옛 쿼리 URL로 떨어뜨려
     * /daycares의 영구 리다이렉트에 맡긴다(지도·모달의 클라이언트 렌더).
     */
    regionLink?: { href: string; label: string };
    standalone?: boolean;
    onClose?: () => void;
}

export default function DaycareDetailView({ id, latestPosts = [], regionLink, standalone = false, onClose }: DaycareDetailInnerProps) {
    const { data: detail } = useDaycareDetail(id);

    // 서버가 경로형 링크를 넘겨주면 그대로 쓰고, 아니면 옛 쿼리 URL로 떨어뜨린다 (regionLink 주석 참고)
    const region =
        regionLink ??
        (detail.sigunguCode && detail.sigunguName
            ? { href: `/daycares?arcode=${detail.sigunguCode}`, label: detail.sigunguName }
            : null);

    return (
        <>
            <DaycareDetailHeading detail={detail} standalone={standalone} onClose={onClose} />
            <DaycareDetailContent daycare={detail} standalone={standalone} />
            <DaycareReviews key={id} daycareId={id} />

            <ErrorBoundary fallback={<DaycareNearbySectionError />}>
                <Suspense fallback={<DaycareNearbySectionSkeleton />}>
                    <DaycareNearbySection
                        sigunguCode={detail.sigunguCode}
                        excludeId={id}
                        latitude={detail.latitude}
                        longitude={detail.longitude}
                    />
                </Suspense>
            </ErrorBoundary>

            {/* 쿠팡 파트너스 — 어린이집 정보·후기를 끊지 않도록 그 아래에 둔다 */}
            <div className="border-t-8 border-gray-100 px-3 py-5">
                <CoupangBanner desktopWidth={standalone ? 632 : 336} />
            </div>

            {latestPosts.length > 0 && (
                <section className="border-t-8 border-gray-100 px-3 py-5">
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="text-sm font-semibold uppercase tracking-wide">함께 보면 좋은 글</h2>
                        <Link
                            href="/contents"
                            className="flex items-center gap-0.5 text-xs text-gray-400 transition-colors hover:text-gray-600"
                        >
                            더보기
                            <ChevronRight size={12} />
                        </Link>
                    </div>
                    <ul className="space-y-3">
                        {latestPosts.map((post) => (
                            <li key={post.slug}>
                                <Link
                                    href={`/contents/${post.slug}`}
                                    className="group flex items-start gap-2"
                                >
                                    {post.thumbnail && (
                                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md">
                                            <Image
                                                src={post.thumbnail}
                                                alt={post.title}
                                                fill
                                                className="object-cover"
                                                sizes="48px"
                                            />
                                        </div>
                                    )}
                                    <div className="min-w-0 flex-1">
                                        <p className="line-clamp-2 text-sm font-medium text-gray-800 transition-colors group-hover:text-green-600">
                                            {post.title}
                                        </p>
                                        <span className="mt-1 block text-xs text-gray-400">
                                            {formatDate(post.publishedAt)}
                                        </span>
                                    </div>
                                    <ChevronRight
                                        size={14}
                                        className="mt-0.5 shrink-0 text-gray-300 transition-colors group-hover:text-green-500"
                                    />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <div className="border-t border-gray-100 px-3 py-4 space-y-3">
                <Link
                    href={
                        detail.sidoName
                            ? `/rankings/${encodeURIComponent(detail.sidoName)}`
                            : "/rankings"
                    }
                    className="flex items-center gap-3 rounded-xl bg-gray-50 p-4 transition-colors hover:bg-gray-100 active:bg-gray-200"
                >
                    <span className="text-2xl">🏆</span>
                    <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-gray-900">
                            {detail.sidoName
                                ? `${detail.sidoName} 어린이집 랭킹`
                                : "어린이집 랭킹"}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-400">
                            대기·정원·역사 순위를 한눈에
                        </p>
                    </div>
                    <ChevronRight size={16} className="shrink-0 text-gray-400" />
                </Link>

                {region && (
                    <Link
                        href={region.href}
                        className="flex items-center gap-3 rounded-xl bg-gray-50 p-4 transition-colors hover:bg-gray-100 active:bg-gray-200"
                    >
                        <span className="text-2xl" aria-hidden="true">📍</span>
                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-gray-900">
                                {region.label} 어린이집 전체보기
                            </p>
                            <p className="mt-0.5 text-xs text-gray-500">
                                같은 지역 어린이집을 모두 확인해보세요
                            </p>
                        </div>
                        <ChevronRight size={16} className="shrink-0 text-gray-400" />
                    </Link>
                )}
            </div>

            {detail.dataStandardDate && (
                <p className="px-3 py-4 text-center text-xs text-gray-400">
                    데이터 출처: 어린이집 정보공개포털 · 마지막 수정일 {formatDate(detail.dataStandardDate)}
                </p>
            )}
        </>
    )
}
