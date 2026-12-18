"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Atom, Rss } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-accent transition-colors group-hover:border-accent/50">
            <Atom className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-bold text-foreground">
              {siteConfig.name}
            </span>
            <span className="font-mono text-[10px] text-subtle">
              SSC · HSC বিজ্ঞান
            </span>
          </span>
        </Link>

        <nav
          aria-label="মূল নেভিগেশন"
          className="flex items-center gap-1 sm:gap-2"
        >
          {siteConfig.nav.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-2.5 py-1.5 text-sm transition-colors sm:px-3",
                  isActive
                    ? "bg-surface-muted font-medium text-foreground"
                    : "text-muted hover:bg-surface-muted/60 hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="ml-1 flex items-center gap-1.5 border-l border-border pl-2 sm:ml-2 sm:pl-3">
            <Link
              href="/rss.xml"
              aria-label="RSS ফিড"
              title="RSS ফিড"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <Rss className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
