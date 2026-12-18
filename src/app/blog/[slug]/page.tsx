import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ArticleHeader } from "@/components/blog/ArticleHeader";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { TableOfContents } from "@/components/blog/TableOfContents";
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
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <ArticleHeader post={post} trackContext={trackContext} />

        {track && track.posts.length > 1 ? (
          <TrackSyllabus track={track} currentSlug={post.slug} compact />
        ) : null}

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px]">
          <article className="article-prose min-w-0">{content}</article>

          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              {track ? (
                <TrackSyllabus track={track} currentSlug={post.slug} />
              ) : null}
              <TableOfContents headings={post.headings} />
            </div>
          </aside>
        </div>

        {(prevPost || nextPost) && (
          <nav
            aria-label="ধারাবাহিক পাঠ নেভিগেশন"
            className="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
          >
            {prevPost ? (
              <Link
                href={`/blog/${prevPost.slug}`}
                className="group rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-border-strong"
              >
                <span className="inline-flex items-center gap-1 text-xs text-subtle">
                  <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                  আগের পাঠ
                  {prevPost.trackTitle ? ` · ${prevPost.trackTitle}` : ""}
                </span>
                <p className="mt-1 font-medium text-foreground group-hover:text-accent">
                  {prevPost.title}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {nextPost ? (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="group rounded-2xl border border-border bg-surface p-4 text-right transition-colors hover:border-border-strong"
              >
                <span className="inline-flex items-center justify-end gap-1 text-xs text-subtle">
                  পরবর্তী পাঠ
                  {nextPost.trackTitle ? ` · ${nextPost.trackTitle}` : ""}
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
                <p className="mt-1 font-medium text-foreground group-hover:text-accent">
                  {nextPost.title}
                </p>
              </Link>
            ) : (
              <div />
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
