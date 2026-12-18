import type { Metadata } from "next";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { getAllCategories, getAllPosts } from "@/lib/posts";
import { toBanglaDigits } from "@/lib/utils";

export const metadata: Metadata = {
  title: "পাঠসমূহ",
  description:
    "SSC ও HSC পদার্থবিজ্ঞান, রসায়ন, উচ্চতর গণিত ও জীববিজ্ঞানের অ্যানিমেটেড পাঠ ও ইন্টারেক্টিভ সিমুলেশনের পূর্ণ তালিকা।",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <header className="border-b border-border pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          পাঠ সংগ্রহ
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          SSC ও HSC বিজ্ঞান পাঠসমূহ
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted">
          মোট {toBanglaDigits(posts.length)}টি প্রকাশিত পাঠ। শ্রেণি (SSC / HSC)
          অথবা বিষয় অনুযায়ী ফিল্টার করে প্রতিটি অধ্যায় অ্যানিমেশন ও
          সিমুলেশনসহ পড়ুন।
        </p>
      </header>

      <BlogExplorer posts={posts} categories={categories} pageSize={24} />
    </div>
  );
}
