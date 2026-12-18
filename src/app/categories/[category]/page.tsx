import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ListOrdered } from "lucide-react";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { siteConfig } from "@/config/site";
import { getAllCategories, getTracksByCategory } from "@/lib/posts";
import { deslugify, slugify, toBanglaDigits } from "@/lib/utils";

export function generateStaticParams() {
  return getAllCategories().map((cat) => ({
    category: cat.slug,
  }));
}

export async function generateMetadata(
  props: PageProps<"/categories/[category]">
): Promise<Metadata> {
  const { category } = await props.params;
  const slug = slugify(category);
  const meta =
    siteConfig.categories[slug as keyof typeof siteConfig.categories];
  const title = meta?.name ?? deslugify(slug);

  return {
    title,
    description:
      meta?.description ?? `${title} বিষয়ের ধারাবাহিক পাঠ ও সিমুলেশন।`,
  };
}

async function CategoryView({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const slug = slugify(category);
  const tracks = getTracksByCategory(slug);
  const categories = getAllCategories();
  const knownMeta =
    siteConfig.categories[slug as keyof typeof siteConfig.categories];

  if (tracks.length === 0 && !knownMeta) {
    notFound();
  }

  const totalPosts = tracks.reduce((sum, t) => sum + t.posts.length, 0);
  const title = knownMeta?.name ?? deslugify(slug);
  const description =
    knownMeta?.description ??
    `${title} বিষয়ের অ্যানিমেটেড ও ইন্টারেক্টিভ পাঠক্রম।`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          সব পাঠে ফিরে যান
        </Link>
      </div>

      <header className="border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          {knownMeta ? `${knownMeta.englishName} · ${knownMeta.levels}` : "বিষয়ভিত্তিক পাঠক্রম"}{" "}
          · {toBanglaDigits(tracks.length)}টি ট্র্যাক ·{" "}
          {toBanglaDigits(totalPosts)}টি পাঠ
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted">{description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Link
            href="/blog"
            className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            সব বিষয়
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className={
                cat.slug === slug
                  ? "rounded-lg border border-accent bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent"
                  : "rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground"
              }
            >
              {cat.name} ({toBanglaDigits(cat.count)})
            </Link>
          ))}
        </div>
      </header>

      {tracks.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-border bg-surface p-8 text-center">
          <p className="text-sm font-medium text-foreground">
            {title} বিষয়ে প্রথম ইন্টারেক্টিভ পাঠগুলো তৈরি হচ্ছে।
          </p>
          <p className="mt-1 text-xs text-muted">
            খুব শীঘ্রই SSC ও HSC অধ্যায়ভিত্তিক অ্যানিমেশন এখানে যুক্ত হবে।
          </p>
        </div>
      ) : (
        <div className="mt-10 space-y-12">
          {tracks.map((track, trackIdx) => (
            <section key={track.slug} id={track.slug} className="scroll-mt-24">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-border/70 pb-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                    <ListOrdered className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      ট্র্যাক {toBanglaDigits(String(trackIdx + 1).padStart(2, "0"))}
                    </span>
                  </div>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                    {track.title}
                  </h2>
                  {track.description ? (
                    <p className="mt-1 text-sm text-muted">
                      {track.description}
                    </p>
                  ) : null}
                </div>

                <span className="text-xs text-subtle">
                  {toBanglaDigits(track.posts.length)}টি পাঠ
                </span>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {track.posts.map((post, idx) => (
                  <ArticleCard
                    key={post.slug}
                    post={post}
                    sequenceNumber={idx + 1}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CategoryPage(
  props: PageProps<"/categories/[category]">
) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 text-xs text-muted sm:px-6">
          পাঠক্রম লোড হচ্ছে...
        </div>
      }
    >
      <CategoryView params={props.params} />
    </Suspense>
  );
}
