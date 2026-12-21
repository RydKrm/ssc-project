import Link from "next/link";
import { siteConfig } from "@/config/site";
import { toBanglaDigits } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-surface/50">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-foreground">
            {siteConfig.name}
          </p>
          <p className="text-xs text-subtle">
            © {toBanglaDigits(siteConfig.copyrightYear)}{" "}
            {siteConfig.author.name}। SSC ও HSC বিজ্ঞানের জন্য অ্যানিমেশন,
            KaTeX গণিত ও ইন্টারেক্টিভ সিমুলেশন।
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 text-xs sm:gap-5">
          <Link href="/blog" className="transition-colors hover:text-foreground">
            সকল পাঠ
          </Link>
          <Link
            href="/categories/physics"
            className="transition-colors hover:text-foreground"
          >
            পদার্থবিজ্ঞান
          </Link>
          <Link
            href="/categories/chemistry"
            className="transition-colors hover:text-foreground"
          >
            রসায়ন
          </Link>
          <Link href="/now" className="transition-colors hover:text-foreground">
            এখন চলছে
          </Link>
          <Link href="/uses" className="transition-colors hover:text-foreground">
            টুলস
          </Link>
          <Link
            href="/rss.xml"
            className="font-mono transition-colors hover:text-foreground"
          >
            RSS
          </Link>
        </div>
      </div>
    </footer>
  );
}
