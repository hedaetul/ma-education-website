import { notFound } from "next/navigation"

const WP_API_URL = "https://blog.maeducationglobal.com/wp-json/wp/v2"

export interface WPPost {
  id: number
  slug: string
  title: {
    rendered: string
  }
  excerpt: {
    rendered: string
  }
  content: {
    rendered: string
  }
  date: string
  modified: string
  author: number
  featured_media: number
  categories: number[]
  _embedded?: {
    author?: Array<{
      id: number
      name: string
      slug: string
      avatar_urls?: {
        [key: string]: string
      }
    }>
    "wp:featuredmedia"?: Array<{
      id: number
      source_url: string
      alt_text: string
      media_details?: {
        width: number
        height: number
      }
    }>
    "wp:term"?: Array<
      Array<{
        id: number
        name: string
        slug: string
      }>
    >
  }
}

export interface WPCategory {
  id: number
  name: string
  slug: string
  count: number
}

export async function getRecentPosts(page = 1, perPage = 9): Promise<WPPost[]> {
  try {
    console.log(`Fetching posts from: ${WP_API_URL}/posts?_embed&page=${page}&per_page=${perPage}`)

    const response = await fetch(
      `${WP_API_URL}/posts?_embed&page=${page}&per_page=${perPage}&status=publish&orderby=date&order=desc`,
      {
        next: { revalidate: 60 }, // Revalidate every minute for testing
        headers: {
          "Content-Type": "application/json",
        },
      },
    )

    if (!response.ok) {
      console.error(`Failed to fetch posts: ${response.status} ${response.statusText}`)
      return []
    }

    const posts = await response.json()
    console.log(`Successfully fetched ${posts.length} posts`)
    return posts
  } catch (error) {
    console.error("Error fetching posts:", error)
    return []
  }
}

export async function getPostBySlug(slug: string): Promise<WPPost> {
  try {
    console.log(`Fetching post by slug: ${slug}`)

    const response = await fetch(`${WP_API_URL}/posts?slug=${slug}&_embed`, {
      next: { revalidate: 60 },
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      console.error(`Failed to fetch post: ${response.status} ${response.statusText}`)
      notFound()
    }

    const posts = await response.json()

    if (!posts || posts.length === 0) {
      console.error(`No post found with slug: ${slug}`)
      notFound()
    }

    console.log(`Successfully fetched post: ${posts[0].title.rendered}`)
    return posts[0]
  } catch (error) {
    console.error("Error fetching post by slug:", error)
    notFound()
  }
}

export async function getCategories(): Promise<WPCategory[]> {
  try {
    console.log(`Fetching categories from: ${WP_API_URL}/categories`)

    const response = await fetch(`${WP_API_URL}/categories?per_page=100`, {
      next: { revalidate: 3600 },
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      console.error(`Failed to fetch categories: ${response.status} ${response.statusText}`)
      return []
    }

    const categories = await response.json()
    console.log(`Successfully fetched ${categories.length} categories`)
    return categories
  } catch (error) {
    console.error("Error fetching categories:", error)
    return []
  }
}

export async function getPostsByCategorySlug(
  slug: string,
  page = 1,
  perPage = 9,
): Promise<WPPost[]> {
  try {
    console.log(`Fetching category by slug: ${slug}`)

    const categoryResponse = await fetch(`${WP_API_URL}/categories?slug=${slug}`, {
      next: { revalidate: 3600 },
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!categoryResponse.ok) {
      console.error(
        `Failed to fetch category ${slug}: ${categoryResponse.status} ${categoryResponse.statusText}`,
      )
      return []
    }

    const categories = await categoryResponse.json()
    const categoryId = categories?.[0]?.id

    if (!categoryId) {
      console.warn(`No category found for slug: ${slug}`)
      return []
    }

    console.log(
      `Fetching posts for category ${slug} (ID ${categoryId}) from: ${WP_API_URL}/posts?_embed&page=${page}&per_page=${perPage}&categories=${categoryId}`,
    )

    const postsResponse = await fetch(
      `${WP_API_URL}/posts?_embed&page=${page}&per_page=${perPage}&status=publish&orderby=date&order=desc&categories=${categoryId}`,
      {
        next: { revalidate: 300 },
        headers: {
          "Content-Type": "application/json",
        },
      },
    )

    if (!postsResponse.ok) {
      console.error(
        `Failed to fetch posts for category ${slug}: ${postsResponse.status} ${postsResponse.statusText}`,
      )
      return []
    }

    const posts = await postsResponse.json()
    console.log(`Successfully fetched ${posts.length} posts for category ${slug}`)

    return posts
  } catch (error) {
    console.error(`Error fetching posts for category ${slug}:`, error)
    return []
  }
}

// Helper function to format WordPress date
export function formatDate(date: string): string {
  try {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  } catch (error) {
    return date
  }
}

// Helper function to strip HTML tags and decode entities
export function stripHtml(html: string): string {
  if (!html) return ""

  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&hellip;/g, "...")
    .trim()
}

// Helper function to get estimated read time
export function getReadTime(content: string): string {
  try {
    const wordsPerMinute = 200
    const text = stripHtml(content)
    const words = text.split(/\s+/).filter((word) => word.length > 0).length
    const minutes = Math.ceil(words / wordsPerMinute)
    return `${minutes} min read`
  } catch (error) {
    return "5 min read"
  }
}

// Helper function to get author display name
export function getAuthorDisplayName(post: WPPost): string {
  try {
    if (post._embedded?.author?.[0]?.name) {
      return post._embedded.author[0].name
    }
    return "MA Education"
  } catch (error) {
    return "MA Education"
  }
}

// Helper function to get featured image URL
export function getFeaturedImageUrl(post: WPPost): string {
  try {
    const featuredImage = post._embedded?.["wp:featuredmedia"]?.[0]
    if (featuredImage?.source_url) {
      return featuredImage.source_url
    }
    return "/placeholder.svg?height=400&width=600"
  } catch (error) {
    return "/placeholder.svg?height=400&width=600"
  }
}

// Helper function to get category name
export function getCategoryName(post: WPPost): string | null {
  try {
    const category = post._embedded?.["wp:term"]?.[0]?.[0]
    return category?.name || null
  } catch (error) {
    return null
  }
}
