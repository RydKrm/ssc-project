import Link from "next/link";
import {
  Calendar,
  ChevronRight,
  Clock,
  GraduationCap,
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
    <header className="mb-8 border-b border-border pb-7 sm:mb-10 sm:pb-8">
      {/* Clean Breadcrumb */}
      <nav
        aria-label="ব্রেডক্রাম্ব"
        className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-muted"
      >
        <Link
          href="/blog"
          className="transition-colors hover:text-foreground"
        >
          পাঠসমূহ
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-subtle" aria-hidden="true" />
        <Link
          href={`/categories/${post.categorySlug}`}
          className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-accent"
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: post.categoryAccent }}
            aria-hidden="true"
          />
          {post.categoryName}
        </Link>
        {hasTrack && trackContext.track ? (
          <>
            <ChevronRight
              className="h-3.5 w-3.5 shrink-0 text-subtle"
              aria-hidden="true"
            />
            <Link
              href={`/categories/${post.categorySlug}#${trackContext.track.slug}`}
              className="transition-colors hover:text-foreground"
            >
              {trackContext.track.title}
            </Link>
            <span className="ml-1 rounded-md bg-accent/10 px-2 py-0.5 font-mono text-[11px] font-medium text-accent">
              পাঠ {toBanglaDigits(trackContext.indexInTrack + 1)}/
              {toBanglaDigits(trackContext.totalInTrack)}
            </span>
          </>
        ) : null}
      </nav>

      <h1 className="text-2xl font-bold leading-[1.3] tracking-tight text-foreground sm:text-4xl lg:text-[2.5rem] lg:leading-[1.22]">
        {post.title}
      </h1>

      <p className="mt-3.5 max-w-3xl text-[15px] leading-relaxed text-muted sm:mt-4 sm:text-[17px]">
        {post.description}
      </p>

      {/* Calm unified metadata row */}
      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-xs text-subtle">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-muted px-2.5 py-1 font-mono font-medium text-foreground">
          <GraduationCap className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          {post.level}
        </span>

        {post.interactive ? (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-accent/10 px-2.5 py-1 font-medium text-accent">
            <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
            অ্যানিমেশন ও সিমুলেশন
          </span>
        ) : null}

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
        <div className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-surface-muted/80 px-2 py-0.5 text-[11px] text-subtle"
            >
              #{tag}
            </span>
          ))}
        </div>
      ) : null}
    </header>
  );
}
