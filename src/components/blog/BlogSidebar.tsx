"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Folder, FolderOpen, Layers, X } from "lucide-react";
import type { SidebarSubject } from "@/lib/posts";
import { cn, toBanglaDigits } from "@/lib/utils";

interface BlogSidebarProps {
  subjects: SidebarSubject[];
}

function findActiveLocation(subjects: SidebarSubject[], pathname: string) {
  const match = /^\/blog\/([^/]+)\/?$/.exec(pathname);
  const activeSlug = match ? decodeURIComponent(match[1]) : null;

  if (activeSlug) {
    for (const subject of subjects) {
      for (const track of subject.tracks) {
        if (track.posts.some((post) => post.slug === activeSlug)) {
          return {
            activeSlug,
            subjectSlug: subject.slug,
            trackSlug: track.slug,
          };
        }
      }
    }
  }

  const defaultSubject =
    subjects.find((s) => s.count > 0) ?? subjects[0] ?? null;
  const defaultTrack = defaultSubject?.tracks[0] ?? null;

  return {
    activeSlug,
    subjectSlug: defaultSubject?.slug ?? "",
    trackSlug: defaultTrack?.slug ?? "",
  };
}

export function BlogSidebar({ subjects }: BlogSidebarProps) {
  const pathname = usePathname();
  const activeItemRef = useRef<HTMLAnchorElement>(null);

  const routeLocation = useMemo(
    () => findActiveLocation(subjects, pathname),
    [subjects, pathname]
  );

  const activeTrackKey =
    routeLocation.subjectSlug && routeLocation.trackSlug
      ? `${routeLocation.subjectSlug}/${routeLocation.trackSlug}`
      : "";

  const [expandedSubjects, setExpandedSubjects] = useState<string[]>(() =>
    routeLocation.subjectSlug ? [routeLocation.subjectSlug] : []
  );
  const [expandedTracks, setExpandedTracks] = useState<string[]>(() =>
    activeTrackKey ? [activeTrackKey] : []
  );
  const [lastActiveTrackKey, setLastActiveTrackKey] = useState(activeTrackKey);
  const [mobileOpen, setMobileOpen] = useState(false);

  // When navigating to a blog in a different chapter/subject (e.g. via Next/Prev),
  // automatically open that subject and chapter so the current blog is selected & visible.
  if (lastActiveTrackKey !== activeTrackKey) {
    setLastActiveTrackKey(activeTrackKey);
    if (routeLocation.subjectSlug) {
      setExpandedSubjects((prev) =>
        prev.includes(routeLocation.subjectSlug)
          ? prev
          : [...prev, routeLocation.subjectSlug]
      );
    }
    if (activeTrackKey) {
      setExpandedTracks((prev) =>
        prev.includes(activeTrackKey) ? prev : [...prev, activeTrackKey]
      );
    }
  }

  // Close mobile drawer with Escape
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Gently scroll the active lesson into view inside the sidebar
  useEffect(() => {
    if (!routeLocation.activeSlug) return;
    activeItemRef.current?.scrollIntoView({
      block: "nearest",
      behavior: "smooth",
    });
  }, [routeLocation.activeSlug]);

  const toggleSubject = (subjectSlug: string) => {
    setExpandedSubjects((prev) =>
      prev.includes(subjectSlug)
        ? prev.filter((s) => s !== subjectSlug)
        : [...prev, subjectSlug]
    );
  };

  const toggleTrack = (trackKey: string) => {
    setExpandedTracks((prev) =>
      prev.includes(trackKey)
        ? prev.filter((k) => k !== trackKey)
        : [...prev, trackKey]
    );
  };

  if (subjects.length === 0) return null;

  const currentSubject =
    subjects.find((s) => s.slug === routeLocation.subjectSlug) ?? subjects[0];
  const currentTrack =
    currentSubject?.tracks.find((t) => t.slug === routeLocation.trackSlug) ??
    null;

  const renderTree = () => (
    <nav aria-label="বিষয়, অধ্যায় ও ব্লগ তালিকা" className="space-y-2">
      {subjects.map((subject) => {
        const isSubjectOpen = expandedSubjects.includes(subject.slug);
        const isEmpty = subject.count === 0;
        const containsActive = subject.slug === routeLocation.subjectSlug;

        return (
          <div
            key={subject.slug}
            className={cn(
              "overflow-hidden rounded-xl border bg-surface transition-colors",
              containsActive && isSubjectOpen
                ? "border-border-strong"
                : "border-border"
            )}
          >
            {/* Subject Header (inline accordion) */}
            <button
              type="button"
              disabled={isEmpty}
              onClick={() => toggleSubject(subject.slug)}
              aria-expanded={isSubjectOpen}
              className={cn(
                "flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left transition-colors",
                isEmpty
                  ? "cursor-not-allowed opacity-55"
                  : "cursor-pointer hover:bg-surface-muted/70",
                isSubjectOpen && !isEmpty && "bg-surface-muted/50"
              )}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: subject.accent }}
                  aria-hidden="true"
                />
                <span className="truncate text-[13.5px] font-semibold text-foreground">
                  {subject.name}
                </span>
              </span>

              <span className="flex shrink-0 items-center gap-1.5">
                <span className="rounded-md bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted">
                  {toBanglaDigits(subject.count)}
                </span>
                {!isEmpty ? (
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-subtle transition-transform duration-200",
                      isSubjectOpen && "rotate-180 text-accent"
                    )}
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            </button>

            {/* Chapters inside Subject (inline, pushes content down) */}
            {isSubjectOpen && !isEmpty ? (
              <div className="space-y-1 border-t border-border/80 bg-surface p-1.5">
                {subject.tracks.map((track, trackIdx) => {
                  const trackKey = `${subject.slug}/${track.slug}`;
                  const isTrackOpen = expandedTracks.includes(trackKey);
                  const isActiveTrack =
                    subject.slug === routeLocation.subjectSlug &&
                    track.slug === routeLocation.trackSlug &&
                    Boolean(routeLocation.activeSlug);
                  const trackSeq = toBanglaDigits(
                    String(trackIdx + 1).padStart(2, "0")
                  );

                  return (
                    <div
                      key={track.slug}
                      className={cn(
                        "overflow-hidden rounded-lg border transition-colors",
                        isActiveTrack
                          ? "border-accent/35 bg-accent/[0.03]"
                          : isTrackOpen
                            ? "border-border/90 bg-surface-muted/30"
                            : "border-transparent"
                      )}
                    >
                      {/* Chapter Header (inline accordion) */}
                      <button
                        type="button"
                        onClick={() => toggleTrack(trackKey)}
                        aria-expanded={isTrackOpen}
                        className={cn(
                          "flex w-full cursor-pointer items-start justify-between gap-2 px-2 py-2 text-left transition-colors",
                          isTrackOpen
                            ? "hover:bg-surface-muted/60"
                            : "hover:bg-surface-muted/70"
                        )}
                      >
                        <span className="flex min-w-0 items-start gap-2">
                          <span className="mt-0.5 shrink-0 text-accent">
                            {isTrackOpen ? (
                              <FolderOpen
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            ) : (
                              <Folder
                                className="h-3.5 w-3.5 text-subtle"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                          <span
                            className={cn(
                              "min-w-0 flex-1 text-[12.5px] leading-snug",
                              isActiveTrack || isTrackOpen
                                ? "font-semibold text-foreground"
                                : "font-medium text-muted"
                            )}
                          >
                            <span className="mr-1 font-mono text-[10.5px] text-subtle">
                              {trackSeq}.
                            </span>
                            {track.title}
                          </span>
                        </span>

                        <span className="mt-0.5 flex shrink-0 items-center gap-1">
                          <span className="font-mono text-[10px] text-subtle">
                            {toBanglaDigits(track.posts.length)}
                          </span>
                          <ChevronDown
                            className={cn(
                              "h-3.5 w-3.5 text-subtle transition-transform duration-200",
                              isTrackOpen && "rotate-180 text-accent"
                            )}
                            aria-hidden="true"
                          />
                        </span>
                      </button>

                      {/* Blogs inside Chapter (inline, stays inside box) */}
                      {isTrackOpen ? (
                        <ol className="space-y-0.5 border-t border-border/60 py-1 pr-1.5 pl-2.5">
                          {track.posts.map((post, postIdx) => {
                            const isActivePost =
                              post.slug === routeLocation.activeSlug;
                            const postSeq = toBanglaDigits(
                              String(postIdx + 1).padStart(2, "0")
                            );

                            return (
                              <li key={post.slug}>
                                <Link
                                  ref={isActivePost ? activeItemRef : null}
                                  href={`/blog/${post.slug}`}
                                  onClick={() => setMobileOpen(false)}
                                  aria-current={
                                    isActivePost ? "page" : undefined
                                  }
                                  className={cn(
                                    "group relative flex items-start gap-2 rounded-lg px-2 py-1.5 text-[12px] leading-snug transition-colors",
                                    isActivePost
                                      ? "bg-accent/12 font-semibold text-accent"
                                      : "text-muted hover:bg-surface-muted hover:text-foreground"
                                  )}
                                >
                                  {isActivePost ? (
                                    <span
                                      className="absolute top-1.5 bottom-1.5 left-0 w-[2.5px] rounded-full bg-accent"
                                      aria-hidden="true"
                                    />
                                  ) : null}
                                  <span
                                    className={cn(
                                      "mt-0.5 shrink-0 rounded px-1 py-0.5 font-mono text-[9.5px] leading-none transition-colors",
                                      isActivePost
                                        ? "bg-accent text-white"
                                        : "bg-surface-muted text-subtle group-hover:text-foreground"
                                    )}
                                  >
                                    {postSeq}
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    {post.title}
                                  </span>
                                </Link>
                              </li>
                            );
                          })}
                        </ol>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );

  return (
    <div className="w-full shrink-0 lg:sticky lg:top-[5rem] lg:z-20 lg:w-[292px] lg:self-start xl:w-[312px]">
      {/* Mobile / Tablet compact toggle bar */}
      <div className="mb-4 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className={cn(
            "flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-2xl border bg-surface px-3.5 py-2.5 text-left transition-colors",
            mobileOpen
              ? "border-accent ring-2 ring-accent/15"
              : "border-border hover:border-border-strong"
          )}
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <Layers
              className="h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 text-[11px] text-subtle">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: currentSubject?.accent ?? "var(--accent)",
                  }}
                  aria-hidden="true"
                />
                <span>{currentSubject?.name}</span>
              </span>
              <span className="block truncate text-xs font-semibold text-foreground">
                {currentTrack?.title ?? "সব পাঠ নির্বাচন করুন"}
              </span>
            </span>
          </span>

          <span className="flex shrink-0 items-center gap-1.5 rounded-lg bg-surface-muted px-2 py-1 text-[11px] font-medium text-foreground">
            {mobileOpen ? (
              <>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>বন্ধ</span>
              </>
            ) : (
              <>
                <span>সব পাঠ</span>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            )}
          </span>
        </button>

        {mobileOpen ? (
          <div className="mt-2 rounded-2xl border border-border bg-surface-muted/60 p-2.5 backdrop-blur-sm">
            {renderTree()}
          </div>
        ) : null}
      </div>

      {/* Desktop sticky left sidebar: nested inline accordion inside a single contained box */}
      <aside
        aria-label="বিষয়, অধ্যায় ও পাঠ নেভিগেশন"
        className="hidden lg:block"
      >
        <div className="max-h-[calc(100vh-6rem)] overflow-y-auto overscroll-contain rounded-2xl border border-border/90 bg-surface-muted/40 p-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {renderTree()}
        </div>
      </aside>
    </div>
  );
}
