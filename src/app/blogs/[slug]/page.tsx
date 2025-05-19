import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Share2,
  MessageCircle,
  Heart,
  Bookmark,
  ArrowLeft,
  Coffee,
} from "lucide-react";
import { Button } from "@/components/ui/button";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getBlogPostBySlug, getRelatedBlogs } from "@/actions/blog-actions";
import { notFound } from "next/navigation";
import FooterSection from "@/components/footerSection";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = await getBlogPostBySlug((await params).slug);

  if (!post) {
    return notFound();
  }

  const relatedBlogs = await getRelatedBlogs(post.slug);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] min-h-[400px]">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10"></div>
        <Image
          src={post.blogImageURL || "/placeholder.svg"}
          alt={post.title}
          fill
          priority
          className="object-cover"
        />

        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-20">
          <div className="container mx-auto">
            <Link
              href="/blogs"
              className="inline-flex items-center text-white/90 hover:text-white mb-4 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to all articles
            </Link>
            <div className="flex items-center gap-2 mb-3">
              <Badge className="bg-green-700 hover:bg-green-800 text-white px-3 py-1">
                {post.blogCategory}
              </Badge>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 max-w-4xl">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white/90 text-sm">
              {/* <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8 border-2 border-white/20">
                  <AvatarImage src={post.author.image || "/placeholder.svg"} alt={post.author.name} />
                  <AvatarFallback className="bg-green-700 text-white">{post.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{post.author.name}</span>
              </div> */}
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{post.createdAt}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <article className="lg:col-span-9 bg-white rounded-xl shadow-sm p-6 md:p-10 border border-gray-200 h-fit">
            {/* Mobile sharing options */}
            <div className="flex  items-center justify-between mb-6 pb-6 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                  <Heart className="h-4 w-4 text-gray-600" />
                </div>
                <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                  <Bookmark className="h-4 w-4 text-gray-600" />
                </div>
                <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                  <MessageCircle className="h-4 w-4 text-gray-600" />
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="text-gray-700 border-gray-200"
              >
                <Share2 className="h-4 w-4 mr-2" /> Share
              </Button>
            </div>

            {/* Article content */}
            <div className="prose prose-green max-w-none">
              <div
                dangerouslySetInnerHTML={{
                  __html: post.content
                    .replace(
                      /<h2>/g,
                      '<h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">'
                    )
                    .replace(
                      /<p class="lead">/g,
                      '<p class="text-lg text-gray-700 mb-6">'
                    )
                    .replace(
                      /<p>/g,
                      '<p class="text-gray-700 mb-4 leading-relaxed">'
                    )
                    .replace(
                      /<ul>/g,
                      '<ul class="list-disc pl-6 mb-6 text-gray-700 space-y-2">'
                    )
                    .replace(
                      /<ol>/g,
                      '<ol class="list-decimal pl-6 mb-6 text-gray-700 space-y-2">'
                    )
                    .replace(
                      /<blockquote>/g,
                      '<blockquote class="border-l-4 border-green-500 pl-4 py-2 my-6 text-lg italic text-gray-700 bg-gray-50 rounded-r-lg">'
                    ),
                }}
              />
            </div>

            {/* Tags */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-gray-700 font-medium">Tags:</span>
                {post.blogTags.map((tag, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </article>

          {/* Sidebar - Related Posts */}
          <div className="lg:col-span-3 space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-6 w-1.5 bg-green-600 rounded-full"></div>
                <h3 className="text-lg font-bold text-gray-900">
                  Related Articles
                </h3>
              </div>

              <div className="">
                {relatedBlogs.map((relatedPost) => (
                  <div key={relatedPost.id} className="group">
                    <div className="relative h-40 rounded-lg overflow-hidden mb-3">
                      <Image
                        src={relatedPost.blogImageURL || "/placeholder.svg"}
                        alt={relatedPost.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <Badge className="mb-2 bg-gray-100 hover:bg-gray-200 text-gray-800">
                      {relatedPost.blogCategory}
                    </Badge>
                    <h4 className="font-medium text-gray-900 group-hover:text-green-700 transition-colors">
                      {relatedPost.title}
                    </h4>
                    <div className="flex items-center gap-2 text-gray-600 text-xs mt-2">
                      <Calendar className="h-3 w-3" />
                      <span>{relatedPost.createdAt}</span>
                    </div>
                    <Separator className="my-6" />
                  </div>
                ))}
              </div>
            </div>

            {/* Tags cloud */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-6 w-1.5 bg-green-600 rounded-full"></div>
                <h3 className="text-lg font-bold text-gray-900">
                  Popular Tags
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  "Coffee Brewing",
                  "Pour-Over",
                  "Espresso",
                  "Latte Art",
                  "Coffee Beans",
                  "Cafe Culture",
                  "Barista Tips",
                  "Coffee Recipes",
                  "Equipment",
                  "Coffee History",
                  "Specialty Coffee",
                  "Brewing Guides",
                ].map((tag, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Visit cafe CTA */}
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 text-center">
              <Coffee className="h-8 w-8 text-green-700 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Visit PerkyBeans
              </h3>
              <p className="text-gray-700 text-sm mb-4">
                Come experience our coffee in person! Try our pour-over bar and
                chat with our expert baristas.
              </p>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                Find Our Location
              </Button>
            </div>
          </div>
        </div>
      </div>
      <FooterSection
        title="Stay Updated with PerkyBeans"
        description=" Join our community and be the first to know about new blog posts,
                            upcoming events, and special promotions."
      >
        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Your email address"
            className="px-4 py-3 rounded-md flex-1 text-black bg-white"
            required
          />
          <Button className=" px-8 py-6 text-base">Subscribe</Button>
        </form>
      </FooterSection>
    </main>
  );
}
