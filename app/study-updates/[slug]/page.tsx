import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, User, Facebook, Twitter, Linkedin, BookOpen } from "lucide-react"
import {
  getPostBySlug,
  getRecentPosts,
  formatDate,
  getReadTime,
  getAuthorDisplayName,
  stripHtml,
  getFeaturedImageUrl,
  getCategoryName,
} from "@/services/wordpress"

// Get related posts by excluding the current post
async function getRelatedPosts(currentSlug: string) {
  const posts = await getRecentPosts(1, 4)
  return posts.filter((post) => post.slug !== currentSlug).slice(0, 3)
}

export default async function StudyUpdatePage({ params }: { params: { slug: string } }) {
  const [post, relatedPosts] = await Promise.all([getPostBySlug(params.slug), getRelatedPosts(params.slug)])

  return (
    <div className="relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute left-10 top-40 -z-10 h-96 w-96 rounded-full bg-blue-100/30 blur-3xl"></div>
      <div className="absolute bottom-20 right-10 -z-10 h-80 w-80 rounded-full bg-red-50/50 blur-3xl"></div>
      <div className="absolute right-1/4 top-1/3 -z-10 h-64 w-64 rounded-full bg-purple-100/30 blur-xl"></div>

      <div className="container mx-auto px-4 py-16 md:px-6">
        {/* Back button */}
        <Button
          variant="ghost"
          size="sm"
          className="group mb-8 rounded-full text-black transition-colors hover:bg-primary/5 hover:text-primary"
          asChild
        >
          <Link href="/study-updates" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Updates
          </Link>
        </Button>

        {/* Featured Image */}
        <div className="relative mb-8 h-[300px] overflow-hidden rounded-2xl shadow-lg md:h-[400px]">
          <Image
            src={getFeaturedImageUrl(post) || "/placeholder.svg"}
            alt={stripHtml(post.title.rendered)}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
          <div className="absolute bottom-0 left-0 z-10 w-full p-6 md:w-3/4 md:p-8">
            {getCategoryName(post) && (
              <Badge className="mb-4 border-0 bg-primary/90 text-white shadow-sm hover:bg-primary">
                {getCategoryName(post)}
              </Badge>
            )}
            <h1 className="mb-2 text-3xl font-bold text-white md:text-4xl">{stripHtml(post.title.rendered)}</h1>
          </div>
        </div>

        {/* Post Meta */}
        <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            {formatDate(post.date)}
          </div>
          <div className="flex items-center gap-2">
            <User className="h-4 w-4" />
            {getAuthorDisplayName(post)}
          </div>
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            {getReadTime(post.content.rendered)}
          </div>
        </div>

        {/* Article Content */}
        <div className="prose prose-lg mx-auto mb-16 max-w-4xl prose-headings:text-black prose-p:text-gray-700 prose-a:text-primary prose-strong:text-black">
          <div dangerouslySetInnerHTML={{ __html: post.content.rendered }} />
        </div>

        {/* Share Section */}
        <div className="mb-16 flex flex-wrap items-center justify-center gap-4">
          <span className="text-sm font-medium text-gray-600">Share this article:</span>
          <Button variant="ghost" size="sm" className="h-8 w-8 rounded-full p-0 text-blue-600 hover:bg-blue-50">
            <Facebook className="h-4 w-4" />
            <span className="sr-only">Share on Facebook</span>
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 rounded-full p-0 text-sky-500 hover:bg-sky-50">
            <Twitter className="h-4 w-4" />
            <span className="sr-only">Share on Twitter</span>
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 rounded-full p-0 text-blue-700 hover:bg-blue-50">
            <Linkedin className="h-4 w-4" />
            <span className="sr-only">Share on LinkedIn</span>
          </Button>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-8 text-center text-2xl font-bold text-black md:text-3xl">Related Updates</h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((relatedPost) => (
                <Card
                  key={relatedPost.id}
                  className="group relative h-full overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-sm transition-all duration-300 hover:shadow-xl"
                >
                  <Link href={`/study-updates/${relatedPost.slug}`}>
                    <div className="relative h-[200px] overflow-hidden">
                      <Image
                        src={getFeaturedImageUrl(relatedPost) || "/placeholder.svg"}
                        alt={stripHtml(relatedPost.title.rendered)}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

                      {/* Category badge */}
                      {getCategoryName(relatedPost) && (
                        <div className="absolute left-4 top-4">
                          <Badge className="border-0 bg-primary/90 text-white shadow-sm hover:bg-primary">
                            {getCategoryName(relatedPost)}
                          </Badge>
                        </div>
                      )}
                    </div>

                    <CardContent className="p-6">
                      <h3 className="mb-2 line-clamp-2 text-lg font-semibold transition-colors duration-300 group-hover:text-primary">
                        {stripHtml(relatedPost.title.rendered)}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {formatDate(relatedPost.date)}
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          {getAuthorDisplayName(relatedPost)}
                        </div>
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
