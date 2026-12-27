'use client'
// 초기 HTML과 카테고리 선택 후에 같은 콘텐츠 카드 목록을 표시한다.
import Link from 'next/link'
import Image from 'next/image'
import { Clock } from 'lucide-react'
import { ContentStatsBadge } from '@/components/content/ContentClientWidgets'
import type { BlogPostMeta } from '@/lib/blog'
import { formatDate } from '@/lib/format'

type Props = {
    posts: BlogPostMeta[]
    filtered?: boolean
}

export default function ContentListCards({ posts, filtered }: Props) {
    if (posts.length === 0) {
        return (
            <p className="text-sm text-gray-500">
                {filtered ? '해당 카테고리의 글이 아직 없습니다.' : '아직 게시된 글이 없습니다.'}
            </p>
        )
    }

    return (
        <ul className="space-y-3">
            {posts.map((post) => (
                <li key={post.slug}>
                    <Link
                        href={`/contents/${post.slug}`}
                        className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-xs transition hover:border-gray-200 hover:shadow-sm active:bg-gray-50"
                    >
                        {post.thumbnail && (
                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg sm:h-28 sm:w-28">
                                <Image
                                    src={post.thumbnail}
                                    alt={post.title}
                                    fill
                                    className="object-cover"
                                    sizes="112px"
                                />
                            </div>
                        )}
                        <div className="flex min-w-0 flex-1 flex-col justify-between gap-1.5">
                            <div>
                                <span className="text-xs font-medium text-blue-600">
                                    {post.category}
                                </span>
                                <h2 className="mt-1 text-base font-semibold leading-snug text-gray-900 sm:text-lg">
                                    {post.title}
                                </h2>
                                <p className="mt-1 line-clamp-2 text-sm text-gray-500">
                                    {post.description}
                                </p>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-gray-400">
                                <time dateTime={post.publishedAt} className="whitespace-nowrap">
                                    {formatDate(post.publishedAt)}
                                </time>
                                <span className="flex items-center gap-1 whitespace-nowrap">
                                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span className="sr-only">소요시간</span>
                                    {post.readingTime}분
                                </span>
                                <ContentStatsBadge uuid={post.uuid} />
                            </div>
                        </div>
                    </Link>
                </li>
            ))}
        </ul>
    )
}
