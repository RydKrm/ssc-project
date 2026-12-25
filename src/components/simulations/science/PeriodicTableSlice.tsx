"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import {
  CATEGORY_META,
  PERIODIC_ELEMENTS,
  type PeriodicElement,
} from "@/data/periodicElements";
import { cn, toBanglaDigits } from "@/lib/utils";

export type PeriodicTableSliceVariant =
  | "grid-overview"
  | "periods"
  | "groups"
  | "lanthanides-actinides"
  | "period3-trend"
  | "group-similarity";

interface PeriodicTableSliceProps {
  variant: PeriodicTableSliceVariant;
}

function MiniTile({
  el,
  onSelect,
  selectedZ,
  subtitle,
  compact = false,
}: {
  el: PeriodicElement;
  onSelect?: (el: PeriodicElement) => void;
  selectedZ?: number | null;
  subtitle?: string;
  compact?: boolean;
}) {
  const meta = CATEGORY_META[el.category];
  const isSelected = selectedZ === el.z;

  return (
    <button
      type="button"
      onClick={() => onSelect?.(el)}
      onMouseEnter={() => onSelect?.(el)}
      title={`${el.nameBn} (${el.nameEn}) · Z=${el.z} · ভর ${el.mass}`}
      className={cn(
        "flex shrink-0 cursor-pointer flex-col items-center justify-center rounded-md border text-center transition-all hover:z-10 hover:scale-[1.06] focus:outline-none",
        compact ? "h-[42px] w-[40px] px-0.5" : "h-[54px] w-[52px] px-1",
        meta.bg,
        meta.border,
        isSelected && "ring-2 ring-white/90 border-white scale-[1.05]"
      )}
    >
      <span
        className={cn(
          "font-mono leading-none font-bold",
          compact ? "text-[7.5px]" : "text-[8.5px]",
          meta.text
        )}
      >
        {el.z}
      </span>
      <span
        className={cn(
          "mt-0.5 leading-none font-extrabold text-white",
          compact ? "text-[12px]" : "text-[15px]"
        )}
      >
        {el.symbol}
      </span>
      {subtitle ? (
        <span className="mt-0.5 w-full truncate text-[6.5px] leading-none text-slate-200/90">
          {subtitle}
        </span>
      ) : (
        <span
          className={cn(
            "mt-0.5 w-full truncate leading-none text-slate-200/90",
            compact ? "text-[6.5px]" : "text-[7.5px]"
          )}
        >
          {el.nameBn.split(" ")[0]}
        </span>
      )}
    </button>
  );
}

function ActiveReadout({ el }: { el: PeriodicElement | null }) {
  if (!el) return null;
  const meta = CATEGORY_META[el.category];
  return (
    <div className="border-t border-slate-800 bg-slate-900/90 px-3.5 py-2 text-[11px] text-slate-200">
      <strong className="text-white">
        {el.nameBn} ({el.nameEn})
      </strong>{" "}
      · প্রতীক <strong className="text-white">{el.symbol}</strong> · Z=
      {toBanglaDigits(el.z)} · ভর {el.mass} · পর্যায়{" "}
      {toBanglaDigits(el.period)} · গ্রুপ{" "}
      {el.group !== null ? toBanglaDigits(el.group) : "—"} ·{" "}
      <span className={meta.text}>{meta.label}</span>
    </div>
  );
}

const byPeriod = (p: number) =>
  PERIODIC_ELEMENTS.filter((el) => el.period === p && el.row <= 7).sort(
    (a, b) => a.col - b.col
  );

const byGroup = (g: number) =>
  PERIODIC_ELEMENTS.filter((el) => el.group === g && el.row <= 7).sort(
    (a, b) => a.row - b.row
  );

const LANTHANIDES = PERIODIC_ELEMENTS.filter(
  (el) => el.category === "lanthanide"
).sort((a, b) => a.z - b.z);

const ACTINIDES = PERIODIC_ELEMENTS.filter(
  (el) => el.category === "actinide"
).sort((a, b) => a.z - b.z);

const PERIOD_3_ROLES: Record<number, { label: string; color: string }> = {
  11: { label: "তীব্র ধাতু", color: "text-rose-300" },
  12: { label: "ধাতু", color: "text-orange-300" },
  13: { label: "হালকা ধাতু", color: "text-teal-300" },
  14: { label: "উপধাতু", color: "text-emerald-300" },
  15: { label: "অধাতু", color: "text-sky-300" },
  16: { label: "অধাতু", color: "text-sky-300" },
  17: { label: "হ্যালোজেন", color: "text-indigo-300" },
  18: { label: "নিষ্ক্রিয়", color: "text-purple-300" },
};

export function PeriodicTableSlice({ variant }: PeriodicTableSliceProps) {
  const [selected, setSelected] = useState<PeriodicElement | null>(null);
  const [showGroup3FBlock, setShowGroup3FBlock] = useState(true);

  if (variant === "grid-overview") {
    const groups = Array.from({ length: 18 }, (_, i) => i + 1);
    const periods = Array.from({ length: 7 }, (_, i) => i + 1);

    return (
      <div className="my-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/70 px-3.5 py-2 text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-sky-300">
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            পর্যায় (বাম → ডানে ৭টি সারি)
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            গ্রুপ (উপর ↓ নিচে ১৮টি কলাম)
          </span>
        </div>

        <div className="overflow-x-auto px-3 py-3">
          <div
            className="mx-auto grid min-w-[540px] max-w-[760px] gap-[3px]"
            style={{ gridTemplateColumns: "24px repeat(18, minmax(24px, 1fr))" }}
          >
            {groups.map((g) => (
              <div
                key={`gh-${g}`}
                style={{ gridRow: 1, gridColumn: g + 1 }}
                className="text-center text-[8.5px] font-bold text-amber-300/90"
              >
                {g}
              </div>
            ))}
            {periods.map((p) => (
              <div
                key={`ph-${p}`}
                style={{ gridRow: p + 1, gridColumn: 1 }}
                className="flex items-center justify-center text-[9px] font-bold text-sky-300/90"
              >
                {p}
              </div>
            ))}
            {PERIODIC_ELEMENTS.filter((el) => el.row <= 7).map((el) => {
              const meta = CATEGORY_META[el.category];
              return (
                <button
                  key={el.z}
                  type="button"
                  onMouseEnter={() => setSelected(el)}
                  onClick={() => setSelected(el)}
                  style={{ gridRow: el.row + 1, gridColumn: el.col + 1 }}
                  className={cn(
                    "flex h-[24px] cursor-pointer items-center justify-center rounded-[3px] border text-[8.5px] font-bold text-white transition-transform hover:z-10 hover:scale-125",
                    meta.bg,
                    meta.border
                  )}
                  title={`${el.nameBn} (${el.symbol})`}
                >
                  {el.symbol}
                </button>
              );
            })}
            <div
              style={{ gridRow: 7, gridColumn: 4 }}
              className="flex h-[24px] items-center justify-center rounded-[3px] border border-dashed border-pink-400/60 bg-pink-500/20 text-[6.5px] font-bold text-pink-200"
            >
              La
            </div>
            <div
              style={{ gridRow: 8, gridColumn: 4 }}
              className="flex h-[24px] items-center justify-center rounded-[3px] border border-dashed border-fuchsia-400/60 bg-fuchsia-500/20 text-[6.5px] font-bold text-fuchsia-200"
            >
              Ac
            </div>
          </div>
        </div>
        <ActiveReadout el={selected} />
      </div>
    );
  }

  if (variant === "periods") {
    const counts = [2, 8, 8, 18, 18, 32, 32];
    return (
      <div className="my-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/70 px-3.5 py-2 text-[11px]">
          <span className="font-semibold text-sky-300">
            পর্যায় সারণির প্রতিটি পর্যায় (সারি ১ থেকে ৭) — সরাসরি কাটআউট
          </span>
          <span className="text-slate-400">
            মোট: ২ + ৮ + ৮ + ১৮ + ১৮ + ৩২ + ৩২ = ১১৮
          </span>
        </div>

        <div className="space-y-2.5 overflow-x-auto p-3.5">
          {[1, 2, 3, 4, 5, 6, 7].map((p) => {
            const rowEls = byPeriod(p);
            const hasLa = p === 6;
            const hasAc = p === 7;
            const count = counts[p - 1];

            return (
              <div
                key={p}
                className="flex min-w-max items-center gap-2 rounded-lg border border-slate-800/80 bg-slate-900/40 px-2.5 py-2"
              >
                <div className="w-[78px] shrink-0">
                  <div className="text-[11px] font-bold text-sky-300">
                    পর্যায় {toBanglaDigits(p)}
                  </div>
                  <div className="text-[10px] font-semibold text-emerald-300">
                    {toBanglaDigits(count)}টি মৌল
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  {rowEls.map((el) => (
                    <div key={el.z} className="contents">
                      {hasLa && el.z === 72 && (
                        <div className="flex h-[42px] shrink-0 flex-col items-center justify-center rounded-md border border-dashed border-pink-400/70 bg-pink-500/20 px-2 text-center">
                          <span className="text-[8px] font-bold text-pink-200">
                            57–71
                          </span>
                          <span className="text-[7px] text-pink-300">
                            +১৫টি (La–Lu)
                          </span>
                        </div>
                      )}
                      {hasAc && el.z === 104 && (
                        <div className="flex h-[42px] shrink-0 flex-col items-center justify-center rounded-md border border-dashed border-fuchsia-400/70 bg-fuchsia-500/20 px-2 text-center">
                          <span className="text-[8px] font-bold text-fuchsia-200">
                            89–103
                          </span>
                          <span className="text-[7px] text-fuchsia-300">
                            +১৫টি (Ac–Lr)
                          </span>
                        </div>
                      )}
                      <MiniTile
                        el={el}
                        compact
                        onSelect={setSelected}
                        selectedZ={selected?.z}
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <ActiveReadout el={selected} />
      </div>
    );
  }

  if (variant === "groups") {
    const g1 = byGroup(1);
    const g2 = byGroup(2);
    const g3 = byGroup(3);
    const g4to12 = [4, 5, 6, 7, 8, 9, 10, 11, 12];
    const g13to17 = [13, 14, 15, 16, 17];
    const g18 = byGroup(18);

    return (
      <div className="my-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/70 px-3.5 py-2 text-[11px]">
          <span className="font-semibold text-amber-300">
            পর্যায় সারণির গ্রুপগুলো (কলাম ১ থেকে ১৮) — সরাসরি কাটআউট
          </span>
          <span className="text-slate-400">
            মোট: ৭ + ৬ + ৩২ + ৩৬ + ৩০ + ৭ = ১১৮
          </span>
        </div>

        <div className="space-y-3 p-3.5">
          {/* Top row: Group 1, Group 2, Group 3, Group 18 */}
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Group 1 */}
            <div className="rounded-lg border border-slate-800 bg-slate-900/45 p-2.5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold text-amber-300">গ্রুপ ১</span>
                <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                  ৭টি মৌল
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {g1.map((el) => (
                  <MiniTile
                    key={el.z}
                    el={el}
                    compact
                    onSelect={setSelected}
                    selectedZ={selected?.z}
                  />
                ))}
              </div>
            </div>

            {/* Group 2 */}
            <div className="rounded-lg border border-slate-800 bg-slate-900/45 p-2.5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold text-amber-300">গ্রুপ ২</span>
                <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                  ৬টি মৌল
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {g2.map((el) => (
                  <MiniTile
                    key={el.z}
                    el={el}
                    compact
                    onSelect={setSelected}
                    selectedZ={selected?.z}
                  />
                ))}
              </div>
              <p className="mt-1.5 text-[10px] text-slate-400">
                পর্যায় ১ খালি, ২–৭ পর্যন্ত।
              </p>
            </div>

            {/* Group 18 */}
            <div className="rounded-lg border border-slate-800 bg-slate-900/45 p-2.5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold text-amber-300">গ্রুপ ১৮</span>
                <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                  ৭টি মৌল
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {g18.map((el) => (
                  <MiniTile
                    key={el.z}
                    el={el}
                    compact
                    onSelect={setSelected}
                    selectedZ={selected?.z}
                  />
                ))}
              </div>
            </div>

            {/* Group 3 summary */}
            <div className="rounded-lg border border-pink-500/40 bg-pink-500/10 p-2.5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold text-pink-200">গ্রুপ ৩</span>
                <span className="rounded bg-pink-500/25 px-1.5 py-0.5 text-[10px] font-bold text-pink-100">
                  ৩২টি মৌল!
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1">
                {g3.map((el) => (
                  <MiniTile
                    key={el.z}
                    el={el}
                    compact
                    onSelect={setSelected}
                    selectedZ={selected?.z}
                  />
                ))}
                <span className="rounded border border-dashed border-pink-400/60 bg-pink-500/20 px-1.5 py-1 text-[9px] font-bold text-pink-200">
                  +১৫ (La)
                </span>
                <span className="rounded border border-dashed border-fuchsia-400/60 bg-fuchsia-500/20 px-1.5 py-1 text-[9px] font-bold text-fuchsia-200">
                  +১৫ (Ac)
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowGroup3FBlock((prev) => !prev)}
                className="mt-2 cursor-pointer text-[10px] font-semibold text-pink-200 underline underline-offset-2 hover:text-white"
              >
                {showGroup3FBlock
                  ? "৩০টি মৌল লুকাও"
                  : "বাকি ৩০টি মৌল এখানে খোলো"}
              </button>
            </div>
          </div>

          {/* Expandable Group 3 f-block visual proof */}
          {showGroup3FBlock && (
            <div className="space-y-2 rounded-lg border border-pink-500/35 bg-slate-900/60 p-3">
              <div className="text-[11px] font-bold text-pink-200">
                গ্রুপ ৩-এর ভেতরের বাকি ৩০টি মৌল (২ + ১৫ + ১৫ = ৩২টি):
              </div>
              <div className="overflow-x-auto pb-1">
                <div className="flex min-w-max items-center gap-1">
                  <span className="w-[82px] shrink-0 text-[10px] font-semibold text-pink-300">
                    ৫৭–৭১ (১৫টি):
                  </span>
                  {LANTHANIDES.map((el) => (
                    <MiniTile
                      key={el.z}
                      el={el}
                      compact
                      onSelect={setSelected}
                      selectedZ={selected?.z}
                    />
                  ))}
                </div>
              </div>
              <div className="overflow-x-auto pb-1">
                <div className="flex min-w-max items-center gap-1">
                  <span className="w-[82px] shrink-0 text-[10px] font-semibold text-fuchsia-300">
                    ৮৯–১০৩ (১৫টি):
                  </span>
                  {ACTINIDES.map((el) => (
                    <MiniTile
                      key={el.z}
                      el={el}
                      compact
                      onSelect={setSelected}
                      selectedZ={selected?.z}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Groups 4-12 and 13-17 */}
          <div className="grid gap-2.5 lg:grid-cols-2">
            <div className="rounded-lg border border-slate-800 bg-slate-900/45 p-2.5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-amber-300">
                  গ্রুপ ৪ থেকে ১২ (৪টি করে)
                </span>
                <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-200">
                  ৯ × ৪ = ৩৬টি
                </span>
              </div>
              <div className="overflow-x-auto">
                <div className="flex min-w-max gap-1.5">
                  {g4to12.map((g) => (
                    <div key={g} className="flex flex-col items-center gap-1">
                      <span className="text-[9px] font-bold text-slate-400">
                        গ্রু-{toBanglaDigits(g)}
                      </span>
                      {byGroup(g).map((el) => (
                        <MiniTile
                          key={el.z}
                          el={el}
                          compact
                          onSelect={setSelected}
                          selectedZ={selected?.z}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-900/45 p-2.5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-amber-300">
                  গ্রুপ ১৩ থেকে ১৭ (৬টি করে)
                </span>
                <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[10px] font-bold text-sky-200">
                  ৫ × ৬ = ৩০টি
                </span>
              </div>
              <div className="overflow-x-auto">
                <div className="flex min-w-max gap-1.5">
                  {g13to17.map((g) => (
                    <div key={g} className="flex flex-col items-center gap-1">
                      <span className="text-[9px] font-bold text-slate-400">
                        গ্রু-{toBanglaDigits(g)}
                      </span>
                      {byGroup(g).map((el) => (
                        <MiniTile
                          key={el.z}
                          el={el}
                          compact
                          onSelect={setSelected}
                          selectedZ={selected?.z}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <ActiveReadout el={selected} />
      </div>
    );
  }

  if (variant === "lanthanides-actinides") {
    return (
      <div className="my-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100 shadow-xs">
        <div className="border-b border-slate-800 bg-slate-900/70 px-3.5 py-2 text-[11px] font-semibold text-pink-300">
          মূল ছকের নিচে আলাদা রাখা ২টি সারি — ল্যান্থানাইড (১৫টি) ও অ্যাক্টিনাইড (১৫টি)
        </div>

        <div className="space-y-3 p-3.5">
          <div className="overflow-x-auto pb-1">
            <div className="mb-1.5 flex items-center gap-2 text-[11px]">
              <span className="font-bold text-pink-300">
                ল্যান্থানাইড সিরিজ (৫৭–৭১)
              </span>
              <span className="rounded bg-pink-500/20 px-1.5 py-0.5 text-[9.5px] font-semibold text-pink-200">
                পর্যায় ৬ · গ্রুপ ৩
              </span>
            </div>
            <div className="flex min-w-max gap-1">
              {LANTHANIDES.map((el) => (
                <MiniTile
                  key={el.z}
                  el={el}
                  onSelect={setSelected}
                  selectedZ={selected?.z}
                />
              ))}
            </div>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="mb-1.5 flex items-center gap-2 text-[11px]">
              <span className="font-bold text-fuchsia-300">
                অ্যাক্টিনাইড সিরিজ (৮৯–১০৩)
              </span>
              <span className="rounded bg-fuchsia-500/20 px-1.5 py-0.5 text-[9.5px] font-semibold text-fuchsia-200">
                পর্যায় ৭ · গ্রুপ ৩
              </span>
            </div>
            <div className="flex min-w-max gap-1">
              {ACTINIDES.map((el) => (
                <MiniTile
                  key={el.z}
                  el={el}
                  onSelect={setSelected}
                  selectedZ={selected?.z}
                />
              ))}
            </div>
          </div>
        </div>
        <ActiveReadout el={selected} />
      </div>
    );
  }

  if (variant === "period3-trend") {
    const p3 = byPeriod(3);
    return (
      <div className="my-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100 shadow-xs">
        <div className="border-b border-slate-800 bg-slate-900/70 px-3.5 py-2 text-[11px] font-semibold text-sky-300">
          পর্যায় ৩-এর কাটআউট: বাম থেকে ডানে ধর্মের ক্রমপরিবর্তন (Na → Ar)
        </div>

        <div className="overflow-x-auto p-3.5">
          <div className="mx-auto min-w-[490px] max-w-[660px]">
            <div className="flex items-center justify-between gap-2">
              {p3.map((el) => {
                const role = PERIOD_3_ROLES[el.z];
                return (
                  <div key={el.z} className="flex flex-1 flex-col items-center gap-1.5">
                    <MiniTile
                      el={el}
                      onSelect={setSelected}
                      selectedZ={selected?.z}
                    />
                    {role && (
                      <span
                        className={cn(
                          "text-center text-[9.5px] font-bold whitespace-nowrap",
                          role.color
                        )}
                      >
                        {role.label}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className="shrink-0 text-[10px] font-bold text-rose-300">
                ধাতব ধর্ম বেশি
              </span>
              <div className="h-2 flex-1 rounded-full bg-gradient-to-r from-rose-500 via-emerald-400 to-purple-500" />
              <span className="shrink-0 text-[10px] font-bold text-sky-300">
                অধাতব ধর্ম বেশি → নিষ্ক্রিয়
              </span>
            </div>
          </div>
        </div>
        <ActiveReadout el={selected} />
      </div>
    );
  }

  // variant === "group-similarity"
  const demoColumns = [
    {
      group: 1,
      title: "গ্রুপ ১ (ক্ষার ধাতু)",
      elements: byGroup(1).filter((el) => el.z !== 1),
      note: "সবই নরম ধাতু, পানির সাথে তীব্র বিক্রিয়া করে ক্ষার তৈরি করে।",
      accent: "text-rose-300 border-rose-500/35",
    },
    {
      group: 2,
      title: "গ্রুপ ২ (মৃৎক্ষার)",
      elements: byGroup(2),
      note: "মাটিতে যৌগ হিসেবে থাকে ও ক্ষারীয় ধর্ম দেখায়।",
      accent: "text-orange-300 border-orange-500/35",
    },
    {
      group: 17,
      title: "গ্রুপ ১৭ (হ্যালোজেন)",
      elements: byGroup(17),
      note: "ধাতুর সাথে মিলে লবণ (যেমন NaCl, KBr) তৈরি করে।",
      accent: "text-indigo-300 border-indigo-500/35",
    },
    {
      group: 18,
      title: "গ্রুপ ১৮ (নিষ্ক্রিয়)",
      elements: byGroup(18),
      note: "শেষ স্তর পূর্ণ থাকায় সাধারণত বিক্রিয়া করে না।",
      accent: "text-purple-300 border-purple-500/35",
    },
  ];

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100 shadow-xs">
      <div className="border-b border-slate-800 bg-slate-900/70 px-3.5 py-2 text-[11px] font-semibold text-amber-300">
        পাশাপাশি ৪টি গ্রুপের কাটআউট — একই কলাম = একই ধরনের ধর্ম!
      </div>

      <div className="grid gap-3 p-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {demoColumns.map((col) => (
          <div
            key={col.group}
            className={cn(
              "flex flex-col rounded-lg border bg-slate-900/50 p-2.5",
              col.accent.split(" ")[1]
            )}
          >
            <div className={cn("mb-2 text-center text-xs font-bold", col.accent.split(" ")[0])}>
              {col.title}
            </div>
            <div className="flex flex-col items-center gap-1">
              {col.elements.map((el) => (
                <MiniTile
                  key={el.z}
                  el={el}
                  compact
                  onSelect={setSelected}
                  selectedZ={selected?.z}
                />
              ))}
            </div>
            <p className="mt-2.5 text-center text-[10px] leading-snug text-slate-300">
              {col.note}
            </p>
          </div>
        ))}
      </div>
      <ActiveReadout el={selected} />
    </div>
  );
}
