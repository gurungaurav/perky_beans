import Image from "next/image";
import Link from "next/link";
import { Calendar, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import HeroLayout from "@/layouts/heroLayout";
import heroPic from "../../../../public/assets/Milkshakes.jpg";
import FooterSection from "@/components/footerSection";
import { getBlogPosts } from "@/actions/blog-actions";
import NewsLetter from "@/app/_components/news-letter";

// Add metadata for better SEO
export const metadata = {
  title:
    "Coffee Blog | Perky Beans Cafe Pokhara - Brewing Tips & Coffee Culture",
  description:
    "Explore coffee culture, brewing techniques, and Nepali coffee insights on the Perky Beans blog. Discover expert tips, behind-the-scenes stories, and updates from our Pokhara lakeside cafe.",
  keywords: [
    "coffee blog Nepal",
    "Perky Beans blog",
    "brewing techniques Nepal",
    "Pokhara cafe blog",
    "specialty coffee articles",
    "coffee culture Nepal",
    "Himalayan coffee insights",
    "Lakeside Pokhara blog",
    "Nepal coffee stories",
    "barista tips Pokhara",
    "coffee brewing guides",
    "Nepali coffee culture",
    "Annapurna coffee experience",
  ],
  openGraph: {
    title:
      "Coffee Blog | Perky Beans Cafe - Stories from Pokhara's Favorite Coffee Shop",
    description:
      "Dive into coffee culture, brewing techniques and stories from Nepal's premier specialty coffee destination in Pokhara.",
    images: [
      {
        url: "/assets/a.jpg",
        width: 1200,
        height: 630,
        alt: "Perky Beans Coffee Blog - Coffee knowledge and culture from Pokhara, Nepal",
      },
    ],
    type: "website",
  },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const rawCategory = (await searchParams)?.category;
  const category =
    typeof rawCategory === "string"
      ? rawCategory
      : Array.isArray(rawCategory)
      ? rawCategory[0]
      : undefined;

  const blogs = await getBlogPosts({ category });

  return (
    <main className="min-h-screen bg-white">
      {/* Schema.org markup for Blog */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            headline: "Perky Beans Coffee Blog",
            description:
              "Your source for coffee culture, brewing techniques, and stories from Pokhara's favorite coffee shop.",
            image: "https://www.perkybeanscafe.com/assets/a.jpg",
            publisher: {
              "@type": "Organization",
              name: "Perky Beans Cafe",
              logo: {
                "@type": "ImageObject",
                url: "https://www.perkybeanscafe.com/logo.png",
              },
            },
            blogPost: blogs.map((post) => ({
              "@type": "BlogPosting",
              headline: post.title,
              description: post.blogDescription,
              image:
                post.blogImageURL ||
                "https://www.perkybeanscafe.com/placeholder.svg",
              datePublished: post.createdAt,
              articleBody: post.blogDescription,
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
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": `https://www.perkybeanscafe.com/blogs/${post.slug}`,
              },
              keywords: post.blogCategory,
            })),
            knowsAbout: [
              "Specialty Coffee",
              "Coffee Brewing",
              "Nepali Coffee",
              "Coffee Culture",
              "Barista Skills",
              "Coffee Roasting",
            ],
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": "https://www.perkybeanscafe.com/blogs",
            },
          }),
        }}
      />

      {/* Hero Section */}
      <HeroLayout
        image={heroPic.src}
        title="The Perky Beans Coffee Blog"
        description="Your daily dose of coffee culture, brewing tips, and stories from our Pokhara lakeside cafe with Annapurna mountain views."
      />

      <div className="container mx-auto px-4 py-12 md:py-16  max-w-7xl min-h-screen">
        <div className="grid grid-cols-1  gap-8 ">
          {/* Main Content - Blog Posts */}
          <div className="">
            <div className="flex items-center gap-2 mb-6">
              <div className="h-10 w-1.5 bg-green-700 rounded-sm"></div>
              <h2 className="text-2xl font-bold text-gray-900">
                {category ? `Articles on ${category}` : "Latest Articles"}
              </h2>
            </div>

            {blogs.length === 0 ? (
              <div className="bg-green-50 rounded-xl p-8 text-center">
                <h3 className="text-xl font-medium text-green-800">
                  No articles found
                </h3>
                <p className="text-green-600 mt-2">
                  We haven&apos;t published any articles in this category yet.
                  Please check back soon or explore other categories.
                </p>
              </div>
            ) : (
              <div className="space-y-8">
                {blogs.map((post) => (
                  <article
                    key={post.id}
                    className="group bg-white rounded-xl md:h-60 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-200 flex flex-col md:flex-row"
                  >
                    <div className="relative  md:w-1/3 h-48 md:h-auto overflow-hidden">
                      <Image
                        src={post.blogImageURL || "/placeholder.svg"}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 md:w-2/3 flex flex-col">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-0.5">
                          {post.blogCategory}
                        </Badge>
                        <span className="text-sm text-gray-600">
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors">
                        <Link
                          href={`/blogs/${post.slug}`}
                          className="hover:underline"
                        >
                          {post.title}
                        </Link>
                      </h3>
                      <p className="text-gray-700 mb-4 flex-grow">
                        {post.blogDescription}
                      </p>
                      <div className="flex justify-between items-center mt-auto">
                        <div className="flex items-center gap-4 text-gray-600 text-sm">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{post.createdAt}</span>
                          </div>
                        </div>
                        <Link
                          href={`/blogs/${post.slug}`}
                          aria-label={`Read more about ${post.title}`}
                        >
                          <Button
                            variant="ghost"
                            className="text-green-600 hover:text-green-800 hover:bg-green-50 p-0 h-auto cursor-pointer"
                          >
                            Read more <ChevronRight className="h-4 w-4 ml-1" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <FooterSection
        title="Stay Updated with Perky Beans Coffee News"
        description="Join our community and be the first to know about new blog posts, upcoming events, and special promotions at our Pokhara Lakeside location."
      >
        <NewsLetter />
      </FooterSection>
    </main>
  );
}
