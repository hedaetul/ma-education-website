import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  formatDate,
  getAuthorDisplayName,
  getCategories,
  getCategoryName,
  getFeaturedImageUrl,
  getReadTime,
  getRecentPosts,
  stripHtml,
} from "@/services/wordpress";
import { BookOpen, Calendar, Search, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Study Updates & News | MA Education",
  description:
    "Stay informed with the latest news, tips, and insights about studying abroad.",
};

export default async function StudyUpdatesPage() {
  // Fetch posts and categories
  const [posts, categories] = await Promise.all([
    getRecentPosts(1, 9),
    getCategories(),
  ]);

  // Get featured post (first post) if available
  const featuredPost = posts.length > 0 ? posts[0] : null;
  const remainingPosts = posts.slice(1);

  return (
    <div className="relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute left-10 top-40 -z-10 h-96 w-96 rounded-full bg-blue-100/30 blur-3xl"></div>
      <div className="absolute bottom-20 right-10 -z-10 h-80 w-80 rounded-full bg-red-50/50 blur-3xl"></div>
      <div className="absolute right-1/4 top-1/3 -z-10 h-64 w-64 rounded-full bg-purple-100/30 blur-xl"></div>

      <div className="container mx-auto px-4 py-16 md:px-6">
        {/* Hero Section */}
        <div className="mb-12 space-y-4 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary"></span>
            Knowledge Center
          </div>
          <h1 className="text-4xl font-bold text-black md:text-5xl">
            Study Updates & News
          </h1>
          <p className="mx-auto max-w-3xl text-xl text-gray-700">
            Stay informed with the latest news, tips, and insights about
            studying abroad to make your educational journey successful.
          </p>
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <div className="mb-16">
            <Card className="group relative overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
              <Link href={`/study-updates/${featuredPost.slug}`}>
                <div className="relative h-[400px] overflow-hidden md:h-[500px]">
                  <Image
                    src={
                      getFeaturedImageUrl(featuredPost) || "/placeholder.svg"
                    }
                    alt={stripHtml(featuredPost.title.rendered)}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 w-full p-6 md:w-3/4 md:p-8">
                    {getCategoryName(featuredPost) && (
                      <Badge className="mb-4 border-0 bg-primary/90 text-white shadow-sm hover:bg-primary">
                        {getCategoryName(featuredPost)}
                      </Badge>
                    )}
                    <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
                      {stripHtml(featuredPost.title.rendered)}
                    </h2>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-white/90">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {formatDate(featuredPost.date)}
                      </div>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {getAuthorDisplayName(featuredPost)}
                      </div>
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4" />
                        {getReadTime(featuredPost.content.rendered)}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </Card>
          </div>
        )}

        {/* Search and Categories */}
        {categories.length > 0 && (
          <div className="mb-12 grid gap-8 md:grid-cols-[2fr,1fr]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
              <Input
                type="search"
                placeholder="Search articles..."
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.slice(0, 5).map((category) => (
                <Badge
                  key={category.id}
                  variant="secondary"
                  className="cursor-pointer transition-colors hover:bg-primary hover:text-white"
                >
                  {category.name}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Blog Posts Grid */}
        {remainingPosts.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {remainingPosts.map((post) => (
              <Card
                key={post.id}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-sm transition-all duration-300 hover:shadow-xl"
              >
                <Link href={`/study-updates/${post.slug}`}>
                  <div className="relative h-[200px] overflow-hidden">
                    <Image
                      src={getFeaturedImageUrl(post) || "/placeholder.svg"}
                      alt={stripHtml(post.title.rendered)}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

                    {/* Category badge */}
                    {getCategoryName(post) && (
                      <div className="absolute left-4 top-4">
                        <Badge className="border-0 bg-primary/90 text-white shadow-sm hover:bg-primary">
                          {getCategoryName(post)}
                        </Badge>
                      </div>
                    )}
                  </div>

                  <CardHeader className="pb-2">
                    <CardTitle className="line-clamp-2 transition-colors duration-300 group-hover:text-primary">
                      {stripHtml(post.title.rendered)}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="flex-grow">
                    <p className="line-clamp-3 text-gray-700">
                      {stripHtml(post.excerpt.rendered)}
                    </p>
                  </CardContent>

                  <CardFooter className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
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
                  </CardFooter>
                </Link>
              </Card>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="rounded-2xl bg-white/80 px-8 py-16 text-center shadow-lg backdrop-blur-sm">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <BookOpen className="h-10 w-10 text-primary" />
            </div>
            <h3 className="mb-2 text-2xl font-bold text-black">
              No Posts Available
            </h3>
            <p className="text-lg text-gray-600">
              Check back soon for the latest study updates and news!
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
