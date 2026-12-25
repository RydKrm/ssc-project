"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  CATEGORY_META,
  PERIODIC_ELEMENTS,
  type PeriodicElement,
} from "@/data/periodicElements";
import { cn, toBanglaDigits } from "@/lib/utils";

type RuleKind = "rule1-s" | "rule2-sp" | "rule3-ds" | "exception-he";

interface SubshellTerm {
  n: number;
  sub: "s" | "p" | "d" | "f";
  electrons: number;
  role: "core" | "outer-s" | "outer-p" | "inner-d";
}

interface ConfigExample {
  z: number;
  rule: RuleKind;
  ruleLabel: string;
  ruleFormula: string;
  groupCalc: string;
  shells: number[];
  terms: SubshellTerm[];
  note?: string;
}

const SUPERSCRIPT: Record<number, string> = {
  0: "⁰",
  1: "¹",
  2: "²",
  3: "³",
  4: "⁴",
  5: "⁵",
  6: "⁶",
  7: "⁷",
  8: "⁸",
  9: "⁹",
  10: "¹⁰",
};

function toSup(n: number): string {
  return SUPERSCRIPT[n] ?? String(n);
}

function buildConfig(
  z: number,
  customTerms?: Array<[number, "s" | "p" | "d", number]>
): SubshellTerm[] {
  const order: Array<[number, "s" | "p" | "d", number]> = customTerms ?? [
    [1, "s", 2],
    [2, "s", 2],
    [2, "p", 6],
    [3, "s", 2],
    [3, "p", 6],
    [4, "s", 2],
    [3, "d", 10],
    [4, "p", 6],
  ];

  let remaining = z;
  const filled: Array<{ n: number; sub: "s" | "p" | "d" | "f"; electrons: number }> = [];

  for (const [n, sub, cap] of order) {
    if (remaining <= 0) break;
    const take = customTerms ? cap : Math.min(remaining, cap);
    filled.push({ n, sub, electrons: take });
    remaining -= take;
  }

  // Sort by shell n, then s < p < d (SSC textbook order: 3d before 4s)
  const subOrder = { s: 0, p: 1, d: 2, f: 3 };
  filled.sort((a, b) => a.n - b.n || subOrder[a.sub] - subOrder[b.sub]);

  const maxN = Math.max(...filled.map((t) => t.n));
  const hasOuterP = filled.some((t) => t.n === maxN && t.sub === "p");
  const hasPrevD = filled.some((t) => t.n === maxN - 1 && t.sub === "d");

  return filled.map((t) => {
    let role: SubshellTerm["role"] = "core";
    if (t.n === maxN && t.sub === "s") {
      role = "outer-s";
    } else if (t.n === maxN && t.sub === "p") {
      role = "outer-p";
    } else if (!hasOuterP && hasPrevD && t.n === maxN - 1 && t.sub === "d") {
      role = "inner-d";
    }
    return { ...t, role };
  });
}

function getShellsFromTerms(terms: SubshellTerm[]): number[] {
  const maxN = Math.max(...terms.map((t) => t.n));
  const arr = Array.from({ length: maxN }, () => 0);
  for (const t of terms) {
    arr[t.n - 1] += t.electrons;
  }
  return arr;
}

function makeExample(
  z: number,
  customTerms?: Array<[number, "s" | "p" | "d", number]>,
  note?: string
): ConfigExample {
  const terms = buildConfig(z, customTerms);
  const shells = getShellsFromTerms(terms);
  const outerS = terms.find((t) => t.role === "outer-s")?.electrons ?? 0;
  const outerP = terms.find((t) => t.role === "outer-p")?.electrons ?? 0;
  const innerD = terms.find((t) => t.role === "inner-d")?.electrons ?? 0;
  const maxN = shells.length;

  if (z === 2) {
    return {
      z,
      rule: "exception-he",
      ruleLabel: "ব্যতিক্রম (হিলিয়াম)",
      ruleFormula: "1s² হলেও নিষ্ক্রিয় গ্যাস",
      groupCalc: "নিয়ম অনুযায়ী ২ হলেও ধর্মের কারণে → গ্রুপ ১৮",
      shells,
      terms,
      note:
        note ??
        "হিলিয়ামের ১ম শক্তিস্তরটি ২টি ইলেকট্রনেই সম্পূর্ণ পূর্ণ, তাই এটি নিষ্ক্রিয় গ্যাসের সাথে গ্রুপ ১৮-তে বসে!",
    };
  }

  if (outerP > 0) {
    const group = outerS + outerP + 10;
    return {
      z,
      rule: "rule2-sp",
      ruleLabel: "নিয়ম ২ (শেষ স্তরে s ও p)",
      ruleFormula: `${maxN}s + ${maxN}p + 10`,
      groupCalc: `${outerS} + ${outerP} + 10 = ${group} → গ্রুপ ${toBanglaDigits(group)}`,
      shells,
      terms,
      note,
    };
  }

  if (innerD > 0) {
    const group = innerD + outerS;
    return {
      z,
      rule: "rule3-ds",
      ruleLabel: "নিয়ম ৩ (d ও শেষ s)",
      ruleFormula: `${maxN - 1}d + ${maxN}s`,
      groupCalc: `${innerD} + ${outerS} = ${group} → গ্রুপ ${toBanglaDigits(group)}`,
      shells,
      terms,
      note,
    };
  }

  return {
    z,
    rule: "rule1-s",
    ruleLabel: "নিয়ম ১ (শেষ স্তরে শুধু s)",
    ruleFormula: `শুধু ${maxN}s ইলেকট্রন`,
    groupCalc: `${outerS} → গ্রুপ ${toBanglaDigits(outerS)}`,
    shells,
    terms,
    note,
  };
}

const EXAMPLES: ConfigExample[] = [
  makeExample(1),
  makeExample(2),
  makeExample(3),
  makeExample(6),
  makeExample(7),
  makeExample(8),
  makeExample(9),
  makeExample(10),
  makeExample(11),
  makeExample(12),
  makeExample(13),
  makeExample(14),
  makeExample(15),
  makeExample(16),
  makeExample(17),
  makeExample(18),
  makeExample(19),
  makeExample(20),
  makeExample(21),
  makeExample(
    24,
    [
      [1, "s", 2],
      [2, "s", 2],
      [2, "p", 6],
      [3, "s", 2],
      [3, "p", 6],
      [3, "d", 5],
      [4, "s", 1],
    ],
    "ক্রোমিয়াম ব্যতিক্রমী বিন্যাস (3d⁵ 4s¹) দেখায় — তবুও নিয়ম ৩ অনুযায়ী 5 + 1 = গ্রুপ ৬!"
  ),
  makeExample(26),
  makeExample(28),
  makeExample(
    29,
    [
      [1, "s", 2],
      [2, "s", 2],
      [2, "p", 6],
      [3, "s", 2],
      [3, "p", 6],
      [3, "d", 10],
      [4, "s", 1],
    ],
    "কপার ব্যতিক্রমী বিন্যাস (3d¹⁰ 4s¹) দেখায় — তবুও নিয়ম ৩ অনুযায়ী 10 + 1 = গ্রুপ ১১!"
  ),
  makeExample(30),
  makeExample(
    35,
    undefined,
    "3d¹⁰ পূর্ণ থাকার পর সর্বশেষ স্তরে 4s² 4p⁵ আছে — তাই নিয়ম ২ (2 + 5 + 10 = ১৭) প্রযোজ্য!"
  ),
];

const SHELL_NAMES = ["K", "L", "M", "N"];
const SHELL_COLORS = ["#38bdf8", "#a78bfa", "#34d399", "#fbbf24"];

const RULE_BADGE: Record<RuleKind, string> = {
  "rule1-s": "bg-rose-500/20 text-rose-200 ring-rose-400/40",
  "rule2-sp": "bg-sky-500/20 text-sky-200 ring-sky-400/40",
  "rule3-ds": "bg-amber-500/20 text-amber-200 ring-amber-400/40",
  "exception-he": "bg-purple-500/20 text-purple-200 ring-purple-400/40",
};

const GROUPS = Array.from({ length: 18 }, (_, i) => i + 1);
const PERIODS = Array.from({ length: 4 }, (_, i) => i + 1);

function MiniShellDiagram({ shells, symbol }: { shells: number[]; symbol: string }) {
  const cx = 86;
  const cy = 86;
  const radii = [24, 42, 60, 76];

  return (
    <svg
      viewBox="0 0 172 172"
      className="h-[144px] w-[144px] shrink-0"
      role="img"
      aria-label={`${symbol} পরমাণুর শক্তিস্তরে ইলেকট্রন বিন্যাস`}
    >
      {/* Shells */}
      {shells.map((count, i) => {
        const r = radii[i] ?? 76;
        const color = SHELL_COLORS[i] ?? "#94a3b8";
        const isLast = i === shells.length - 1;

        return (
          <g key={`shell-${i}`}>
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke={color}
              strokeOpacity={isLast ? 0.9 : 0.45}
              strokeWidth={isLast ? 2 : 1.25}
              strokeDasharray={isLast ? undefined : "3 3"}
            />
            {Array.from({ length: count }, (_, eIdx) => {
              const angle = (2 * Math.PI * eIdx) / count - Math.PI / 2;
              const ex = cx + r * Math.cos(angle);
              const ey = cy + r * Math.sin(angle);
              return (
                <circle
                  key={`e-${i}-${eIdx}`}
                  cx={ex}
                  cy={ey}
                  r={isLast ? 3.4 : 2.6}
                  fill={color}
                />
              );
            })}
          </g>
        );
      })}

      {/* Nucleus */}
      <circle cx={cx} cy={cy} r={13} fill="#ef4444" fillOpacity={0.9} />
      <text
        x={cx}
        y={cy + 4}
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        fill="#ffffff"
      >
        {symbol}
      </text>
    </svg>
  );
}

interface ElectronConfigPositionFinderLabProps {
  initialZ?: number;
}

export function ElectronConfigPositionFinderLab({
  initialZ = 26,
}: ElectronConfigPositionFinderLabProps) {
  const startIdx = Math.max(
    0,
    EXAMPLES.findIndex((ex) => ex.z === initialZ)
  );
  const [idx, setIdx] = useState(startIdx);
  const example = EXAMPLES[idx];

  const elementByZ = useMemo(() => {
    const map = new Map<number, PeriodicElement>();
    for (const el of PERIODIC_ELEMENTS) {
      map.set(el.z, el);
    }
    return map;
  }, []);

  const el = elementByZ.get(example.z) ?? PERIODIC_ELEMENTS[0];
  const meta = CATEGORY_META[el.category];
  const maxN = example.shells.length;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            ইন্টারেক্টিভ ল্যাব · ইলেকট্রন বিন্যাস → পর্যায় ও গ্রুপ নির্ণয়
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            যেকোনো মৌল বেছে নাও — ধাপে ধাপে অবস্থান বের করে ছকে মিলিয়ে দেখো!
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={idx <= 0}
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            aria-label="আগের মৌল"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="rounded-md bg-surface-muted px-2 py-1 font-mono text-[11px] font-semibold text-muted">
            {toBanglaDigits(idx + 1)} / {toBanglaDigits(EXAMPLES.length)}
          </span>
          <button
            type="button"
            disabled={idx >= EXAMPLES.length - 1}
            onClick={() => setIdx((i) => Math.min(EXAMPLES.length - 1, i + 1))}
            aria-label="পরের মৌল"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Element Selector Pills */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/80 bg-surface-muted/25 px-4 py-2.5">
        {EXAMPLES.map((item, i) => {
          const itemEl = elementByZ.get(item.z);
          if (!itemEl) return null;
          const active = i === idx;
          return (
            <button
              key={item.z}
              type="button"
              onClick={() => setIdx(i)}
              className={cn(
                "cursor-pointer rounded-lg border px-2 py-1 text-[11px] font-bold transition-all",
                active
                  ? "border-accent bg-accent text-white shadow-xs"
                  : "border-border bg-surface text-foreground/85 hover:border-border-strong"
              )}
              title={`${itemEl.nameBn} (${item.ruleLabel})`}
            >
              <span className="font-mono text-[9.5px] opacity-80">{item.z}</span>{" "}
              {itemEl.symbol}
            </button>
          );
        })}
      </div>

      {/* Step 1: Electron Configuration + Shell Diagram */}
      <div className="border-b border-slate-800 bg-slate-950 p-4 text-slate-100">
        <div className="flex flex-col items-center gap-4 md:flex-row md:items-start">
          <div className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <MiniShellDiagram shells={example.shells} symbol={el.symbol} />
            <div className="mt-1 flex flex-wrap items-center justify-center gap-1.5 text-[10px]">
              {example.shells.map((cnt, i) => (
                <span
                  key={i}
                  className="rounded px-1.5 py-0.5 font-mono font-bold"
                  style={{
                    color: SHELL_COLORS[i],
                    backgroundColor: "rgba(255,255,255,0.06)",
                  }}
                >
                  {SHELL_NAMES[i]}={cnt}
                </span>
              ))}
            </div>
          </div>

          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <h5 className="text-base font-extrabold text-white sm:text-lg">
                {el.nameBn} ({el.symbol}), পারমাণবিক সংখ্যা Z ={" "}
                {toBanglaDigits(el.z)}
              </h5>
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-[10px] font-bold ring-1",
                  RULE_BADGE[example.rule]
                )}
              >
                {example.ruleLabel}
              </span>
            </div>

            {/* Subshell chips */}
            <div>
              <div className="mb-1.5 text-[11px] font-semibold text-slate-400">
                ধাপ ১: উপশক্তিস্তরভিত্তিক ইলেকট্রন বিন্যাস
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {example.terms.map((t, i) => {
                  const chipStyle =
                    t.role === "outer-s" || t.role === "outer-p"
                      ? "border-sky-400/70 bg-sky-500/25 text-sky-100 ring-1 ring-sky-400/35"
                      : t.role === "inner-d"
                        ? "border-amber-400/70 bg-amber-500/25 text-amber-100 ring-1 ring-amber-400/35"
                        : "border-slate-700 bg-slate-900 text-slate-400";
                  return (
                    <span
                      key={i}
                      className={cn(
                        "rounded-lg border px-2.5 py-1.5 font-mono text-sm font-bold",
                        chipStyle
                      )}
                    >
                      {t.n}
                      {t.sub}
                      {toSup(t.electrons)}
                    </span>
                  );
                })}
              </div>
              <div className="mt-1.5 flex flex-wrap gap-3 text-[10px] text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-sm bg-sky-400" />
                  সর্বোচ্চ শক্তিস্তর (n = {toBanglaDigits(maxN)})
                </span>
                {example.rule === "rule3-ds" && (
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-sm bg-amber-400" />
                    ঠিক আগের d উপশক্তিস্তর ({toBanglaDigits(maxN - 1)}d)
                  </span>
                )}
              </div>
            </div>

            {/* Steps 2 & 3 Cards */}
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-sky-500/40 bg-sky-500/10 p-3">
                <div className="text-[10.5px] font-bold text-sky-300">
                  ধাপ ২: পর্যায় নির্ণয়
                </div>
                <div className="mt-1 text-xs text-slate-200">
                  সর্বোচ্চ প্রধান শক্তিস্তর <strong>n = {toBanglaDigits(maxN)}</strong>
                </div>
                <div className="mt-1 text-base font-extrabold text-white">
                  → পর্যায় {toBanglaDigits(el.period)}
                </div>
              </div>

              <div
                className={cn(
                  "rounded-xl border p-3",
                  example.rule === "rule3-ds"
                    ? "border-amber-500/40 bg-amber-500/10"
                    : example.rule === "exception-he"
                      ? "border-purple-500/40 bg-purple-500/10"
                      : "border-emerald-500/40 bg-emerald-500/10"
                )}
              >
                <div
                  className={cn(
                    "text-[10.5px] font-bold",
                    example.rule === "rule3-ds"
                      ? "text-amber-300"
                      : example.rule === "exception-he"
                        ? "text-purple-300"
                        : "text-emerald-300"
                  )}
                >
                  ধাপ ৩: গ্রুপ নির্ণয় ({example.ruleFormula})
                </div>
                <div className="mt-1 text-xs text-slate-200">
                  {example.groupCalc}
                </div>
                <div className="mt-1 text-base font-extrabold text-white">
                  → গ্রুপ {el.group !== null ? toBanglaDigits(el.group) : "—"}
                </div>
              </div>
            </div>

            {example.note && (
              <div className="rounded-lg border border-amber-400/35 bg-amber-500/10 px-3 py-2 text-[11px] leading-relaxed text-amber-100">
                💡 {example.note}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Step 4: Live Mini Periodic Table Intersection (Periods 1..4) */}
      <div className="overflow-x-auto bg-slate-950/95 px-4 py-3.5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="font-semibold text-emerald-300">
            ধাপ ৪: পর্যায় সারণিতে সরাসরি অবস্থান মিলিয়ে দেখো (পর্যায়{" "}
            {toBanglaDigits(el.period)}, গ্রুপ{" "}
            {el.group !== null ? toBanglaDigits(el.group) : "—"} → {el.symbol})
          </span>
          <span className={cn("text-[10px] font-semibold", meta.text)}>
            {meta.label} · {el.block}-ব্লক
          </span>
        </div>

        <div
          className="mx-auto grid min-w-[660px] max-w-[920px] gap-[3px]"
          style={{ gridTemplateColumns: "28px repeat(18, minmax(32px, 1fr))" }}
        >
          {GROUPS.map((g) => (
            <div
              key={`g-${g}`}
              style={{ gridRow: 1, gridColumn: g + 1 }}
              className={cn(
                "rounded py-0.5 text-center text-[9px] font-bold transition-colors",
                el.group === g
                  ? "bg-amber-400/30 text-amber-100 ring-1 ring-amber-300/60"
                  : "text-slate-500"
              )}
            >
              {toBanglaDigits(g)}
            </div>
          ))}

          {PERIODS.map((p) => (
            <div
              key={`p-${p}`}
              style={{ gridRow: p + 1, gridColumn: 1 }}
              className={cn(
                "flex items-center justify-center rounded text-[9.5px] font-bold transition-colors",
                el.period === p
                  ? "bg-sky-400/30 text-sky-100 ring-1 ring-sky-300/60"
                  : "text-slate-500"
              )}
            >
              {toBanglaDigits(p)}
            </div>
          ))}

          {PERIODIC_ELEMENTS.filter((item) => item.period <= 4).map((item) => {
            const itemMeta = CATEGORY_META[item.category];
            const isTarget = item.z === el.z;
            const onCrosshair =
              item.period === el.period || item.group === el.group;

            return (
              <button
                key={item.z}
                type="button"
                onClick={() => {
                  const foundIdx = EXAMPLES.findIndex((ex) => ex.z === item.z);
                  if (foundIdx >= 0) setIdx(foundIdx);
                }}
                style={{ gridRow: item.period + 1, gridColumn: item.col + 1 }}
                title={`${item.nameBn} (${item.symbol}) · Z=${item.z}`}
                className={cn(
                  "flex h-[34px] flex-col items-center justify-center rounded border text-center transition-all",
                  itemMeta.bg,
                  itemMeta.border,
                  EXAMPLES.some((ex) => ex.z === item.z)
                    ? "cursor-pointer"
                    : "cursor-default",
                  isTarget
                    ? "z-10 scale-[1.15] border-white opacity-100 ring-2 ring-white shadow-lg"
                    : onCrosshair
                      ? "opacity-90"
                      : "opacity-22 grayscale"
                )}
              >
                <span className="font-mono text-[6.5px] leading-none text-slate-200/85">
                  {item.z}
                </span>
                <span className="text-[10.5px] leading-none font-extrabold text-white">
                  {item.symbol}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
