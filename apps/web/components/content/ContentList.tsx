'use client'

import { useMemo } from 'react'
import { useQueryState, parseAsString } from 'nuqs'
import type { BlogPostMeta } from '@/lib/blog'
import ContentListCards from './ContentListCards'
import FilterChip from '@/components/common/FilterChip'

type Props = {
    posts: BlogPostMeta[]
}

export default function ContentList({ posts }: Props) {
    const [category, setCategory] = useQueryState('category', parseAsString.withOptions({ history: 'push' }))

    const categories = useMemo(
        () => Array.from(new Set(posts.map((post) => post.category))),
        [posts],
    )

    const filteredPosts = category ? posts.filter((post) => post.category === category) : posts

    return (
        <div>
            {categories.length > 1 && (
                <div className="flex gap-2 flex-nowrap overflow-x-auto scrollbar-none sm:flex-wrap sm:overflow-visible py-2 -mx-4 px-4 sm:mx-0 sm:px-0 mb-2">
                    <FilterChip size="lg" active={category === null} onClick={() => setCategory(null)}>
                        전체
                    </FilterChip>
                    {categories.map((name) => (
                        <FilterChip key={name} size="lg" active={category === name} onClick={() => setCategory(name)}>
                            {name}
                        </FilterChip>
                    ))}
                </div>
            )}

            <ContentListCards posts={filteredPosts} filtered={filteredPosts.length < posts.length} />
        </div>
    )
}
