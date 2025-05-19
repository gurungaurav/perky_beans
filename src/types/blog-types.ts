// Blog type
export interface IBlog {
  id: string;
  title: string;
  content: string;
  author: string;
  pageTitle: string;
  pageDescription: string;
  blogDescription: string;
  metaTitle: string;
  metaDescription: string;
  blogCategory: string;
  readTime: string;
  blogTags: string[];
  schema: {
    "@context": string;
    "@type": string;
    headline: string;
    author: {
      "@type": string;
      name: string;
    };
    description: string;
  };
  metaKeywords: string;
  slug: string;
  blogImageURL?: string;
  createdAt?: string; // ISO date string
}
