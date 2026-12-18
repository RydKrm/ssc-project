import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "টুলস ও প্রযুক্তি",
  description:
    "এই SSC ও HSC বিজ্ঞান সিমুলেশন ব্লগটি তৈরিতে ব্যবহৃত প্রযুক্তি ও লাইব্রেরি।",
};

const STACK_SECTIONS = [
  {
    title: "অ্যানিমেশন ও সিমুলেশন ইঞ্জিন",
    items: [
      {
        name: "GSAP + Motion (motion/react)",
        detail:
          "টাইমলাইন সিকোয়েন্সিং (pause, resume, reverse, progress, labels) এবং ধাপে ধাপে স্প্রিং অ্যানিমেশন।",
      },
      {
        name: "Three.js + React Three Fiber",
        detail:
          "৩ডি সিন, ক্যামেরা, লাইট, জ্যামিতি ও ম্যাটেরিয়াল দিয়ে পরমাণু, অণু ও ত্রিমাত্রিক ভেক্টর সিমুলেশন।",
      },
      {
        name: "JSXGraph",
        detail:
          "বিন্দু, রেখা, বৃত্ত, কোণ ও বহুভুজসহ ইন্টারেক্টিভ জ্যামিতি ও উপপাদ্য প্রমাণ।",
      },
      {
        name: "D3.js + Recharts + KaTeX",
        detail:
          "গাণিতিক লেখচিত্র, সমীকরণ থেকে রিয়েল-টাইম সায়েন্টিফিক মডেল ও KaTeX টাইপসেটিং।",
      },
    ],
  },
  {
    title: "ওয়েব প্ল্যাটফর্ম",
    items: [
      {
        name: "Next.js 16 + React 19",
        detail:
          "App Router, Cache Components ও কোড-স্প্লিটেড ক্লায়েন্ট সিমুলেশন।",
      },
      {
        name: "MDX + Shiki",
        detail:
          "লেখার ভেতরেই সরাসরি বাংলা ব্যাখ্যা, সমীকরণ ও ইন্টারঅ্যাক্টিভ ল্যাব সংযুক্তি।",
      },
      {
        name: "Tailwind CSS v4 + Noto Sans Bengali",
        detail:
          "বাংলা পড়ার উপযোগী পরিচ্ছন্ন টাইপোগ্রাফি এবং ডার্ক/লাইট থিম সাপোর্ট।",
      },
    ],
  },
];

export default function UsesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono text-xs uppercase tracking-wider text-accent">
        /uses
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        ব্যবহৃত প্রযুক্তি ও টুলস
      </h1>
      <p className="mt-3 text-base text-muted">
        বিজ্ঞান নোটস-এর অ্যানিমেশন, সিমুলেশন ও বাংলা পাঠ তৈরিতে যে প্রযুক্তিগুলো
        ব্যবহৃত হয়েছে।
      </p>

      <div className="mt-10 space-y-8">
        {STACK_SECTIONS.map((section) => (
          <section
            key={section.title}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <h2 className="text-xs font-semibold uppercase tracking-wider text-subtle">
              {section.title}
            </h2>
            <dl className="mt-4 divide-y divide-border/70">
              {section.items.map((item) => (
                <div
                  key={item.name}
                  className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[220px_1fr] sm:gap-4"
                >
                  <dt className="font-medium text-foreground">{item.name}</dt>
                  <dd className="text-sm text-muted">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
