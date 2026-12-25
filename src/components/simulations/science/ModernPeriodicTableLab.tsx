"use client";

import { useEffect, useMemo, useState } from "react";
import { Maximize2, Minimize2, RotateCcw, Search, X } from "lucide-react";
import {
  CATEGORY_META,
  PERIODIC_ELEMENTS,
  type ElementCategory,
  type PeriodicElement,
} from "@/data/periodicElements";
import { cn, toBanglaDigits } from "@/lib/utils";

const CATEGORY_ORDER: ElementCategory[] = [
  "alkali",
  "alkaline",
  "transition",
  "post-transition",
  "metalloid",
  "nonmetal",
  "halogen",
  "noble",
  "lanthanide",
  "actinide",
];

const BLOCK_OPTIONS: Array<{ id: "all" | "s" | "p" | "d" | "f"; label: string }> = [
  { id: "all", label: "সব ব্লক" },
  { id: "s", label: "s-ব্লক" },
  { id: "p", label: "p-ব্লক" },
  { id: "d", label: "d-ব্লক" },
  { id: "f", label: "f-ব্লক" },
];

const STATE_OPTIONS: Array<{
  id: "all" | "কঠিন" | "তরল" | "গ্যাস";
  label: string;
  dot: string;
}> = [
  { id: "all", label: "সব অবস্থা", dot: "bg-slate-400" },
  { id: "কঠিন", label: "কঠিন", dot: "bg-slate-300" },
  { id: "তরল", label: "তরল", dot: "bg-cyan-400" },
  { id: "গ্যাস", label: "গ্যাস", dot: "bg-emerald-400" },
];

const GROUPS = Array.from({ length: 18 }, (_, i) => i + 1);
const PERIODS = Array.from({ length: 7 }, (_, i) => i + 1);

const STATE_STYLE: Record<PeriodicElement["state"], string> = {
  কঠিন: "border-slate-500/40 bg-slate-500/15 text-slate-200",
  তরল: "border-cyan-400/50 bg-cyan-500/15 text-cyan-200",
  গ্যাস: "border-emerald-400/50 bg-emerald-500/15 text-emerald-200",
};

const BLOCK_STYLE: Record<PeriodicElement["block"], string> = {
  s: "border-rose-400/40 bg-rose-500/15 text-rose-200",
  p: "border-sky-400/40 bg-sky-500/15 text-sky-200",
  d: "border-amber-400/40 bg-amber-500/15 text-amber-200",
  f: "border-pink-400/40 bg-pink-500/15 text-pink-200",
};

const DEFAULT_ELEMENT_Z = 26; // Iron (Fe)

function getApproxNeutrons(el: PeriodicElement): number {
  const parsed = Number.parseFloat(el.mass);
  if (Number.isNaN(parsed)) return 0;
  return Math.max(0, Math.round(parsed) - el.z);
}

export function ModernPeriodicTableLab() {
  const [selectedZ, setSelectedZ] = useState<number>(DEFAULT_ELEMENT_Z);
  const [hoveredZ, setHoveredZ] = useState<number | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<ElementCategory | "all">("all");
  const [blockFilter, setBlockFilter] = useState<"all" | "s" | "p" | "d" | "f">("all");
  const [stateFilter, setStateFilter] = useState<"all" | "কঠিন" | "তরল" | "গ্যাস">("all");
  const [query, setQuery] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!isFullscreen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsFullscreen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullscreen]);

  const elementByZ = useMemo(() => {
    const map = new Map<number, PeriodicElement>();
    for (const el of PERIODIC_ELEMENTS) {
      map.set(el.z, el);
    }
    return map;
  }, []);

  const activeZ = hoveredZ ?? selectedZ;
  const activeElement = elementByZ.get(activeZ) ?? PERIODIC_ELEMENTS[0];
  const activeMeta = CATEGORY_META[activeElement.category];
  const activeNeutrons = getApproxNeutrons(activeElement);

  const normalizedQuery = query.trim().toLowerCase();

  const matchingSet = useMemo(() => {
    const matches = new Set<number>();
    for (const el of PERIODIC_ELEMENTS) {
      if (categoryFilter !== "all" && el.category !== categoryFilter) continue;
      if (blockFilter !== "all" && el.block !== blockFilter) continue;
      if (stateFilter !== "all" && el.state !== stateFilter) continue;
      if (normalizedQuery.length > 0) {
        const hitZ = String(el.z) === normalizedQuery || String(el.z).startsWith(normalizedQuery);
        const hitSymbol = el.symbol.toLowerCase().includes(normalizedQuery);
        const hitEn = el.nameEn.toLowerCase().includes(normalizedQuery);
        const hitBn = el.nameBn.toLowerCase().includes(normalizedQuery);
        if (!hitZ && !hitSymbol && !hitEn && !hitBn) continue;
      }
      matches.add(el.z);
    }
    return matches;
  }, [categoryFilter, blockFilter, stateFilter, normalizedQuery]);

  const hasFilter =
    categoryFilter !== "all" ||
    blockFilter !== "all" ||
    stateFilter !== "all" ||
    normalizedQuery.length > 0;

  const resetFilters = () => {
    setCategoryFilter("all");
    setBlockFilter("all");
    setStateFilter("all");
    setQuery("");
  };

  const toggleCategory = (cat: ElementCategory) => {
    setCategoryFilter((prev) => (prev === cat ? "all" : cat));
  };

  return (
    <div
      className={cn(
        "border-border bg-surface",
        isFullscreen
          ? "fixed inset-0 z-[100] flex h-dvh w-screen flex-col overflow-hidden"
          : "my-6 overflow-hidden rounded-2xl border shadow-xs"
      )}
    >
      {/* Header, Search & Fullscreen Toggle */}
      <div className="flex shrink-0 flex-col gap-3 border-b border-border bg-surface-muted/50 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            ইন্টারেক্টিভ আধুনিক পর্যায় সারণি · ১১৮টি মৌল (IUPAC)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            আসল ১৮টি গ্রুপ × ৭টি পর্যায়ের ছক (ক্লিক বা হোভার করে প্রতিটি মৌল দেখো)
          </h4>
        </div>

        <div className="flex w-full items-center gap-2 sm:w-auto">
          <div className="relative min-w-0 flex-1 sm:w-64 sm:flex-none">
            <Search
              className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="খোঁজো: Fe, লোহা, Carbon, 26..."
              aria-label="মৌল খুঁজুন"
              className="w-full rounded-lg border border-border bg-surface py-1.5 pr-8 pl-8 text-xs text-foreground placeholder:text-muted/80 focus:border-accent focus:outline-none"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="খোঁজা মুছে ফেলুন"
                className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-muted hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsFullscreen((prev) => !prev)}
            aria-label={isFullscreen ? "ফুল স্ক্রিন বন্ধ করো" : "ফুল স্ক্রিনে দেখো"}
            aria-pressed={isFullscreen}
            title={isFullscreen ? "ফুল স্ক্রিন বন্ধ করো (Esc)" : "ফুল স্ক্রিনে দেখো"}
            className={cn(
              "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors",
              isFullscreen
                ? "border-accent bg-accent text-white hover:opacity-90"
                : "border-border bg-surface text-foreground hover:border-border-strong hover:bg-surface-muted"
            )}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>বন্ধ করো</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ফুল স্ক্রিন</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Selected / Hovered Element Detail Panel */}
      <div className="shrink-0 border-b border-border bg-slate-950/95 px-4 py-3.5 text-slate-100">
        <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center">
          {/* Large Element Tile Preview */}
          <div
            className={cn(
              "flex h-24 w-24 shrink-0 flex-col justify-between rounded-xl border-2 p-2.5 transition-colors",
              activeMeta.bg,
              activeMeta.border
            )}
          >
            <div className="flex items-start justify-between text-[11px] font-bold">
              <span className={activeMeta.text}>{toBanglaDigits(activeElement.z)}</span>
              <span className="font-mono text-[10px] text-slate-300/90">
                {activeElement.block}-ব্লক
              </span>
            </div>
            <div className="text-center">
              <div className="text-2xl leading-none font-extrabold tracking-tight text-white">
                {activeElement.symbol}
              </div>
              <div className="mt-1 truncate text-[10px] font-medium text-slate-200/90">
                {activeElement.mass}
              </div>
            </div>
          </div>

          {/* Info & Stats */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h5 className="text-lg font-extrabold tracking-tight text-white">
                {activeElement.nameBn}
              </h5>
              <span className="text-xs font-medium text-slate-400">
                ({activeElement.nameEn})
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                  activeMeta.bg,
                  activeMeta.border,
                  activeMeta.text
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", activeMeta.dot)} />
                {activeMeta.label}
              </span>
              <span
                className={cn(
                  "rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                  STATE_STYLE[activeElement.state]
                )}
              >
                {activeElement.state}
              </span>
              <span
                className={cn(
                  "rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                  BLOCK_STYLE[activeElement.block]
                )}
              >
                {activeElement.block}-ব্লক
              </span>
              <span className="ml-auto text-[10px] font-medium text-slate-400">
                {hoveredZ !== null && hoveredZ !== selectedZ
                  ? "হোভার প্রিভিউ (পিন করতে ক্লিক করো)"
                  : "নির্বাচিত মৌল"}
              </span>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              <div className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5">
                <div className="text-[10px] text-slate-400">পারমাণবিক সংখ্যা (Z)</div>
                <div className="text-sm font-bold text-white">
                  {toBanglaDigits(activeElement.z)}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5">
                <div className="text-[10px] text-slate-400">পারমাণবিক ভর</div>
                <div className="font-mono text-sm font-bold text-white">
                  {activeElement.mass}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5">
                <div className="text-[10px] text-slate-400">প্রোটন / ইলেকট্রন</div>
                <div className="text-sm font-bold text-white">
                  {toBanglaDigits(activeElement.z)} / {toBanglaDigits(activeElement.z)}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5">
                <div className="text-[10px] text-slate-400">নিউট্রন (প্রায়)</div>
                <div className="text-sm font-bold text-white">
                  {toBanglaDigits(activeNeutrons)}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5">
                <div className="text-[10px] text-slate-400">পর্যায় (সারি)</div>
                <div className="text-sm font-bold text-white">
                  {toBanglaDigits(activeElement.period)}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5">
                <div className="text-[10px] text-slate-400">গ্রুপ (কলাম)</div>
                <div className="text-sm font-bold text-white">
                  {activeElement.group !== null ? toBanglaDigits(activeElement.group) : "—"}
                  {activeElement.category === "lanthanide" && (
                    <span className="ml-1 text-[10px] font-normal text-pink-300">(f)</span>
                  )}
                  {activeElement.category === "actinide" && (
                    <span className="ml-1 text-[10px] font-normal text-fuchsia-300">(f)</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category, Block & State Filters */}
      <div className="shrink-0 space-y-2 border-b border-border bg-surface-muted/30 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCategoryFilter("all")}
            className={cn(
              "cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
              categoryFilter === "all"
                ? "border-accent bg-accent text-white"
                : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
            )}
          >
            সব মৌল (১১৮)
          </button>
          {CATEGORY_ORDER.map((cat) => {
            const meta = CATEGORY_META[cat];
            const isActive = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => toggleCategory(cat)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all",
                  isActive
                    ? "border-slate-300 bg-slate-900 text-white shadow-xs"
                    : "border-border bg-surface text-foreground/85 hover:border-border-strong"
                )}
              >
                <span className={cn("h-2 w-2 rounded-full", meta.dot)} />
                <span>{meta.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {BLOCK_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  setBlockFilter((prev) =>
                    prev === opt.id && opt.id !== "all" ? "all" : opt.id
                  )
                }
                className={cn(
                  "cursor-pointer rounded-md border px-2 py-0.5 text-[10px] font-semibold transition-colors",
                  blockFilter === opt.id
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-surface text-muted hover:text-foreground"
                )}
              >
                {opt.label}
              </button>
            ))}

            <span className="mx-1 hidden h-3.5 w-px bg-border sm:inline-block" />

            {STATE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  setStateFilter((prev) =>
                    prev === opt.id && opt.id !== "all" ? "all" : opt.id
                  )
                }
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-semibold transition-colors",
                  stateFilter === opt.id
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-surface text-muted hover:text-foreground"
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", opt.dot)} />
                <span>{opt.label}</span>
              </button>
            ))}
          </div>

          {hasFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-surface px-2 py-0.5 text-[10px] font-semibold text-accent hover:border-accent"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              ফিল্টার রিসেট
            </button>
          )}
        </div>
      </div>

      {/* Exact Real 18-Column Modern Periodic Table Grid */}
      <div
        className={cn(
          "bg-slate-950 px-3 py-4 sm:px-4",
          isFullscreen ? "flex-1 overflow-auto" : "overflow-x-auto"
        )}
      >
        <div
          className={cn(
            "mx-auto grid min-w-[960px] gap-[3px]",
            isFullscreen ? "max-w-none w-full gap-1" : "max-w-[1260px]"
          )}
          style={{
            gridTemplateColumns: "28px repeat(18, minmax(47px, 1fr))",
          }}
        >
          {/* Corner label */}
          <div
            style={{ gridRow: 1, gridColumn: 1 }}
            className="flex items-end justify-center pb-1 text-[8px] font-semibold text-slate-500"
            title="পর্যায় ও গ্রুপ"
          >
            পর্যায়↓
          </div>

          {/* Group numbers 1..18 */}
          {GROUPS.map((g) => {
            const isGroupActive = activeElement.group === g;
            return (
              <div
                key={`g-${g}`}
                style={{ gridRow: 1, gridColumn: g + 1 }}
                className={cn(
                  "flex items-center justify-center rounded-md py-1 text-[10px] font-bold transition-colors",
                  isGroupActive
                    ? "bg-white/15 text-white"
                    : "text-slate-400"
                )}
              >
                {toBanglaDigits(g)}
              </div>
            );
          })}

          {/* Period numbers 1..7 */}
          {PERIODS.map((p) => {
            const isPeriodActive = activeElement.period === p;
            return (
              <div
                key={`p-${p}`}
                style={{ gridRow: p + 1, gridColumn: 1 }}
                className={cn(
                  "flex items-center justify-center rounded-md text-[11px] font-bold transition-colors",
                  isPeriodActive
                    ? "bg-white/15 text-white"
                    : "text-slate-400"
                )}
              >
                {toBanglaDigits(p)}
              </div>
            );
          })}

          {/* Instructional tile key inside empty gap above transition metals */}
          <div
            style={{ gridRow: "2 / 4", gridColumn: "4 / 13" }}
            className="flex items-center justify-center gap-4 px-3 py-1"
          >
            <div className="flex h-[74px] w-[72px] shrink-0 flex-col justify-between rounded-lg border border-sky-400/50 bg-sky-500/15 p-1.5 text-left">
              <div className="flex items-center justify-between text-[9px] font-bold text-sky-200">
                <span>6</span>
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
              </div>
              <div className="text-center text-lg leading-none font-extrabold text-white">
                C
              </div>
              <div className="text-center text-[8px] leading-tight text-slate-200">
                কার্বন
              </div>
              <div className="text-center font-mono text-[8px] text-slate-300">
                12.01
              </div>
            </div>
            <div className="space-y-1 text-[10px] leading-snug text-slate-300">
              <div className="text-[11px] font-bold text-white">
                একটি ঘর কীভাবে পড়বে?
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono font-bold text-sky-300">6</span>
                <span>→ পারমাণবিক সংখ্যা (Z)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-white">C</span>
                <span>→ মৌলের প্রতীক ও বাংলা নাম</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-slate-200">12.01</span>
                <span>→ আপেক্ষিক পারমাণবিক ভর</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[9px] text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-300" /> কঠিন
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" /> তরল
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> গ্যাস
                </span>
              </div>
            </div>
          </div>

          {/* Placeholder cells for Lanthanides (57-71) and Actinides (89-103) */}
          <button
            type="button"
            onClick={() => toggleCategory("lanthanide")}
            style={{ gridRow: 7, gridColumn: 4 }}
            className={cn(
              "flex h-[58px] cursor-pointer flex-col items-center justify-center rounded-md border border-dashed text-center transition-all",
              categoryFilter === "lanthanide"
                ? "border-pink-300 bg-pink-500/35 text-white ring-1 ring-pink-300"
                : "border-pink-400/55 bg-pink-500/12 text-pink-200 hover:bg-pink-500/25"
            )}
            title="ল্যান্থানাইড সিরিজ হাইলাইট করো (৫৭–৭১)"
          >
            <span className="text-[9px] font-bold">57–71</span>
            <span className="text-[8px] opacity-85">La–Lu</span>
          </button>

          <button
            type="button"
            onClick={() => toggleCategory("actinide")}
            style={{ gridRow: 8, gridColumn: 4 }}
            className={cn(
              "flex h-[58px] cursor-pointer flex-col items-center justify-center rounded-md border border-dashed text-center transition-all",
              categoryFilter === "actinide"
                ? "border-fuchsia-300 bg-fuchsia-500/35 text-white ring-1 ring-fuchsia-300"
                : "border-fuchsia-400/55 bg-fuchsia-500/12 text-fuchsia-200 hover:bg-fuchsia-500/25"
            )}
            title="অ্যাক্টিনাইড সিরিজ হাইলাইট করো (৮৯–১০৩)"
          >
            <span className="text-[9px] font-bold">89–103</span>
            <span className="text-[8px] opacity-85">Ac–Lr</span>
          </button>

          {/* Spacer between main table and f-block rows */}
          <div style={{ gridRow: 9, gridColumn: "1 / 20" }} className="h-3" />

          {/* Lanthanide & Actinide Row Labels */}
          <button
            type="button"
            onClick={() => toggleCategory("lanthanide")}
            style={{ gridRow: 10, gridColumn: "1 / 5" }}
            className="flex cursor-pointer items-center justify-end pr-2 text-right text-[10px] font-semibold text-pink-300 hover:text-pink-200"
          >
            ল্যান্থানাইড (৫৭–৭১) →
          </button>

          <button
            type="button"
            onClick={() => toggleCategory("actinide")}
            style={{ gridRow: 11, gridColumn: "1 / 5" }}
            className="flex cursor-pointer items-center justify-end pr-2 text-right text-[10px] font-semibold text-fuchsia-300 hover:text-fuchsia-200"
          >
            অ্যাক্টিনাইড (৮৯–১০৩) →
          </button>

          {/* All 118 Periodic Elements */}
          {PERIODIC_ELEMENTS.map((el) => {
            const meta = CATEGORY_META[el.category];
            const isMatched = matchingSet.has(el.z);
            const isSelected = selectedZ === el.z;
            const isHovered = hoveredZ === el.z;
            const isCrosshair =
              el.row <= 7 &&
              (el.period === activeElement.period ||
                (activeElement.group !== null && el.group === activeElement.group));

            const gridRow = el.row + 1;
            const gridColumn = el.col + 1;

            const stateDot =
              el.state === "তরল"
                ? "bg-cyan-400"
                : el.state === "গ্যাস"
                  ? "bg-emerald-400"
                  : "bg-slate-400/70";

            return (
              <button
                key={el.z}
                type="button"
                onClick={() => setSelectedZ(el.z)}
                onMouseEnter={() => setHoveredZ(el.z)}
                onMouseLeave={() => setHoveredZ(null)}
                onFocus={() => setHoveredZ(el.z)}
                onBlur={() => setHoveredZ(null)}
                style={{ gridRow, gridColumn }}
                aria-label={`${el.nameBn} (${el.nameEn}), প্রতীক ${el.symbol}, পারমাণবিক সংখ্যা ${toBanglaDigits(el.z)}`}
                aria-pressed={isSelected}
                className={cn(
                  "group relative flex h-[58px] cursor-pointer flex-col justify-between overflow-hidden rounded-md border px-1 py-1 text-left transition-all duration-150 focus:outline-none",
                  meta.bg,
                  meta.border,
                  !isMatched && "opacity-20 grayscale",
                  isMatched && isCrosshair && !isSelected && !isHovered && "brightness-115",
                  isSelected && "z-20 scale-[1.07] border-white ring-2 ring-white/90 shadow-lg",
                  !isSelected && isHovered && "z-10 scale-[1.05] border-white/80 shadow-md"
                )}
              >
                <div className="flex w-full items-center justify-between leading-none">
                  <span className={cn("font-mono text-[9px] font-bold", meta.text)}>
                    {el.z}
                  </span>
                  <span className={cn("h-1.5 w-1.5 rounded-full", stateDot)} />
                </div>

                <div className="w-full truncate text-center text-[15px] leading-none font-extrabold tracking-tight text-white">
                  {el.symbol}
                </div>

                <div className="w-full space-y-0 text-center leading-none">
                  <div className="truncate text-[7.5px] font-medium text-slate-100/90">
                    {el.nameBn.split(" ")[0]}
                  </div>
                  <div className="font-mono text-[7px] text-slate-300/80">
                    {el.mass}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer status bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-border bg-surface-muted/40 px-4 py-2 text-[11px] text-muted">
        <span>
          দেখানো হচ্ছে:{" "}
          <strong className="text-foreground">
            {toBanglaDigits(matchingSet.size)} / ১১৮টি মৌল
          </strong>
          {hasFilter ? " (ফিল্টার চালু)" : ""}
        </span>
        <span className="text-[10px] sm:text-[11px]">
          {isFullscreen
            ? "কিবোর্ডের Esc চেপে অথবা উপরের 'বন্ধ করো' বাটনে ক্লিক করে সাধারণ অবস্থায় ফেরো।"
            : "মোবাইল/ছোট স্ক্রিনে ছকটি ডানে-বামে স্ক্রোল করে পুরো ১৮টি গ্রুপ দেখো।"}
        </span>
      </div>
    </div>
  );
}
