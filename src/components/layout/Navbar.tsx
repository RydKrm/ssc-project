"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Atom, Menu, Rss, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isBlogRoute = pathname.startsWith("/blog");
  const containerClass = isBlogRoute ? "max-w-[1400px]" : "max-w-5xl";

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div
        className={cn(
          "mx-auto flex h-14 items-center justify-between gap-2 px-3.5 transition-[max-width] duration-200 sm:h-16 sm:px-6",
          containerClass
        )}
      >
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="group inline-flex min-w-0 items-center gap-2 text-sm font-semibold tracking-tight text-foreground sm:gap-2.5"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent transition-colors group-hover:border-accent/50">
            <Atom className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate text-sm font-bold text-foreground">
              {siteConfig.name}
            </span>
            <span className="truncate font-mono text-[10px] text-subtle">
              SSC · HSC বিজ্ঞান
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="মূল নেভিগেশন"
          className="hidden items-center gap-1 md:flex md:gap-2"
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
                  "rounded-lg px-3 py-1.5 text-sm transition-colors",
                  isActive
                    ? "bg-surface-muted font-medium text-foreground"
                    : "text-muted hover:bg-surface-muted/60 hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="ml-2 flex items-center gap-1.5 border-l border-border pl-3">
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

        {/* Mobile actions */}
        <div className="flex shrink-0 items-center gap-1.5 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-border-strong"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile collapsible navigation panel */}
      {menuOpen ? (
        <nav
          aria-label="মোবাইল নেভিগেশন"
          className="border-t border-border bg-background/98 px-3.5 py-2.5 shadow-sm backdrop-blur-md md:hidden"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-1">
            {siteConfig.nav.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm transition-colors",
                    isActive
                      ? "bg-surface-muted font-semibold text-foreground"
                      : "text-muted hover:bg-surface-muted/60 hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/rss.xml"
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex items-center gap-2 border-t border-border/70 px-3 pt-2.5 pb-1 text-xs text-muted hover:text-foreground"
            >
              <Rss className="h-3.5 w-3.5" aria-hidden="true" />
              <span>RSS ফিড</span>
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
