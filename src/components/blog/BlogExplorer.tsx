"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { ArticleCard } from "@/components/blog/ArticleCard";
import type { PostSummary } from "@/lib/posts";
import { cn, toBanglaDigits } from "@/lib/utils";

interface CategoryTab {
  slug: string;
  name: string;
  count: number;
}

interface BlogExplorerProps {
  posts: PostSummary[];
  categories: CategoryTab[];
  pageSize?: number;
}

const LEVELS = ["all", "SSC", "HSC", "SSC ও HSC"] as const;

export function BlogExplorer({
  posts,
  categories,
  pageSize = 24,
}: BlogExplorerProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeLevel, setActiveLevel] = useState<string>("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (activeCategory !== "all" && post.categorySlug !== activeCategory) {
        return false;
      }
      if (activeLevel !== "all" && post.level !== activeLevel) {
        return false;
      }
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        (post.chapter?.toLowerCase().includes(q) ?? false) ||
        (post.trackTitle?.toLowerCase().includes(q) ?? false) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, query, activeCategory, activeLevel]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagePosts = filtered.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  return (
    <div>
      {/* Search + Level + Category filter controls */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-border/80 bg-surface-muted/40 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-subtle"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="অধ্যায়, টপিক বা #ট্যাগ খুঁজুন..."
              aria-label="পাঠ খুঁজুন"
              className="w-full rounded-xl border border-border bg-surface py-2 pr-9 pl-9 text-sm text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setPage(1);
                }}
                aria-label="খোঁজা মুছুন"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-subtle hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setActiveLevel(lvl);
                  setPage(1);
                }}
                className={cn(
                  "rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors",
                  activeLevel === lvl
                    ? "border-accent bg-accent/10 font-medium text-accent"
                    : "border-border bg-surface text-muted hover:text-foreground"
                )}
              >
                {lvl === "all" ? "সকল শ্রেণি" : lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setPage(1);
            }}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-xs transition-colors",
              activeCategory === "all"
                ? "border-accent bg-accent/10 font-medium text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            সব বিষয় ({toBanglaDigits(posts.length)})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => {
                setActiveCategory(cat.slug);
                setPage(1);
              }}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs transition-colors",
                activeCategory === cat.slug
                  ? "border-accent bg-accent/10 font-medium text-accent"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              {cat.name} ({toBanglaDigits(cat.count)})
            </button>
          ))}
        </div>
      </div>

      {/* Category curriculum shortcut */}
      {activeCategory !== "all" ? (
        <div className="mt-4 flex items-center justify-between rounded-xl border border-border bg-surface-muted/60 px-4 py-2.5 text-xs text-muted">
          <span>
            ধারাবাহিক সিলেবাস অনুযায়ী সাজানো পাঠ দেখতে চান?
          </span>
          <Link
            href={`/categories/${activeCategory}`}
            className="font-medium text-accent hover:underline"
          >
            অধ্যায়ভিত্তিক ট্র্যাক খুলুন →
          </Link>
        </div>
      ) : null}

      {/* Grid */}
      {pagePosts.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-border bg-surface p-8 text-center">
          <p className="text-sm font-medium text-foreground">
            {query
              ? `“${query}” অনুযায়ী কোনো পাঠ পাওয়া যায়নি।`
              : "এই ফিল্টারে এখনো কোনো পাঠ প্রকাশিত হয়নি।"}
          </p>
          <p className="mt-1 text-xs text-muted">
            অন্য বিষয় বা শ্রেণি নির্বাচন করে দেখুন।
          </p>
        </div>
      ) : (
        <section className="mt-8 grid gap-5 md:grid-cols-2">
          {pagePosts.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </section>
      )}

      {/* Pagination */}
      {totalPages > 1 ? (
        <nav
          aria-label="পাঠের পৃষ্ঠা নেভিগেশন"
          className="mt-10 flex items-center justify-between border-t border-border pt-6 text-xs"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-3 py-1.5 text-foreground disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            নতুন পাঠ
          </button>

          <span className="text-muted">
            পৃষ্ঠা {toBanglaDigits(safePage)} / {toBanglaDigits(totalPages)} ·{" "}
            {toBanglaDigits(filtered.length)}টি পাঠ
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-3 py-1.5 text-foreground disabled:opacity-40"
          >
            পুরোনো পাঠ
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </nav>
      ) : null}
    </div>
  );
}
