// src/actions/blog-actions.ts
import { IBlogs } from "@/types/blog-types";
import fs from "fs/promises";
import path from "path";

export async function getBlogPosts(): Promise<IBlogs[]> {
  const filePath = path.join(process.cwd(), "docs", "blogs.json");
  const fileContents = await fs.readFile(filePath, "utf-8");
  const blogs: IBlogs[] = JSON.parse(fileContents);
  return blogs;
}
