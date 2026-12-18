import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "এখন চলছে",
  description: "বর্তমান কারিকুলাম উন্নয়ন ও আসন্ন SSC/HSC সিমুলেশন পরিকল্পনা।",
};

export default function NowPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          /now
        </p>
        <span className="text-xs text-subtle">হালনাগাদ: ডিসেম্বর ২০২৬</span>
      </div>

      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        বর্তমানে যে কাজগুলো চলছে
      </h1>

      <div className="article-prose mt-8">
        <h2>তৈরি হচ্ছে</h2>
        <ul>
          <li>
            HSC পদার্থবিজ্ঞানের{" "}
            <Link href="/blog/projectile-motion">প্রাসের গতি (Projectile Motion)</Link>{" "}
            এবং SSC/HSC{" "}
            <Link href="/blog/waves-and-superposition">তরঙ্গ ও উপরিপাতন</Link>{" "}
            অধ্যায়ের গভীর অ্যানিমেটেড সিমুলেশন।
          </li>
          <li>
            রসায়নের{" "}
            <Link href="/blog/bohr-atomic-model">বোর পরমাণু মডেল ও বর্ণালি</Link>{" "}
            নিয়ে ইলেকট্রন ট্রানজিশন ও ফোটন নিঃসরণ ল্যাব।
          </li>
        </ul>

        <h2>পরবর্তী পরিকল্পনা</h2>
        <ul>
          <li>
            উচ্চতর গণিতের ভেক্টর যোগ, ডট-ক্রস গুণন ও ক্যালকুলাসের ঢাল-ক্ষেত্রফল
            অ্যানিমেশন।
          </li>
          <li>
            জীববিজ্ঞানের মাইটোসিস কোষ বিভাজন ও হৃদপিণ্ডের রক্ত সঞ্চালন সিমুলেশন।
          </li>
        </ul>
      </div>
    </div>
  );
}
