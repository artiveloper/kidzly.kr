// Google에 제출할 상세 제외 사이트맵을 하루 단위로 다시 생성한다.
import { buildSitemap } from "@/lib/sitemap"

export const dynamic = "force-static"
export const revalidate = 86400

export async function GET() {
    const entries = await buildSitemap()
    const urls = entries.map(({ url, lastModified }) => {
        const loc = url.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
        const date = lastModified instanceof Date ? lastModified.toISOString() : lastModified
        return `<url><loc>${loc}</loc>${date ? `<lastmod>${date}</lastmod>` : ""}</url>`
    })
    const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls,
        "</urlset>",
    ].join("\n")

    return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } })
}
