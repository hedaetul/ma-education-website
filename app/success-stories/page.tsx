import { Award, GraduationCap, Star, TrendingUp, Users } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  formatDate,
  getAuthorDisplayName,
  getFeaturedImageUrl,
  getPostsByCategorySlug,
  stripHtml,
} from "@/services/wordpress"

const SUCCESS_STORIES_CATEGORY_SLUG = "success-stories"

export const metadata: Metadata = {
  title: "Success Stories | MA Education",
  description:
    "Read inspiring success stories from students who achieved their dreams of studying abroad with MA Education's guidance and support.",
}

export default async function SuccessStoriesPage() {
  const successStories = await getPostsByCategorySlug(SUCCESS_STORIES_CATEGORY_SLUG, 1, 6)
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-red-50/30 to-white py-20 md:py-32">
        {/* Background decorative elements */}
        <div className="absolute left-0 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-3xl"></div>
        <div className="absolute bottom-0 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-gradient-to-tl from-red-100/40 to-transparent blur-3xl"></div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-6 py-2.5 text-sm font-semibold text-primary shadow-sm backdrop-blur-sm">
              <Award className="h-4 w-4" />
              Success Stories
            </div>
            <h1 className="mb-6 text-4xl font-bold leading-tight text-black md:text-5xl lg:text-6xl">
              Students Who Achieved <br />
              <span className="bg-gradient-to-r from-primary to-red-600 bg-clip-text text-transparent">
                Their Dreams
              </span>
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-600 md:text-xl">
              Real stories from students who successfully pursued their international education goals with our guidance
              and support
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative overflow-hidden border-y bg-white py-16">
        {/* Light shining effect */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"></div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
            <div className="group text-center transition-all duration-300 hover:scale-105">
              <div className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-red-50 text-primary transition-all duration-300 group-hover:from-primary group-hover:to-red-600 group-hover:text-white">
                <Users className="h-8 w-8" />
              </div>
              <div className="mb-2 text-3xl font-bold text-black md:text-4xl">5000+</div>
              <div className="text-sm font-medium text-gray-600 md:text-base">Students Placed</div>
            </div>
            <div className="group text-center transition-all duration-300 hover:scale-105">
              <div className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-red-50 text-primary transition-all duration-300 group-hover:from-primary group-hover:to-red-600 group-hover:text-white">
                <TrendingUp className="h-8 w-8" />
              </div>
              <div className="mb-2 text-3xl font-bold text-black md:text-4xl">95%</div>
              <div className="text-sm font-medium text-gray-600 md:text-base">Visa Success Rate</div>
            </div>
            <div className="group text-center transition-all duration-300 hover:scale-105">
              <div className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-red-50 text-primary transition-all duration-300 group-hover:from-primary group-hover:to-red-600 group-hover:text-white">
                <GraduationCap className="h-8 w-8" />
              </div>
              <div className="mb-2 text-3xl font-bold text-black md:text-4xl">500+</div>
              <div className="text-sm font-medium text-gray-600 md:text-base">Partner Universities</div>
            </div>
            <div className="group text-center transition-all duration-300 hover:scale-105">
              <div className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-red-50 text-primary transition-all duration-300 group-hover:from-primary group-hover:to-red-600 group-hover:text-white">
                <Award className="h-8 w-8" />
              </div>
              <div className="mb-2 text-3xl font-bold text-black md:text-4xl">15+</div>
              <div className="text-sm font-medium text-gray-600 md:text-base">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories Grid */}
      <section className="relative overflow-hidden py-20">
        {/* Background decorative elements */}
        <div className="absolute right-0 top-1/4 -z-10 h-[300px] w-[300px] rounded-full bg-gradient-to-br from-primary/10 to-transparent blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 -z-10 h-[300px] w-[300px] rounded-full bg-gradient-to-tl from-red-100/30 to-transparent blur-3xl"></div>

        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-16 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-6 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur-sm">
              <Star className="h-4 w-4 fill-primary" />
              Featured Stories
            </div>
            <h2 className="mb-4 text-3xl font-bold text-black md:text-4xl">
              Inspiring Journeys from Bangladesh to the World
            </h2>
            <p className="mx-auto max-w-2xl text-gray-600">
              Discover how our students transformed their dreams into reality with expert guidance and unwavering
              support
            </p>
          </div>

          {successStories.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {successStories.map((story) => {
                const title = stripHtml(story.title.rendered)
                const summary =
                  stripHtml(story.excerpt?.rendered || story.content?.rendered || "") ||
                  "Read how this student achieved their international education goals with MA Education."
                const author = getAuthorDisplayName(story)
                const publishDate = formatDate(story.date)

                return (
                  <Card
                    key={story.id}
                    className="group overflow-hidden border-0 bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                  >
                    <CardContent className="p-0">
                      <div className="relative bg-gradient-to-br from-primary/5 to-red-50/50 p-6">
                        <div className="mb-4 flex items-start justify-between">
                          <Avatar className="h-20 w-20 border-4 border-white shadow-lg ring-2 ring-primary/10">
                            <AvatarImage src={getFeaturedImageUrl(story)} alt={title} />
                            <AvatarFallback className="bg-gradient-to-br from-primary to-red-600 text-xl font-bold text-white">
                              {title.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-gray-600 shadow-sm">
                            <Star className="h-3.5 w-3.5 text-yellow-500" />
                            Success Story
                          </div>
                        </div>
                        <div>
                          <h3 className="mb-1 text-xl font-bold text-black">{title}</h3>
                          <p className="text-sm font-medium text-gray-600">{publishDate}</p>
                        </div>
                      </div>

                      <div className="space-y-4 p-6">
                        <p className="text-sm leading-relaxed text-gray-700 line-clamp-5">{summary}</p>
                        <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 p-4">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-emerald-600 shadow-md">
                            <Award className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="text-xs font-medium text-gray-600">Shared By</div>
                            <div className="text-sm font-semibold text-green-700">{author}</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          ) : (
            <div className="rounded-2xl bg-white/80 px-8 py-16 text-center shadow-lg backdrop-blur-sm">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                <Award className="h-10 w-10 text-primary" />
              </div>
              <h3 className="mb-2 text-2xl font-bold text-black">No Success Stories Yet</h3>
              <p className="text-lg text-gray-600">
                Our recent success stories from WordPress will appear here automatically once published.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-red-600 to-primary py-20">
        {/* Light shining effect */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        <div className="absolute left-0 top-0 -z-10 h-full w-1/3 bg-gradient-to-r from-white/10 to-transparent"></div>
        <div className="absolute bottom-0 right-0 -z-10 h-full w-1/3 bg-gradient-to-l from-white/10 to-transparent"></div>

        <div className="container relative z-10 mx-auto px-4 text-center md:px-6">
          <div className="mx-auto max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2 text-sm font-semibold text-white backdrop-blur-sm">
              <Award className="h-4 w-4" />
              Join Our Success Stories
            </div>
            <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl lg:text-5xl">
              Ready to Write Your Success Story?
            </h2>
            <p className="mb-10 text-lg text-white/90 md:text-xl">
              Join thousands of students who have achieved their dreams of studying abroad with expert guidance from MA
              Education
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="rounded-xl bg-white px-8 py-6 text-base font-semibold text-primary shadow-xl transition-all hover:scale-105 hover:bg-gray-100"
                asChild
              >
                <Link href="/contact">Start Your Journey</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-xl border-2 border-white bg-transparent px-8 py-6 text-base font-semibold text-white shadow-xl transition-all hover:scale-105 hover:bg-white/10"
                asChild
              >
                <Link href="/services">Explore Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
