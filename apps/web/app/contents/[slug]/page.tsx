import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock } from 'lucide-react'
import { getAllPosts, getPost, getRelatedPosts } from '@/lib/blog'
import { formatDate } from '@/lib/format'
import { buildArticleJsonLd } from '@/lib/structured-data/article'
import MDXContent from '@/components/blog/MDXContent'
import Header from '@/components/common/Header'
import Footer from '@/components/common/Footer'
import CoupangBanner from '@/components/common/CoupangBanner'
import ViewTracker from '@/components/content/ViewTracker'
import { ContentStatsBadge, LikeButton } from '@/components/content/ContentClientWidgets'

type Props = {
    params: Promise<{ slug: string }>
}

const BASE_URL = 'https://kidzly.kr'

export async function generateStaticParams() {
    return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const post = getPost(slug)
    if (!post) return {}

    const url = `${BASE_URL}/contents/${encodeURIComponent(post.slug)}`

    return {
        title: { absolute: `${post.title} | 키즐리` },
        description: post.description,
        alternates: { canonical: url },
        openGraph: {
            title: post.title,
            description: post.description,
            type: 'article',
            url,
            publishedTime: post.publishedAt,
            modifiedTime: post.updatedAt ?? post.publishedAt,
            images: post.thumbnail ? [{ url: post.thumbnail, width: 1080, height: 1080 }] : [],
        },
    }
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params
    const post = getPost(slug)
    if (!post) notFound()

    const relatedPosts = getRelatedPosts(post)
    const url = `${BASE_URL}/contents/${encodeURIComponent(post.slug)}`
    const jsonLd = buildArticleJsonLd({
        title: post.title,
        description: post.description,
        url,
        publishedAt: post.publishedAt,
        updatedAt: post.updatedAt,
        thumbnail: post.thumbnail,
    })

    return (
        <div className="min-h-screen bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            <ViewTracker uuid={post.uuid} />

            <main className="pt-14">
                <article className="mx-auto max-w-2xl px-4 sm:px-5 py-8">
                    <div className="mb-2 flex flex-wrap items-center gap-3 text-sm text-gray-400">
                        <span className="font-medium text-blue-600">{post.category}</span>
                        <time dateTime={post.updatedAt ?? post.publishedAt}>
                            {post.updatedAt
                                ? `${formatDate(post.updatedAt)} 수정`
                                : formatDate(post.publishedAt)}
                        </time>
                        <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="sr-only">소요시간</span>
                            {post.readingTime}분
                        </span>
                        <ContentStatsBadge uuid={post.uuid} />
                    </div>

                    <h1 className="mb-4 text-2xl font-bold leading-snug text-gray-900 sm:text-3xl">
                        {post.title}
                    </h1>

                    <p className="mb-4 text-base text-gray-500">{post.description}</p>

                    <div className="mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-y border-gray-100 py-2 text-sm text-gray-500">
                        <span>
                            글 <span className="font-medium text-gray-700">키즐리 편집팀</span>
                        </span>
                        <span className="text-gray-300" aria-hidden="true">
                            ·
                        </span>
                        <Link
                            href="/about/editorial"
                            className="inline-flex min-h-11 items-center text-gray-500 underline underline-offset-4 transition-colors hover:text-gray-900"
                        >
                            어떻게 쓰고 검증하나
                        </Link>
                    </div>

                    <div className="prose-sm prose-gray max-w-none">
                        <MDXContent code={post.code} />
                    </div>

                    {post.tags.length > 0 && (
                        <div className="mt-10 flex flex-wrap gap-2">
                            {post.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    )}

                    <div className="mt-8 flex justify-center">
                        <LikeButton uuid={post.uuid} />
                    </div>

                    {/* 쿠팡 파트너스 — 본문을 끊지 않도록 글이 끝난 뒤에 둔다.
                        632 = max-w-2xl(672) − sm:px-5 좌우(40) */}
                    <div className="mt-8 border-t border-gray-100 pt-8">
                        <CoupangBanner desktopWidth={632} />
                    </div>

                    <div className="mt-8 border-t border-gray-100 pt-6">
                        <p className="text-xs leading-relaxed text-gray-400">
                            이 글의 내용은 작성 시점 기준이며, 실제 정책·제도와 다를 수 있습니다.
                            중요한 사항은 관할 기관(주민센터, 보건복지부 등)에 직접 확인하세요.
                        </p>
                    </div>

                    {relatedPosts.length > 0 && (
                        <nav aria-label="함께 읽기" className="mt-8 border-t border-gray-100 pt-6">
                            <h2 className="mb-2 text-lg font-bold text-gray-900">함께 읽기</h2>
                            <ul className="divide-y divide-gray-100">
                                {relatedPosts.map((related) => (
                                    <li key={related.slug}>
                                        <Link
                                            href={`/contents/${related.slug}`}
                                            className="flex min-h-11 items-center py-3 text-sm font-medium text-gray-700 hover:underline"
                                        >
                                            {related.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    )}

                    <div className="mt-6 flex justify-center">
                        <Link
                            href="/contents"
                            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-gray-200 px-5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
                        >
                            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                            목록으로
                        </Link>
                    </div>
                </article>
            </main>

            <Footer />
        </div>
    )
}
