"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

type EraId = "lavoisier" | "dobereiner" | "newlands" | "mendeleev" | "moseley" | "iupac";

interface EraInfo {
  id: EraId;
  year: string;
  scientist: string;
  count: string;
  title: string;
  summary: string;
}

const ERAS: EraInfo[] = [
  {
    id: "lavoisier",
    year: "১৭৮৯",
    scientist: "ল্যাভয়সিয়ে",
    count: "৩৩টি মৌল",
    title: "প্রথম শ্রেণিবিন্যাস: ধাতু ও অধাতু",
    summary:
      "অক্সিজেন, নাইট্রোজেন, হাইড্রোজেন, মার্কারি, জিংক, সালফার ইত্যাদি ৩৩টি মৌলকে প্রথমবারের মতো ধাতু ও অধাতু — এই দুই ভাগে ভাগ করেন।",
  },
  {
    id: "dobereiner",
    year: "১৮২৯",
    scientist: "ডোবেরাইনার",
    count: "ত্রয়ী সূত্র",
    title: "৩টি করে একই ধর্মের মৌল সাজানো (ত্রয়ী সূত্র)",
    summary:
      "পারমাণবিক ভরের ক্রমে ৩টি করে মৌল সাজালে ২য় মৌলটির ভর ১ম ও ৩য় মৌলের ভরের গড় (বা প্রায় কাছাকাছি) হয়!",
  },
  {
    id: "newlands",
    year: "১৮৬৪",
    scientist: "নিউল্যান্ড",
    count: "অষ্টক সূত্র",
    title: "সংগীতের সুরের মতো প্রতি ৮ম মৌলের ধর্ম মিলে যায়!",
    summary:
      "ভরের ছোট থেকে বড় ক্রমে সাজালে যেকোনো মৌলের ধর্ম তার ৮ম মৌলের ধর্মের সাথে মিলে যায় — তবে ক্যালসিয়ামের পর আর সব ক্ষেত্রে কাজ করেনি।",
  },
  {
    id: "mendeleev",
    year: "১৮৬৯",
    scientist: "মেন্ডেলিফ",
    count: "৬৩ + ৪টি মৌল",
    title: "প্রথম পূর্ণাঙ্গ পর্যায় সারণি ও অনাবিষ্কৃত মৌলের ভবিষ্যদ্বাণী!",
    summary:
      "৬৩টি মৌলকে ১২টি আনুভূমিক সারি ও ৮টি খাড়া কলামে সাজান এবং ৪টি ফাঁকা ঘরের সঠিক ভবিষ্যদ্বাণী করেন — তবে Ar (৪০) ও K (৩৯)-এর মতো কিছু ভরের ত্রুটি ছিল।",
  },
  {
    id: "moseley",
    year: "১৯১৩",
    scientist: "হেনরি মোসলে",
    count: "পারমাণবিক সংখ্যা (Z)",
    title: "ভরের বদলে পারমাণবিক সংখ্যা (Z) — সব ত্রুটি দূর!",
    summary:
      "পারমাণবিক সংখ্যা অনুসারে সাজালে Ar (Z=১৮) স্বাভাবিকভাবেই K (Z=১৯)-এর আগে বসে — মেন্ডেলিফের ত্রুটিগুলো সংশোধিত হয়!",
  },
  {
    id: "iupac",
    year: "বর্তমান",
    scientist: "IUPAC",
    count: "১১৮টি মৌল",
    title: "আধুনিক পর্যায় সারণি: ৭টি পর্যায় ও ১৮টি গ্রুপ",
    summary:
      "আন্তর্জাতিক রসায়ন সংস্থা IUPAC এখন পর্যন্ত ১১৮টি মৌল শনাক্ত করেছে — বেশিরভাগই প্রকৃতিতে পাওয়া যায়, বাকিগুলো ল্যাবে তৈরি!",
  },
];

export function PeriodicTableHistoryAnimation() {
  const [idx, setIdx] = useState(0);
  const era = ERAS[idx];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            ইন্টারেক্টিভ টাইমলাইন · পর্যায় সারণির বিবর্তন ({era.year})
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {era.scientist}: {era.title}
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={idx <= 0}
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            aria-label="আগের ধাপ"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="rounded-md bg-surface-muted px-2 py-1 font-mono text-[11px] font-semibold text-muted">
            {toBanglaDigits(idx + 1)} / ৬
          </span>
          <button
            type="button"
            disabled={idx >= ERAS.length - 1}
            onClick={() => setIdx((i) => Math.min(ERAS.length - 1, i + 1))}
            aria-label="পরের ধাপ"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Clickable Era Strip */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        {ERAS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
              idx === i
                ? "border-accent bg-accent/12 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            <span className="font-mono font-bold">{item.year}</span> ·{" "}
            {item.scientist}
          </button>
        ))}
      </div>

      {/* Visual Stage */}
      <div className="space-y-3 p-4">
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-white sm:p-5">
          {era.id === "lavoisier" ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-sky-500/40 bg-sky-500/10 p-3.5 text-center">
                <div className="text-xs font-bold text-sky-300">ধাতু (Metal)</div>
                <div className="mt-2.5 flex flex-wrap justify-center gap-1.5 font-mono text-xs">
                  {["Hg (মার্কারি)", "Zn (জিংক)", "Fe (লোহা)", "Cu (তামা)"].map((m) => (
                    <span key={m} className="rounded-md bg-sky-500/20 px-2 py-1 text-sky-100">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-center">
                <div className="text-xs font-bold text-amber-300">অধাতু (Non-metal)</div>
                <div className="mt-2.5 flex flex-wrap justify-center gap-1.5 font-mono text-xs">
                  {["O (অক্সিজেন)", "N (নাইট্রোজেন)", "H (হাইড্রোজেন)", "S (সালফার)", "P (ফসফরাস)"].map((m) => (
                    <span key={m} className="rounded-md bg-amber-500/20 px-2 py-1 text-amber-100">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {era.id === "dobereiner" ? (
            <div className="space-y-3 text-center">
              <div className="text-[11px] font-semibold text-amber-300">
                ডোবেরাইনারের ১ম ত্রয়ী (ক্লোরিন, ব্রোমিন, আয়োডিন)
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl border border-emerald-500/50 bg-emerald-500/15 p-3">
                  <div className="font-mono text-lg font-extrabold">Cl</div>
                  <div className="text-[10.5px] text-emerald-200">ভর: ৩৫.৫</div>
                </div>
                <div className="rounded-xl border-2 border-amber-400 bg-amber-500/20 p-3">
                  <div className="font-mono text-lg font-extrabold text-amber-200">Br</div>
                  <div className="text-[10.5px] text-amber-100">আসল ভর: ৮০</div>
                </div>
                <div className="rounded-xl border border-emerald-500/50 bg-emerald-500/15 p-3">
                  <div className="font-mono text-lg font-extrabold">I</div>
                  <div className="text-[10.5px] text-emerald-200">ভর: ১২৭</div>
                </div>
              </div>
              <div className="rounded-lg bg-slate-900 px-3 py-2 font-mono text-xs text-amber-300">
                (৩৫.৫ + ১২৭) ÷ ২ = ৮১.২৫ ≈ ৮০ (ব্রোমিনের ভরের খুব কাছাকাছি! ✓)
              </div>
            </div>
          ) : null}

          {era.id === "newlands" ? (
            <div className="space-y-3 text-center">
              <div className="text-[11px] font-semibold text-cyan-300">
                সংগীতের অষ্টম সুরের মতো প্রতি ৮ম মৌলের ধর্ম মিলে যায়!
              </div>
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {[
                  { el: "Li", s: "সা", hi: true },
                  { el: "Be", s: "রে", hi: false },
                  { el: "B", s: "গা", hi: false },
                  { el: "C", s: "মা", hi: false },
                  { el: "N", s: "পা", hi: false },
                  { el: "O", s: "ধা", hi: false },
                  { el: "F", s: "নি", hi: false },
                  { el: "Na", s: "সা (৮ম!)", hi: true },
                ].map((x) => (
                  <div
                    key={x.el}
                    className={cn(
                      "rounded-lg border px-2.5 py-2 text-center font-mono",
                      x.hi
                        ? "border-cyan-400 bg-cyan-500/25 text-cyan-100"
                        : "border-slate-700 bg-slate-900 text-slate-300"
                    )}
                  >
                    <div className="text-sm font-bold">{x.el}</div>
                    <div className="text-[9.5px] opacity-80">{x.s}</div>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-slate-400">
                লিথিয়াম (Li) থেকে গুনে ৮ম মৌল হলো সোডিয়াম (Na) — দুটিরই ধর্ম দারুণভাবে মেলে!
              </p>
            </div>
          ) : null}

          {era.id === "mendeleev" ? (
            <div className="space-y-3 text-center">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/12 p-3">
                  <div className="text-xs font-bold text-emerald-300">বড় সাফল্য: ভবিষ্যদ্বাণী ✓</div>
                  <p className="mt-1.5 text-[11.5px] text-slate-200">
                    ৬৩টি মৌল সাজাতে গিয়ে ৪টি ঘর ফাঁকা রেখেছিলেন — পরে আবিষ্কৃত{" "}
                    <span className="font-mono text-emerald-200">Sc, Ga, Ge, Tc</span>{" "}
                    হুবহু মিলে যায়!
                  </p>
                </div>
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/12 p-3">
                  <div className="text-xs font-bold text-rose-300">বড় ত্রুটি: ভরের অসঙ্গতি ✗</div>
                  <div className="mt-2 flex items-center justify-center gap-2 font-mono text-xs">
                    <span className="rounded bg-rose-500/25 px-2 py-1">Ar (ভর ৪০)</span>
                    <span className="text-rose-300">আগে →</span>
                    <span className="rounded bg-rose-500/25 px-2 py-1">K (ভর ৩৯)</span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {era.id === "moseley" ? (
            <div className="space-y-3 text-center">
              <div className="text-[11px] font-semibold text-emerald-300">
                ভরের বদলে পারমাণবিক সংখ্যা (Z) অনুসারে সাজালেই সমস্যার সমাধান!
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <div className="rounded-xl border-2 border-emerald-400 bg-emerald-500/15 px-5 py-3">
                  <div className="font-mono text-xl font-extrabold text-emerald-200">Ar</div>
                  <div className="text-[11px] text-emerald-300">পারমাণবিক সংখ্যা (Z) = ১৮</div>
                  <div className="text-[9.5px] text-slate-400">(ভর ৪০)</div>
                </div>
                <span className="font-mono text-lg font-bold text-emerald-300">&lt;</span>
                <div className="rounded-xl border-2 border-sky-400 bg-sky-500/15 px-5 py-3">
                  <div className="font-mono text-xl font-extrabold text-sky-200">K</div>
                  <div className="text-[11px] text-sky-300">পারমাণবিক সংখ্যা (Z) = ১৯</div>
                  <div className="text-[9.5px] text-slate-400">(ভর ৩৯)</div>
                </div>
              </div>
              <p className="text-[11.5px] text-emerald-200">
                ১৮ &lt; ১৯ → তাই আর্গন স্বাভাবিকভাবেই পটাশিয়ামের আগে বসে! ✓
              </p>
            </div>
          ) : null}

          {era.id === "iupac" ? (
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl border border-slate-700 bg-slate-900 p-3">
                <div className="text-[10.5px] text-slate-400">১৭৮৯ · ল্যাভয়সিয়ে</div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-slate-200">৩৩</div>
                <div className="text-[10px] text-slate-400">টি মৌল</div>
              </div>
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3">
                <div className="text-[10.5px] text-amber-300">১৮৬৯ · মেন্ডেলিফ</div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-amber-200">৬৩+৪</div>
                <div className="text-[10px] text-amber-300">টি মৌল</div>
              </div>
              <div className="rounded-xl border border-emerald-500/50 bg-emerald-500/15 p-3">
                <div className="text-[10.5px] text-emerald-300">আজ · IUPAC</div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-emerald-200">১১৮</div>
                <div className="text-[10px] text-emerald-300">টি মৌল</div>
              </div>
            </div>
          ) : null}
        </div>

        <p className="rounded-xl border border-border bg-surface-muted/50 px-3.5 py-2.5 text-center text-xs font-medium leading-relaxed text-muted">
          {era.summary}
        </p>
      </div>
    </div>
  );
}
