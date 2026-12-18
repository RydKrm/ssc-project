import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Atom,
  BookOpen,
  Compass,
  GraduationCap,
  Layers,
  Lightbulb,
  MapPin,
  PlayCircle,
  Sparkles,
  Target,
  User,
} from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "পরিচিতি ও দর্শন",
  description: `${siteConfig.name} — SSC ও HSC বিজ্ঞান শেখার অ্যানিমেটেড ও ইন্টারেক্টিভ পদ্ধতি।`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>পরিচিতি ও শিক্ষণ দর্শন</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.18]">
          সূত্র মুখস্থ নয় — চোখের সামনে বিজ্ঞানের ঘটনা ঘটতে দেখুন
        </h1>
        <p className="max-w-2xl text-base text-muted sm:text-lg">
          SSC ও HSC পদার্থবিজ্ঞান, রসায়ন, উচ্চতর গণিত ও জীববিজ্ঞানের জটিল
          বিষয়গুলোকে কেন এবং কীভাবে অ্যানিমেশন ও সিমুলেশনে রূপান্তর করা হচ্ছে।
        </p>
      </div>

      <div className="mt-12 space-y-14">
        <section aria-labelledby="author-heading">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <User className="h-4 w-4 text-accent" aria-hidden="true" />
            <h2
              id="author-heading"
              className="text-sm font-semibold uppercase tracking-wider text-foreground"
            >
              ১. এই প্ল্যাটফর্ম সম্পর্কে
            </h2>
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-2xl font-bold text-accent shadow-xs">
                বি
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="text-xl font-bold text-foreground">
                    {siteConfig.author.name}
                  </h3>
                  <p className="text-xs text-muted">
                    {siteConfig.author.role} · {siteConfig.author.handle}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-subtle">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{siteConfig.author.location}</span>
                </div>

                <p className="text-sm leading-relaxed text-muted">
                  {siteConfig.author.bio}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="why-heading">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Target className="h-4 w-4 text-accent" aria-hidden="true" />
            <h2
              id="why-heading"
              className="text-sm font-semibold uppercase tracking-wider text-foreground"
            >
              ২. কেন অ্যানিমেশন ও সিমুলেশন?
            </h2>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-accent">
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                <span>গতিশীল ভিজ্যুয়াল অন্তর্দৃষ্টি</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                বইয়ের স্থির চিত্রে প্রাসের বেগের উপাংশ পরিবর্তন, তরঙ্গের
                উপরিপাতন কিংবা ইলেকট্রনের শক্তিস্তর লাফ দেওয়া বোঝা কঠিন। চলমান
                অ্যানিমেশন মুহূর্তেই পুরো প্রক্রিয়া স্পষ্ট করে।
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-accent">
                <Atom className="h-4 w-4" aria-hidden="true" />
                <span>নিজে পরীক্ষা করার সুযোগ</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                নিক্ষেপণ কোণ ৪৫° হলে পাল্লা সর্বোচ্চ কেন হয়, অথবা দশা পার্থক্য
                ১৮০° হলে তরঙ্গ কীভাবে পরস্পরকে বাতিল করে — তা স্লাইডার ঘুরিয়ে
                নিজেই প্রমাণ করা যায়।
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="philosophy-heading">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Lightbulb className="h-4 w-4 text-accent" aria-hidden="true" />
            <h2
              id="philosophy-heading"
              className="text-sm font-semibold uppercase tracking-wider text-foreground"
            >
              ৩. প্রতিটি পাঠের ৪টি স্তম্ভ
            </h2>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-accent">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>১ · বাস্তব জীবনের গল্প</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                সংজ্ঞা দিয়ে শুরু না করে পরিচিত উদাহরণ ও পর্যবেক্ষণ দিয়ে শুরু।
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-accent">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>২ · ধাপে ধাপে অ্যানিমেটেড ব্যাখ্যা</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                জটিল প্রক্রিয়াকে ছোট ছোট অ্যানিমেটেড ধাপে ভাগ করে গভীর বিশ্লেষণ।
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-accent">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>৩ · সমীকরণ ও গাণিতিক প্রমাণ</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                প্রতিটি প্রতীকের অর্থ ও HSC/SSC উপযোগী গাণিতিক উদাহরণ।
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-accent">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>৪ · লাইভ সিমুলেশন ল্যাব</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                সরাসরি পৃষ্ঠার ভেতরেই ভার্চুয়াল এক্সপেরিমেন্ট ও তাৎক্ষণিক ডেটা।
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-accent/20 bg-accent/5 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                শেখা শুরু করুন
              </p>
              <h3 className="text-xl font-bold text-foreground">
                অ্যানিমেটেড বিজ্ঞান পাঠসমূহ দেখুন
              </h3>
              <p className="text-xs text-muted">
                পদার্থবিজ্ঞান ও রসায়নের প্রথম ইন্টারেক্টিভ পাঠগুলো এখনই ঘুরে
                দেখুন।
              </p>
            </div>

            <Link
              href="/blog"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-opacity hover:opacity-90"
            >
              <span>সকল পাঠ খুলুন</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
