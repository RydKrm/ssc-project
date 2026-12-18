import Link from "next/link";
import { ListOrdered } from "lucide-react";
import type { TrackGroup } from "@/lib/posts";
import { cn, toBanglaDigits } from "@/lib/utils";

interface TrackSyllabusProps {
  track: TrackGroup;
  currentSlug: string;
  compact?: boolean;
}

export function TrackSyllabus({
  track,
  currentSlug,
  compact = false,
}: TrackSyllabusProps) {
  if (track.posts.length === 0) return null;

  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-surface p-4",
        compact ? "mb-8 lg:hidden" : "mb-6"
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-border/70 pb-2.5">
        <Link
          href={`/categories/${track.categorySlug}#${track.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
        >
          <ListOrdered className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{track.title}</span>
        </Link>
        <span className="text-[11px] text-subtle">
          {toBanglaDigits(track.posts.length)}টি পাঠ
        </span>
      </div>

      <ol className="space-y-1">
        {track.posts.map((item, idx) => {
          const isCurrent = item.slug === currentSlug;
          const seq = toBanglaDigits(String(idx + 1).padStart(2, "0"));

          return (
            <li key={item.slug}>
              <Link
                href={`/blog/${item.slug}`}
                className={cn(
                  "flex items-start gap-2.5 rounded-lg px-2 py-1.5 text-xs transition-colors",
                  isCurrent
                    ? "bg-accent/10 font-medium text-accent"
                    : "text-muted hover:bg-surface-muted hover:text-foreground"
                )}
              >
                <span className="mt-0.5 shrink-0 font-mono text-[11px] opacity-75">
                  {seq}
                </span>
                <span className="leading-snug">{item.title}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
