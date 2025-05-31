import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getBlogPostBySlug } from "@/actions/blog-actions";
import { notFound } from "next/navigation";
import FooterSection from "@/components/footerSection";
import NewsLetter from "@/app/_components/news-letter";
import ShareBlogs from "@/app/_components/blogs/share-blogs";

// Generate dynamic metadata for each blog post
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = await getBlogPostBySlug((await params).slug);

  if (!post) {
    return {
      title: "Blog Post Not Found | Perky Beans Cafe Pokhara",
      description:
        "The blog post you are looking for could not be found. Browse our other coffee articles and stories from Pokhara.",
    };
  }

  return {
    title: `${post.title} | Perky Beans Coffee Blog`,
    description: post.blogDescription,
    keywords: [
      ...post.blogTags,
      "coffee blog Nepal",
      "Perky Beans Pokhara",
      post.blogCategory,
    ],
    openGraph: {
      title: post.title,
      description: post.blogDescription,
      type: "article",
      url: `https://www.perkybeanscafe.com/blogs/${post.slug}`,
      images: [
        {
          url: post.blogImageURL || "/placeholder.svg",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      publishedTime: post.createdAt,
      tags: post.blogTags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.blogDescription,
      images: [post.blogImageURL || "/placeholder.svg"],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = await getBlogPostBySlug((await params).slug);

  if (!post) {
    return notFound();
  }

  // Format date for schema
  const formattedDate = new Date(post.createdAt ?? "").toISOString();

  return (
    <main className="min-h-screen bg-white">
      {/* Schema.org ArticleLD+JSON */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://www.perkybeanscafe.com/blogs/${post.slug}`,
            },
            headline: post.title,
            description: post.blogDescription,
            image: post.blogImageURL || "/placeholder.svg",
            author: {
              "@type": "Person",
              name: post.author || "Perky Beans Team",
            },
            publisher: {
              "@type": "Organization",
              name: "Perky Beans Cafe",
              logo: {
                "@type": "ImageObject",
                url: "https://www.perkybeanscafe.com/logo.png",
              },
            },
            datePublished: formattedDate,
            dateModified: formattedDate,
            keywords: post.blogTags.join(", "),
            articleSection: post.blogCategory,
            inLanguage: "en-US",
            isAccessibleForFree: "True",
            speakable: {
              "@type": "SpeakableSpecification",
              cssSelector: ["h1", ".article-content"],
            },
          }),
        }}
      />

      {/* BreadcrumbList Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.perkybeanscafe.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Blog",
                item: "https://www.perkybeanscafe.com/blogs",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: post.title,
                item: `https://www.perkybeanscafe.com/blogs/${post.slug}`,
              },
            ],
          }),
        }}
      />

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
              aria-label="Return to all blog posts"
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
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <time dateTime={formattedDate}>{post.createdAt}</time>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 md:py-16 max-w-7xl">
        <div className="gap-8">
          {/* Main Content */}
          <article className=" bg-white rounded-xl shadow-sm p-6 md:p-10 border border-gray-200 h-fit">
            {/* Mobile sharing options */}
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-200">
              <nav className=" " aria-label="Breadcrumb">
                <div className="container mx-auto ">
                  <ol className="flex items-center flex-wrap text-sm text-gray-600">
                    <li className="flex items-center">
                      <Link
                        href="/"
                        className="hover:text-green-700 transition-colors"
                      >
                        Home
                      </Link>
                      <span className="mx-2">
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </span>
                    </li>
                    <li className="flex items-center">
                      <Link
                        href="/blogs"
                        className="hover:text-green-700 transition-colors"
                      >
                        Blog
                      </Link>
                      <span className="mx-2">
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </span>
                    </li>
                    <li className="text-gray-800 font-medium truncate max-w-[200px] sm:max-w-xs md:max-w-sm">
                      {post.title}
                    </li>
                  </ol>
                </div>
              </nav>
              <ShareBlogs post={post} />
            </div>

            {/* Article content */}
            <div className="prose prose-green max-w-none article-content">
              <div
                dangerouslySetInnerHTML={{
                  __html: post.content
                    .replace(
                      /<h1>/g,
                      '<h1 class="text-3xl font-bold text-gray-900 mt-8 mb-4">'
                    )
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
                    ) // Style first <img> if present
                    .replace(
                      /<img([^>]*)src="([^"]+)"([^>]*)>/i,
                      '<img$1src="$2"$3 class="w-full my-6 rounded-lg max-h-80 object-contain" />'
                    ),
                }}
              />
            </div>
          </article>
        </div>
      </div>
      <FooterSection
        title="Stay Updated with Perky Beans Coffee News"
        description="Join our community and be the first to know about new blog posts,
                     upcoming events, and special promotions at our Pokhara Lakeside cafe."
      >
        <NewsLetter />
      </FooterSection>
    </main>
  );
}
