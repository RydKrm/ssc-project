"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ListOrdered } from "lucide-react";
import type { TrackGroup } from "@/lib/posts";
import { cn, toBanglaDigits } from "@/lib/utils";

interface TrackSyllabusProps {
  track: TrackGroup;
  currentSlug: string;
}

export function TrackSyllabus({ track, currentSlug }: TrackSyllabusProps) {
  const [open, setOpen] = useState(false);

  if (track.posts.length === 0) return null;

  const currentIndex = track.posts.findIndex((p) => p.slug === currentSlug);
  const currentPosition =
    currentIndex >= 0
      ? `পাঠ ${toBanglaDigits(currentIndex + 1)} / ${toBanglaDigits(track.posts.length)}`
      : `${toBanglaDigits(track.posts.length)}টি পাঠ`;

  return (
    <div className="mb-6 overflow-hidden rounded-2xl border border-border bg-surface sm:mb-8">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-2.5 px-3.5 py-2.5 text-left transition-colors hover:bg-surface-muted/60 sm:gap-3 sm:px-4 sm:py-3"
      >
        <span className="inline-flex min-w-0 items-center gap-2 text-xs font-semibold text-foreground sm:text-sm">
          <ListOrdered className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span className="truncate">{track.title}</span>
        </span>

        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-muted sm:gap-2">
          <span className="whitespace-nowrap rounded-md bg-surface-muted px-2 py-0.5 font-medium text-foreground">
            {currentPosition}
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-subtle transition-transform duration-200",
              open && "rotate-180 text-accent"
            )}
            aria-hidden="true"
          />
        </span>
      </button>

      {open ? (
        <div className="border-t border-border/80 px-3 py-3">
          <ol className="grid gap-1 sm:grid-cols-2">
            {track.posts.map((item, idx) => {
              const isCurrent = item.slug === currentSlug;
              const seq = toBanglaDigits(String(idx + 1).padStart(2, "0"));

              return (
                <li key={item.slug}>
                  <Link
                    href={`/blog/${item.slug}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-start gap-2.5 rounded-lg px-2.5 py-2 text-xs transition-colors",
                      isCurrent
                        ? "bg-accent/10 font-semibold text-accent"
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

          <div className="mt-2 border-t border-border/60 px-2.5 pt-2 text-right">
            <Link
              href={`/categories/${track.categorySlug}#${track.slug}`}
              className="text-[11px] font-medium text-accent hover:underline"
            >
              সম্পূর্ণ অধ্যায়ের তালিকা দেখুন →
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
