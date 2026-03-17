import { getBlogPosts } from 'app/blog/utils'
import { games } from 'app/games/data'

export const baseUrl = 'https://grindingvision.com'
export const dynamic = 'force-static'

export default async function sitemap() {
  let blogs = getBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }))

  let routes = ['', '/blog', '/games', '/privacy-policy'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  let gameRoutes = games.map((g) => ({
    url: `${baseUrl}/games/${g.slug}`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  return [...routes, ...gameRoutes, ...blogs]
}
