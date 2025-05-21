import Image from "next/image";
import Link from "next/link";
import { Calendar, ChevronRight, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import HeroLayout from "@/layouts/heroLayout";
import heroPic from "../../../../public/assets/a.jpg";
import FooterSection from "@/components/footerSection";
import { getBlogPosts } from "@/actions/blog-actions";
import { Separator } from "@/components/ui/separator";

// Popular categories
const categories = [
  "Brewing Techniques",
  "Menu Updates",
  "Bean Origins",
  "Events",
  "Food",
  "Our Team",
  "Coffee Culture",
];

export default async function BlogPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const category =
    typeof searchParams?.category === "string" ? searchParams.category : "";

  const blogs = await getBlogPosts({ category });

  // Helper for building URLs with updated params
  function buildUrl(cat: string) {
    return cat ? `/blogs?category=${encodeURIComponent(cat)}` : "/blogs";
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <HeroLayout
        image={heroPic.src}
        title="Welcome to PerkyBeans Blog"
        description="Your daily dose of coffee culture, brewing tips, and more!"
      />

      <div className="container mx-auto px-4 py-12 max-w-[85rem]">
        <div className="grid grid-cols-1 lg:grid-cols-3  gap-8 ">
          {/* Main Content - Blog Posts */}
          <div className=" order-1 lg:order-none  lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="h-10 w-1.5 bg-green-700 rounded-sm"></div>
              <h2 className="text-2xl font-bold text-gray-900">
                Latest Articles
              </h2>
            </div>

            <div className="space-y-8">
              {blogs.map((post) => (
                <article
                  key={post.id}
                  className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-200 flex flex-col md:flex-row"
                >
                  <div className="relative md:w-1/3 h-48 md:h-auto overflow-hidden">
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
                      {post.title}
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
                        {/* <div className="flex items-center gap-1">
                          <User className="h-4 w-4" />
                          <span>{post.author}</span>
                        </div> */}
                      </div>
                      <Link href={`/blogs/${post.slug}`}>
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
          </div>
          {/* Sidebar */}
          <div className="col-span-full lg:col-span-1 space-y-8 lg:sticky top-24 h-fit">
            {/* Categories */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 ">Categories</h3>
              <Separator className="my-4" />
              <ul className="space-y-2">
                <li>
                  <Link
                    href={buildUrl("")}
                    className={`flex items-center justify-between py-2 px-3 rounded-lg transition-colors ${
                      !category
                        ? "bg-green-50 text-green-700"
                        : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    <span className="flex items-center">
                      <Tag className="h-4 w-4 mr-2 text-green-500" />
                      All Categories
                    </span>
                  </Link>
                </li>
                {categories.map((cat, index) => (
                  <li key={index}>
                    <Link
                      href={buildUrl(cat)}
                      className={`flex items-center justify-between py-2 px-3 rounded-lg transition-colors ${
                        category === cat
                          ? "bg-green-50 text-green-700"
                          : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                      }`}
                    >
                      <span className="flex items-center">
                        <Tag className="h-4 w-4 mr-2 text-green-500" />
                        {cat}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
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
