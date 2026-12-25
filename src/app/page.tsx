import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  BookOpen,
  PlayCircle,
  Sigma,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { getAllCategories, getAllPosts } from "@/lib/posts";
import { toBanglaDigits } from "@/lib/utils";

export default function HomePage() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-border bg-surface p-7 shadow-xs sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/8 blur-3xl"
        />

        <div className="relative">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface-muted px-3.5 py-1 text-xs font-medium text-accent">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              SSC ও HSC বিজ্ঞান · মোট {toBanglaDigits(posts.length)}টি
              ইন্টারেক্টিভ পাঠ
            </span>
          </div>

          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.18]">
            মুখস্থ নয়,{" "}
            <span className="text-accent">অ্যানিমেশন ও সিমুলেশনে</span> বুঝুন
            SSC ও HSC বিজ্ঞান।
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {siteConfig.description} প্রতিটি অধ্যায়ে রয়েছে ধাপে ধাপে অ্যানিমেটেড
            ব্যাখ্যা, গাণিতিক প্রমাণ এবং ব্রাউজারে চালানো যায় এমন ইন্টারেক্টিভ
            ল্যাব।
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-all hover:opacity-92"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              সব পাঠ দেখুন
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/categories/physics"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-muted px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface"
            >
              পদার্থবিজ্ঞান দিয়ে শুরু করুন
            </Link>
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section className="mt-12 sm:mt-14">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              বিজ্ঞান বিষয়সমূহ
            </h2>
            <p className="mt-0.5 text-xs text-muted">
              পছন্দের বিষয় বেছে নিয়ে সরাসরি পাঠ শুরু করুন।
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-accent"
          >
            <span>সকল পাঠ</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 opacity-80 transition-opacity group-hover:opacity-100"
                style={{ backgroundColor: cat.accent }}
              />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2.5 text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: cat.accent }}
                      aria-hidden="true"
                    />
                    {cat.name}
                  </span>

                  <span className="rounded-lg bg-surface-muted px-2.5 py-1 font-mono text-[11px] font-medium text-muted">
                    {toBanglaDigits(cat.count)}টি পাঠ
                  </span>
                </div>

                <p className="mt-1 font-mono text-[11px] text-subtle">
                  {cat.englishName} · {cat.levels}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {cat.description}
                </p>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors group-hover:text-accent">
                <span>
                  {cat.count > 0 ? "পাঠ শুরু করুন" : "শীঘ্রই আসছে"}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Platform Highlights */}
      <section className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-3">
        <div className="rounded-2xl border border-border/80 bg-surface-muted/40 p-5">
          <PlayCircle
            className="h-5 w-5 text-accent"
            aria-hidden="true"
          />
          <h3 className="mt-3 text-sm font-semibold text-foreground">
            গভীর অ্যানিমেশন ব্যাখ্যা
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            প্রতিটি সূত্র বা প্রক্রিয়া কীভাবে কাজ করে তা ধাপে ধাপে স্ক্রল
            অ্যানিমেশনে দেখুন।
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-surface-muted/40 p-5">
          <Atom className="h-5 w-5 text-accent" aria-hidden="true" />
          <h3 className="mt-3 text-sm font-semibold text-foreground">
            লাইভ প্যারামিটার ল্যাব
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            বেগ, কোণ, কম্পাঙ্ক বা শক্তিস্তর পরিবর্তন করে তাৎক্ষণিক ফলাফল
            পরীক্ষা করুন।
          </p>
        </div>

        <div className="rounded-2xl border border-border/80 bg-surface-muted/40 p-5">
          <Sigma className="h-5 w-5 text-accent" aria-hidden="true" />
          <h3 className="mt-3 text-sm font-semibold text-foreground">
            বোর্ড সিলেবাসভিত্তিক সাজানো
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            SSC ও HSC পরীক্ষার উপযোগী ধারাবাহিক পাঠ, সমীকরণ ও সৃজনশীল সমাধান।
          </p>
        </div>
      </section>
    </div>
  );
}
