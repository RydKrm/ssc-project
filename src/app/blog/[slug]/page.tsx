import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ArticleHeader } from "@/components/blog/ArticleHeader";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { siteConfig } from "@/config/site";
import { renderPostMDX } from "@/lib/mdx";
import { getAllPosts, getPostBySlug, getTrackContext } from "@/lib/posts";

export function generateStaticParams() {
  return getAllPosts()
    .slice(0, 100)
    .map((post) => ({
      slug: post.slug,
    }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "পাঠ পাওয়া যায়নি",
    };
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [siteConfig.author.name],
      tags: post.tags,
      images: post.image ? [{ url: post.image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: post.image ? [post.image] : undefined,
    },
  };
}

async function PostContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const content = await renderPostMDX(post.content);
  const trackContext = getTrackContext(post);
  const { prevPost, nextPost } = trackContext;

  return (
    <>
      <ReadingProgress />
      <div className="min-w-0">
        <div className="rounded-3xl border border-border/80 bg-surface px-4 py-6 shadow-xs sm:px-8 sm:py-10 lg:px-10">
          <ArticleHeader post={post} trackContext={trackContext} />

          <article className="article-prose min-w-0">{content}</article>
        </div>

        {(prevPost || nextPost) && (
          <nav
            aria-label="ধারাবাহিক পাঠ নেভিগেশন"
            className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4"
          >
            {prevPost ? (
              <Link
                href={`/blog/${prevPost.slug}`}
                className="group rounded-2xl border border-border bg-surface p-4 transition-all hover:-translate-y-0.5 hover:border-border-strong hover:shadow-xs sm:p-5"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    আগের পাঠ
                    {prevPost.trackTitle ? ` · ${prevPost.trackTitle}` : ""}
                  </span>
                </span>
                <p className="mt-1.5 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-accent sm:text-[15px]">
                  {prevPost.title}
                </p>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextPost ? (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="group rounded-2xl border border-border bg-surface p-4 text-left transition-all hover:-translate-y-0.5 hover:border-border-strong hover:shadow-xs sm:p-5 sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-subtle sm:justify-end">
                  <span className="truncate">
                    পরবর্তী পাঠ
                    {nextPost.trackTitle ? ` · ${nextPost.trackTitle}` : ""}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </span>
                <p className="mt-1.5 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-accent sm:text-[15px]">
                  {nextPost.title}
                </p>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
          </nav>
        )}
      </div>
    </>
  );
}

export default function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  return (
    <Suspense
      fallback={
        <div className="rounded-3xl border border-border/80 bg-surface px-4 py-12 text-xs text-muted sm:px-8">
          পাঠ ও সিমুলেশন লোড হচ্ছে...
        </div>
      }
    >
      <PostContent params={props.params} />
    </Suspense>
  );
}
