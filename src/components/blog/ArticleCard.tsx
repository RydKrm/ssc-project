import Link from "next/link";
import { ArrowUpRight, Clock, PlayCircle, Sparkles } from "lucide-react";
import type { PostSummary } from "@/lib/posts";
import { formatDate, toBanglaDigits } from "@/lib/utils";

interface ArticleCardProps {
  post: PostSummary;
  featured?: boolean;
  sequenceNumber?: number;
}

export function ArticleCard({
  post,
  featured = false,
  sequenceNumber,
}: ArticleCardProps) {
  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            {sequenceNumber !== undefined ? (
              <span className="rounded-md bg-accent px-2 py-0.5 font-mono font-semibold text-white">
                {toBanglaDigits(String(sequenceNumber).padStart(2, "0"))}
              </span>
            ) : null}
            <Link
              href={`/categories/${post.categorySlug}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-muted px-2 py-0.5 font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: post.categoryAccent }}
                aria-hidden="true"
              />
              {post.categoryName}
            </Link>
            <span className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-muted">
              {post.level}
            </span>
            {post.interactive ? (
              <span className="inline-flex items-center gap-1 rounded-md bg-accent/10 px-2 py-0.5 text-accent">
                <PlayCircle className="h-3 w-3" aria-hidden="true" />
                <span>অ্যানিমেশন ও ল্যাব</span>
              </span>
            ) : null}
          </div>

          <time dateTime={post.date} className="text-subtle">
            {formatDate(post.date)}
          </time>
        </div>

        {post.chapter ? (
          <p className="mb-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-subtle">
            <Sparkles className="h-3 w-3 text-accent" aria-hidden="true" />
            <span>{post.chapter}</span>
          </p>
        ) : null}

        <h3
          className={
            featured
              ? "text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
              : "text-lg font-semibold tracking-tight text-foreground"
          }
        >
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-start gap-1.5 transition-colors group-hover:text-accent"
          >
            <span>{post.title}</span>
            <ArrowUpRight
              className="mt-1 h-4 w-4 shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
              aria-hidden="true"
            />
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          {post.description}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {post.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[11px] text-subtle">
              #{tag}
            </span>
          ))}
        </div>

        <span className="inline-flex items-center gap-1 text-xs text-muted">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {post.readingTime}
        </span>
      </div>
    </article>
  );
}
