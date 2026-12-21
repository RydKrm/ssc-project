import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Clock,
  GraduationCap,
  ListOrdered,
  PlayCircle,
} from "lucide-react";
import type { PostSummary, TrackContext } from "@/lib/posts";
import { formatDate, toBanglaDigits } from "@/lib/utils";

interface ArticleHeaderProps {
  post: PostSummary;
  trackContext?: TrackContext;
}

export function ArticleHeader({ post, trackContext }: ArticleHeaderProps) {
  const hasTrack =
    trackContext?.track && trackContext.totalInTrack > 0;

  return (
    <header className="mb-6 border-b border-border pb-6 sm:mb-10 sm:pb-8">
      <div className="mb-4 sm:mb-6">
        <Link
          href={`/categories/${post.categorySlug}`}
          className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {post.categoryName} অধ্যায়ে ফিরে যান
        </Link>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs">
        <Link
          href={`/categories/${post.categorySlug}`}
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1 font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: post.categoryAccent }}
            aria-hidden="true"
          />
          {post.categoryName}
        </Link>

        <span className="inline-flex items-center gap-1 rounded-md border border-border bg-surface-muted px-2.5 py-1 font-mono text-foreground">
          <GraduationCap className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          {post.level}
        </span>

        {post.chapter ? (
          <span className="rounded-md border border-border bg-surface px-2.5 py-1 text-muted">
            {post.chapter}
          </span>
        ) : null}

        {hasTrack && trackContext.track ? (
          <Link
            href={`/categories/${post.categorySlug}#${trackContext.track.slug}`}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-muted px-2.5 py-1 text-muted transition-colors hover:text-foreground"
          >
            <ListOrdered className="h-3 w-3 text-accent" aria-hidden="true" />
            <span>
              {trackContext.track.title} · পাঠ{" "}
              {toBanglaDigits(trackContext.indexInTrack + 1)}/
              {toBanglaDigits(trackContext.totalInTrack)}
            </span>
          </Link>
        ) : null}

        {post.interactive ? (
          <span className="inline-flex items-center gap-1 rounded-md bg-accent/10 px-2.5 py-1 text-accent">
            <PlayCircle className="h-3 w-3" aria-hidden="true" />
            অ্যানিমেশন ও সিমুলেশন যুক্ত
          </span>
        ) : null}
      </div>

      <h1 className="text-2xl font-bold leading-[1.3] tracking-tight text-foreground sm:text-4xl lg:text-[2.55rem] lg:leading-[1.2]">
        {post.title}
      </h1>

      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted sm:mt-4 sm:text-lg">
        {post.description}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-subtle">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {post.readingTime} · {toBanglaDigits(post.wordCount)} শব্দ
        </span>
      </div>

      {post.tags.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-surface-muted px-2 py-0.5 text-[11px] text-muted"
            >
              #{tag}
            </span>
          ))}
        </div>
      ) : null}
    </header>
  );
}
