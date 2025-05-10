"use server";
import { getBlogPosts } from "@/actions/blog-actions";

export default async function Page() {
  const blogs = await getBlogPosts();

  console.log(blogs);
  return <div>bloogs</div>;
}
