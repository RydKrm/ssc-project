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
    <div className="min-w-0">
      <header className="rounded-3xl border border-border bg-surface p-6 shadow-xs sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          পাঠ সংগ্রহ
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          SSC ও HSC বিজ্ঞান পাঠসমূহ
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          মোট {toBanglaDigits(posts.length)}টি প্রকাশিত পাঠ। বাম পাশের ড্রপডাউন
          থেকে বিষয় ও অধ্যায় বেছে নিয়ে সরাসরি যেকোনো পাঠে যান, অথবা নিচে খুঁজুন।
        </p>
      </header>

      <BlogExplorer posts={posts} categories={categories} pageSize={24} />
    </div>
  );
}
