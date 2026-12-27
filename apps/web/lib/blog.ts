import { blog, type BlogPost } from '#site/content'

export type { BlogPost }
export type BlogPostMeta = Omit<BlogPost, 'code'>

// Sorted newest-first once at module load — velite resolves the data at build time.
const posts = [...blog].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))

export function getAllPosts(): BlogPostMeta[] {
    return posts.map(({ code: _code, ...meta }) => meta)
}

export function getLatestPosts(count: number): BlogPostMeta[] {
    return getAllPosts().slice(0, count)
}

export function getRelatedPosts(post: BlogPost): BlogPostMeta[] {
    const sharedTags = (candidate: BlogPostMeta) =>
        candidate.tags.filter((tag) => post.tags.includes(tag)).length

    return getAllPosts()
        .filter((candidate) => candidate.slug !== post.slug && candidate.category === post.category)
        .sort((a, b) => sharedTags(b) - sharedTags(a))
        .slice(0, 3)
}

export function getPost(slug: string): BlogPost | null {
    // URLs arrive percent-encoded; macOS filenames are NFD — match velite's NFC slug
    const normalizedSlug = decodeURIComponent(slug).normalize('NFC')
    return posts.find((post) => post.slug === normalizedSlug) ?? null
}
