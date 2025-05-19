import { IBlog } from "@/types/blog-types";
import fs from "fs/promises";
import path from "path";

export interface BlogQueryOptions {
  // page?: number;
  // pageSize?: number;
  // search?: string;
  category?: string;
}

export interface BlogQueryResult {
  blogs: IBlog[];
  total: number;
  totalPages: number;
  currentPage: number;
}

export async function getBlogPosts(
  options: BlogQueryOptions = {}
): Promise<IBlog[]> {
  const filePath = path.join(process.cwd(), "docs", "blogs.json");
  const fileContents = await fs.readFile(filePath, "utf-8");
  let blogs: IBlog[] = JSON.parse(fileContents);

  // Filter by search
  // if (options.search) {
  //   const q = options.search.toLowerCase();
  //   blogs = blogs.filter(
  //     (blog) =>
  //       blog.title.toLowerCase().includes(q) ||
  //       blog.blogDescription.toLowerCase().includes(q) ||
  //       blog.content.toLowerCase().includes(q) ||
  //       (blog.author && blog.author.toLowerCase().includes(q))
  //   );
  // }

  // Pagination
  // const pageSize = options.pageSize ?? 5;
  // const page = options.page ?? 1;
  // const total = blogs.length;
  // const totalPages = Math.ceil(total / pageSize);
  // const paginatedBlogs = blogs.slice((page - 1) * pageSize, page * pageSize);

  // Filter by category
  if (options.category) {
    blogs = blogs.filter(
      (blog) =>
        blog.blogCategory.toLowerCase() === options.category!.toLowerCase()
    );
  }

  return blogs;
}

export async function getBlogPostBySlug(slug: string): Promise<IBlog | null> {
  const filePath = path.join(process.cwd(), "docs", "blogs.json");
  const fileContents = await fs.readFile(filePath, "utf-8");
  const blogs: IBlog[] = JSON.parse(fileContents);
  return blogs.find((blog) => blog.slug === slug) || null;
}

//generate random blogs each time and exclude the blog that is being viewed
export async function getRelatedBlogs(
  slug: string,
  count: number = 3
): Promise<IBlog[]> {
  const filePath = path.join(process.cwd(), "docs", "blogs.json");
  const fileContents = await fs.readFile(filePath, "utf-8");
  const blogs: IBlog[] = JSON.parse(fileContents);
  const filteredBlogs = blogs.filter((blog) => blog.slug !== slug);
  const shuffledBlogs = filteredBlogs.sort(() => Math.random() - 0.5);
  return shuffledBlogs.slice(0, count);
}
