import Link from "next/link";
import {
  ArrowRight,
  Atom,
  BookOpen,
  ListOrdered,
  PlayCircle,
  Sigma,
  Sparkles,
} from "lucide-react";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { siteConfig } from "@/config/site";
import { getAllCategories, getAllPosts, getAllTracks } from "@/lib/posts";
import { toBanglaDigits } from "@/lib/utils";

export default function HomePage() {
  const posts = getAllPosts();
  const categories = getAllCategories();
  const tracks = getAllTracks();
  const featuredPosts = posts.filter((p) => p.featured);
  const displayPosts = featuredPosts.length > 0 ? featuredPosts : posts;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-border bg-surface p-7 shadow-xs sm:p-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-medium text-accent">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>SSC ও HSC বিজ্ঞান · অ্যানিমেশন ও সিমুলেশন প্ল্যাটফর্ম</span>
        </div>

        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.18]">
          মুখস্থ নয়,{" "}
          <span className="text-accent">অ্যানিমেশন ও সিমুলেশনে</span> বুঝুন SSC
          ও HSC বিজ্ঞান।
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {siteConfig.description} প্রতিটি অধ্যায়ে রয়েছে ধাপে ধাপে অ্যানিমেটেড
          ব্যাখ্যা, গাণিতিক প্রমাণ এবং ব্রাউজারে চালানো যায় এমন ইন্টারেক্টিভ
          ল্যাব।
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            সব পাঠ দেখুন
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/categories/physics"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-muted px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-border-strong"
          >
            পদার্থবিজ্ঞান দিয়ে শুরু করুন
          </Link>
        </div>

        <div className="mt-8 grid gap-4 border-t border-border/80 pt-6 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <PlayCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-semibold text-foreground">
                গভীর অ্যানিমেশন ব্যাখ্যা
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">
                প্রতিটি সূত্র বা প্রক্রিয়া কীভাবে কাজ করে তা ধাপে ধাপে
                অ্যানিমেশনে দেখুন।
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Atom
              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-semibold text-foreground">
                লাইভ প্যারামিটার ল্যাব
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">
                বেগ, কোণ, কম্পাঙ্ক বা শক্তিস্তর পরিবর্তন করে তাৎক্ষণিক ফলাফল
                পরীক্ষা করুন।
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Sigma
              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-semibold text-foreground">
                বোর্ড সিলেবাসভিত্তিক ট্র্যাক
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">
                SSC ও HSC পরীক্ষার উপযোগী ধারাবাহিক অধ্যায় ও গণিত সমাধান।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="mt-12">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-subtle">
            বিজ্ঞান বিষয়সমূহ (SSC ও HSC)
          </h2>
          <Link
            href="/blog"
            className="text-xs text-muted transition-colors hover:text-foreground"
          >
            সকল পাঠ →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-border-strong"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-semibold text-foreground group-hover:text-accent">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: cat.accent }}
                    aria-hidden="true"
                  />
                  {cat.name}
                </span>
                <span className="rounded-md bg-surface-muted px-2 py-0.5 text-[11px] text-muted">
                  {toBanglaDigits(cat.count)}টি পাঠ
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-subtle">
                {cat.englishName} · {cat.levels}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {cat.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Learning Tracks */}
      {tracks.length > 0 ? (
        <section className="mt-12">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-subtle">
              <ListOrdered className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ধারাবাহিক পাঠক্রম (ট্র্যাক)</span>
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {tracks.map((track) => {
              const firstPost = track.posts[0];
              if (!firstPost) return null;
              return (
                <Link
                  key={`${track.categorySlug}-${track.slug}`}
                  href={`/blog/${firstPost.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-accent">
                      <span className="font-medium">{track.categoryName}</span>
                      <span className="text-subtle">
                        {toBanglaDigits(track.posts.length)}টি পর্ব
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-semibold text-foreground group-hover:text-accent">
                      {track.title}
                    </h3>
                    {track.description ? (
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {track.description}
                      </p>
                    ) : null}
                  </div>
                  <div className="mt-4 text-xs font-medium text-muted group-hover:text-foreground">
                    ০১ নম্বর পাঠ থেকে শুরু করুন →
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Featured Lessons */}
      <section className="mt-14">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            নির্বাচিত ইন্টারেক্টিভ পাঠ
          </h2>
          <span className="text-xs text-subtle">
            মোট {toBanglaDigits(posts.length)}টি প্রকাশিত পাঠ
          </span>
        </div>

        {displayPosts.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted">
            এখনো কোনো পাঠ প্রকাশিত হয়নি। শীঘ্রই নতুন অ্যানিমেটেড পাঠ যুক্ত
            হবে।
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {displayPosts.slice(0, 6).map((post) => (
              <ArticleCard key={post.slug} post={post} featured />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
