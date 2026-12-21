import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ArticleHeader } from "@/components/blog/ArticleHeader";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { TrackSyllabus } from "@/components/blog/TrackSyllabus";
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
  const { prevPost, nextPost, track } = trackContext;

  return (
    <>
      <ReadingProgress />
      <div className="mx-auto max-w-5xl px-3.5 py-7 sm:px-6 sm:py-14">
        <ArticleHeader post={post} trackContext={trackContext} />

        {track && track.posts.length > 1 ? (
          <TrackSyllabus track={track} currentSlug={post.slug} />
        ) : null}

        <article className="article-prose min-w-0">{content}</article>

        {(prevPost || nextPost) && (
          <nav
            aria-label="ধারাবাহিক পাঠ নেভিগেশন"
            className="mt-12 grid gap-3 border-t border-border pt-7 sm:mt-16 sm:grid-cols-2 sm:gap-4 sm:pt-8"
          >
            {prevPost ? (
              <Link
                href={`/blog/${prevPost.slug}`}
                className="group rounded-2xl border border-border bg-surface p-3.5 transition-colors hover:border-border-strong sm:p-4"
              >
                <span className="inline-flex items-center gap-1 text-xs text-subtle">
                  <ArrowLeft className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    আগের পাঠ
                    {prevPost.trackTitle ? ` · ${prevPost.trackTitle}` : ""}
                  </span>
                </span>
                <p className="mt-1 text-sm font-medium text-foreground group-hover:text-accent sm:text-base">
                  {prevPost.title}
                </p>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextPost ? (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="group rounded-2xl border border-border bg-surface p-3.5 text-left transition-colors hover:border-border-strong sm:p-4 sm:text-right"
              >
                <span className="inline-flex items-center gap-1 text-xs text-subtle sm:justify-end">
                  <span className="truncate">
                    পরবর্তী পাঠ
                    {nextPost.trackTitle ? ` · ${nextPost.trackTitle}` : ""}
                  </span>
                  <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                </span>
                <p className="mt-1 text-sm font-medium text-foreground group-hover:text-accent sm:text-base">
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
        <div className="mx-auto max-w-5xl px-4 py-14 text-xs text-muted sm:px-6">
          পাঠ ও সিমুলেশন লোড হচ্ছে...
        </div>
      }
    >
      <PostContent params={props.params} />
    </Suspense>
  );
}
