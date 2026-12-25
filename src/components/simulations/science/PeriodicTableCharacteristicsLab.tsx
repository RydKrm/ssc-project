"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
} from "lucide-react";
import {
  CATEGORY_META,
  PERIODIC_ELEMENTS,
  type PeriodicElement,
} from "@/data/periodicElements";
import { cn, toBanglaDigits } from "@/lib/utils";

export type CharacteristicStepId =
  | "overview"
  | "ab-grid"
  | "c-fblock"
  | "d1-p1"
  | "d2-p23"
  | "d3-p45"
  | "d4-p67"
  | "e1-g1"
  | "e2-g2"
  | "e3-g3"
  | "e4-g412"
  | "e5-g1317"
  | "e6-g18"
  | "prop-period"
  | "prop-group";

interface StepConfig {
  id: CharacteristicStepId;
  shortLabel: string;
  section: "গঠন" | "পর্যায় (d)" | "গ্রুপ (e)" | "ধর্ম";
  badge: string;
  title: string;
  description: string;
  match: (el: PeriodicElement, groupChoice: number) => boolean;
  highlightPlaceholder?: Array<"lanthanide" | "actinide">;
  highlightPeriodHeaders?: number[];
  highlightGroupHeaders?: number[];
  showCountNote?: string;
}

const STEPS: StepConfig[] = [
  {
    id: "overview",
    shortLabel: "সব ১১৮টি",
    section: "গঠন",
    badge: "মূল পরিচিতি",
    title: "পর্যায় সারণি: সারি ও কলামে সাজানো ১১৮টি মৌল",
    description:
      "একটি টেবিলের মতোই পর্যায় সারণির বাম থেকে ডানের সারিগুলোকে 'পর্যায়' এবং উপর থেকে নিচের খাড়া কলামগুলোকে 'গ্রুপ' বলে। মোট ১১৮টি মৌলের প্রতিটি নিজের নির্দিষ্ট ঘরে সাজানো আছে।",
    match: () => true,
    highlightPlaceholder: ["lanthanide", "actinide"],
    showCountNote: "মোট ১১৮টি মৌল",
  },
  {
    id: "ab-grid",
    shortLabel: "(a–b) ৭×১৮ ছক",
    section: "গঠন",
    badge: "বৈশিষ্ট্য (a) ও (b)",
    title: "৭টি পর্যায় (সারি) এবং ১৮টি গ্রুপ (কলাম)",
    description:
      "মূল পর্যায় সারণিতে ৭টি আনুভূমিক সারি (পর্যায় ১–৭) এবং ১৮টি খাড়া স্তম্ভ (গ্রুপ ১–১৮) রয়েছে। প্রতিটি পর্যায় বামদিকে গ্রুপ ১ থেকে শুরু হয়ে ডানদিকে গ্রুপ ১৮ পর্যন্ত বিস্তৃত।",
    match: (el) => el.row <= 7,
    highlightPeriodHeaders: [1, 2, 3, 4, 5, 6, 7],
    highlightGroupHeaders: [
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
    ],
    showCountNote: "৭টি পর্যায় × ১৮টি গ্রুপ",
  },
  {
    id: "c-fblock",
    shortLabel: "(c) La ও Ac সারি",
    section: "গঠন",
    badge: "বৈশিষ্ট্য (c)",
    title: "ল্যান্থানাইড (৫৭–৭১) ও অ্যাকটিনাইড (৮৯–১০৩) আসলে পর্যায় ৬ ও ৭-এর অংশ!",
    description:
      "নিচের দুটি আলাদা সারি আসলে মূল ছকেরই অংশ। ল্যান্থানাইডের ১৫টি মৌল পর্যায় ৬ (গ্রুপ ৩)-এর এবং অ্যাকটিনাইডের ১৫টি মৌল পর্যায় ৭ (গ্রুপ ৩)-এর ভেতরের মৌল — এদের ধর্ম খুব কাছাকাছি বলে নিচে আলাদা রাখা হয়েছে।",
    match: (el) => el.category === "lanthanide" || el.category === "actinide",
    highlightPlaceholder: ["lanthanide", "actinide"],
    highlightPeriodHeaders: [6, 7],
    highlightGroupHeaders: [3],
    showCountNote: "১৫ + ১৫ = ৩০টি মৌল",
  },
  {
    id: "d1-p1",
    shortLabel: "পর্যায় ১ (২)",
    section: "পর্যায় (d)",
    badge: "বৈশিষ্ট্য (d-i)",
    title: "পর্যায় ১-এ মাত্র ২টি মৌল রয়েছে",
    description:
      "১ম পর্যায়ে শুধু ১টি শক্তিস্তর থাকে বলে এতে কেবল হাইড্রোজেন (H, Z=1) ও হিলিয়াম (He, Z=2) — এই ২টি মৌলই জায়গা পেয়েছে।",
    match: (el) => el.period === 1,
    highlightPeriodHeaders: [1],
    showCountNote: "২টি মৌল (H, He)",
  },
  {
    id: "d2-p23",
    shortLabel: "পর্যায় ২–৩ (৮)",
    section: "পর্যায় (d)",
    badge: "বৈশিষ্ট্য (d-ii)",
    title: "পর্যায় ২ এবং পর্যায় ৩-এ ৮টি করে মৌল রয়েছে",
    description:
      "পর্যায় ২ (Li থেকে Ne) এবং পর্যায় ৩ (Na থেকে Ar) — উভয় সারিতেই ঠিক ৮টি করে মৌল থাকে।",
    match: (el) => el.period === 2 || el.period === 3,
    highlightPeriodHeaders: [2, 3],
    showCountNote: "৮ + ৮ = ১৬টি মৌল",
  },
  {
    id: "d3-p45",
    shortLabel: "পর্যায় ৪–৫ (১৮)",
    section: "পর্যায় (d)",
    badge: "বৈশিষ্ট্য (d-iii)",
    title: "পর্যায় ৪ এবং পর্যায় ৫-এ ১৮টি করে মৌল রয়েছে",
    description:
      "পর্যায় ৪ (K থেকে Kr) এবং পর্যায় ৫ (Rb থেকে Xe)-এ মাঝখানের d-ব্লকের ১০টি মৌল যুক্ত হওয়ায় প্রতিটি সারিতে মোট ১৮টি করে মৌল থাকে।",
    match: (el) => el.period === 4 || el.period === 5,
    highlightPeriodHeaders: [4, 5],
    showCountNote: "১৮ + ১৮ = ৩৬টি মৌল",
  },
  {
    id: "d4-p67",
    shortLabel: "পর্যায় ৬–৭ (৩২)",
    section: "পর্যায় (d)",
    badge: "বৈশিষ্ট্য (d-iv)",
    title: "পর্যায় ৬ এবং পর্যায় ৭-এ ৩২টি করে মৌল রয়েছে!",
    description:
      "দেখো! মূল সারিতে ১৭টি মৌল + নিচের ল্যান্থানাইড/অ্যাক্টিনাইড সারিতে ১৫টি মৌল = প্রতি পর্যায়ে মোট ৩২টি করে মৌল (পর্যায় ৬: Cs–Rn + La–Lu; পর্যায় ৭: Fr–Og + Ac–Lr)।",
    match: (el) => el.period === 6 || el.period === 7,
    highlightPlaceholder: ["lanthanide", "actinide"],
    highlightPeriodHeaders: [6, 7],
    showCountNote: "৩২ + ৩২ = ৬৪টি মৌল",
  },
  {
    id: "e1-g1",
    shortLabel: "গ্রুপ ১ (৭)",
    section: "গ্রুপ (e)",
    badge: "বৈশিষ্ট্য (e-i)",
    title: "গ্রুপ ১-এ মোট ৭টি মৌল রয়েছে",
    description:
      "পর্যায় ১ থেকে ৭ পর্যন্ত প্রতিটি সারিতেই একটি করে মৌল আছে: H, Li, Na, K, Rb, Cs এবং Fr — মোট ৭টি।",
    match: (el) => el.group === 1,
    highlightGroupHeaders: [1],
    showCountNote: "৭টি মৌল",
  },
  {
    id: "e2-g2",
    shortLabel: "গ্রুপ ২ (৬)",
    section: "গ্রুপ (e)",
    badge: "বৈশিষ্ট্য (e-ii)",
    title: "গ্রুপ ২-এ মোট ৬টি মৌল রয়েছে",
    description:
      "পর্যায় ১-এ গ্রুপ ২ খালি থাকে। তাই পর্যায় ২ থেকে ৭ পর্যন্ত Be, Mg, Ca, Sr, Ba ও Ra — মোট ৬টি মৌল আছে।",
    match: (el) => el.group === 2,
    highlightGroupHeaders: [2],
    showCountNote: "৬টি মৌল",
  },
  {
    id: "e3-g3",
    shortLabel: "গ্রুপ ৩ (৩২)",
    section: "গ্রুপ (e)",
    badge: "বৈশিষ্ট্য (e-iii)",
    title: "গ্রুপ ৩-এ সবচেয়ে বেশি — মোট ৩২টি মৌল রয়েছে!",
    description:
      "সবচেয়ে মজার হিসাব! মূল ছকের ২টি মৌল (Sc, Y) + ল্যান্থানাইডের ১৫টি মৌল (৫৭–৭১) + অ্যাকটিনাইডের ১৫টি মৌল (৮৯–১০৩) = ২ + ১৫ + ১৫ = মোট ৩২টি মৌল!",
    match: (el) => el.group === 3,
    highlightPlaceholder: ["lanthanide", "actinide"],
    highlightGroupHeaders: [3],
    showCountNote: "২ + ১৫ + ১৫ = ৩২টি মৌল",
  },
  {
    id: "e4-g412",
    shortLabel: "গ্রুপ ৪–১২ (৪×৯)",
    section: "গ্রুপ (e)",
    badge: "বৈশিষ্ট্য (e-iv)",
    title: "গ্রুপ ৪ থেকে গ্রুপ ১২ পর্যন্ত প্রতিটিতে ৪টি করে মৌল",
    description:
      "এই ৯টি গ্রুপের (অবস্থান্তর ধাতু) মৌলগুলো কেবল পর্যায় ৪, ৫, ৬ ও ৭-এ থাকে। তাই প্রতিটি কলামে ৪টি করে মোট ৩৬টি মৌল রয়েছে।",
    match: (el) => el.group !== null && el.group >= 4 && el.group <= 12,
    highlightGroupHeaders: [4, 5, 6, 7, 8, 9, 10, 11, 12],
    showCountNote: "৯টি গ্রুপ × ৪ = ৩৬টি মৌল",
  },
  {
    id: "e5-g1317",
    shortLabel: "গ্রুপ ১৩–১৭ (৬×৫)",
    section: "গ্রুপ (e)",
    badge: "বৈশিষ্ট্য (e-v)",
    title: "গ্রুপ ১৩ থেকে গ্রুপ ১৭ পর্যন্ত প্রতিটিতে ৬টি করে মৌল",
    description:
      "পর্যায় ১-এ এই গ্রুপগুলো খালি থাকে; পর্যায় ২ থেকে ৭ পর্যন্ত প্রতিটি কলামে ৬টি করে মোট ৩০টি মৌল রয়েছে।",
    match: (el) => el.group !== null && el.group >= 13 && el.group <= 17,
    highlightGroupHeaders: [13, 14, 15, 16, 17],
    showCountNote: "৫টি গ্রুপ × ৬ = ৩০টি মৌল",
  },
  {
    id: "e6-g18",
    shortLabel: "গ্রুপ ১৮ (৭)",
    section: "গ্রুপ (e)",
    badge: "বৈশিষ্ট্য (e-vi)",
    title: "গ্রুপ ১৮-এ মোট ৭টি মৌল রয়েছে",
    description:
      "নিষ্ক্রিয় গ্যাসের এই কলামটিতে পর্যায় ১ থেকে ৭ পর্যন্ত প্রতিটি সারিতেই একটি করে মৌল আছে: He, Ne, Ar, Kr, Xe, Rn এবং Og।",
    match: (el) => el.group === 18,
    highlightGroupHeaders: [18],
    showCountNote: "৭টি মৌল",
  },
  {
    id: "prop-period",
    shortLabel: "ধর্ম ১: পর্যায়",
    section: "ধর্ম",
    badge: "ধর্মের বৈশিষ্ট্য ১",
    title: "একই পর্যায়ের বাম থেকে ডানে গেলে ধর্ম ক্রমান্বয়ে পরিবর্তিত হয়",
    description:
      "পর্যায় ৩ দেখো: বাম দিকে Na ও Mg তীব্র ধাতু → মাঝখানে Al হালকা ধাতু ও Si উপধাতু → ডান দিকে P, S, Cl অধাতু → শেষে Ar নিষ্ক্রিয় গ্যাস! একই সারিতে বাম থেকে ডানে ধাতব ধর্ম কমে ও অধাতব ধর্ম বাড়ে।",
    match: (el) => el.period === 3,
    highlightPeriodHeaders: [3],
    showCountNote: "উদাহরণ: পর্যায় ৩ (Na → Ar)",
  },
  {
    id: "prop-group",
    shortLabel: "ধর্ম ২: গ্রুপ",
    section: "ধর্ম",
    badge: "ধর্মের বৈশিষ্ট্য ২",
    title: "একই গ্রুপের মৌলগুলোর ভৌত ও রাসায়নিক ধর্ম প্রায় একই রকম!",
    description:
      "একই কলামের মৌলগুলোর শেষ শক্তিস্তরে ইলেকট্রন সংখ্যা একই রকম বলে তারা একই ধরনের বিক্রিয়া করে! নিচের বাটনে ক্লিক করে গ্রুপ ১, ২, ১৭ বা ১৮ মিলিয়ে দেখো।",
    match: (el, groupChoice) => el.group === groupChoice,
    showCountNote: "একই কলাম = একই ধর্ম",
  },
];

const GROUP_DEMO_OPTIONS = [
  { group: 1, label: "গ্রুপ ১ (ক্ষার ধাতু)", note: "Li, Na, K — সবই নরম ও পানির সাথে তীব্র বিক্রিয়া করে!" },
  { group: 2, label: "গ্রুপ ২ (মৃৎক্ষার)", note: "Be, Mg, Ca — মাটিতে যৌগ হিসেবে পাওয়া যায়, ক্ষারীয় ধর্মী।" },
  { group: 17, label: "গ্রুপ ১৭ (হ্যালোজেন)", note: "F, Cl, Br, I — সবই ধাতুর সাথে মিলে লবণ তৈরি করে।" },
  { group: 18, label: "গ্রুপ ১৮ (নিষ্ক্রিয়)", note: "He, Ne, Ar, Kr — শেষ স্তর পূর্ণ, তাই প্রায় বিক্রিয়া করে না।" },
];

const GROUPS = Array.from({ length: 18 }, (_, i) => i + 1);
const PERIODS = Array.from({ length: 7 }, (_, i) => i + 1);

interface PeriodicTableCharacteristicsLabProps {
  initialStep?: CharacteristicStepId;
}

export function PeriodicTableCharacteristicsLab({
  initialStep = "overview",
}: PeriodicTableCharacteristicsLabProps) {
  const initialIndex = Math.max(
    0,
    STEPS.findIndex((s) => s.id === initialStep)
  );
  const [stepIdx, setStepIdx] = useState(initialIndex);
  const [groupDemo, setGroupDemo] = useState<number>(1);
  const [activeEl, setActiveEl] = useState<PeriodicElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const step = STEPS[stepIdx];

  useEffect(() => {
    if (!isFullscreen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsFullscreen(false);
      } else if (event.key === "ArrowRight") {
        setStepIdx((i) => Math.min(STEPS.length - 1, i + 1));
      } else if (event.key === "ArrowLeft") {
        setStepIdx((i) => Math.max(0, i - 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullscreen]);

  const highlightedSet = useMemo(() => {
    const set = new Set<number>();
    for (const el of PERIODIC_ELEMENTS) {
      if (step.match(el, groupDemo)) {
        set.add(el.z);
      }
    }
    return set;
  }, [step, groupDemo]);

  const activeGroupDemoInfo =
    GROUP_DEMO_OPTIONS.find((item) => item.group === groupDemo) ??
    GROUP_DEMO_OPTIONS[0];

  const isHeaderPeriodActive = (p: number) =>
    step.highlightPeriodHeaders?.includes(p) ?? false;

  const isHeaderGroupActive = (g: number) => {
    if (step.id === "prop-group") return g === groupDemo;
    return step.highlightGroupHeaders?.includes(g) ?? false;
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
      {/* Top Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            ইন্টারেক্টিভ ব্যাখ্যা · আধুনিক পর্যায় সারণির প্রতিটি বৈশিষ্ট্য
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            যেকোনো বৈশিষ্ট্যে ক্লিক করো — ছকেই সেই অংশটি জ্বলে উঠবে!
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={stepIdx <= 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            aria-label="আগের বৈশিষ্ট্য"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="rounded-md bg-surface-muted px-2 py-1 font-mono text-[11px] font-semibold text-muted">
            {toBanglaDigits(stepIdx + 1)} / {toBanglaDigits(STEPS.length)}
          </span>
          <button
            type="button"
            disabled={stepIdx >= STEPS.length - 1}
            onClick={() => setStepIdx((i) => Math.min(STEPS.length - 1, i + 1))}
            aria-label="পরের বৈশিষ্ট্য"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen((prev) => !prev)}
            aria-label={isFullscreen ? "ফুল স্ক্রিন বন্ধ করো" : "ফুল স্ক্রিনে দেখো"}
            aria-pressed={isFullscreen}
            className={cn(
              "ml-1 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors",
              isFullscreen
                ? "border-accent bg-accent text-white hover:opacity-90"
                : "border-border bg-surface text-foreground hover:border-border-strong"
            )}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">বন্ধ করো</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">ফুল স্ক্রিন</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Step Pill Selector */}
      <div className="shrink-0 flex flex-wrap gap-1.5 border-b border-border/80 bg-surface-muted/25 px-4 py-2.5">
        {STEPS.map((item, idx) => {
          const isCurrent = idx === stepIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={cn(
                "cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all",
                isCurrent
                  ? "border-accent bg-accent text-white shadow-xs"
                  : "border-border bg-surface text-foreground/80 hover:border-border-strong hover:text-foreground"
              )}
            >
              {item.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Live Explanation Callout */}
      <div className="shrink-0 border-b border-border bg-slate-900 px-4 py-3 text-slate-100">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-sky-500/20 px-2 py-0.5 text-[10px] font-bold text-sky-300 ring-1 ring-sky-400/35">
            {step.badge}
          </span>
          <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300 ring-1 ring-emerald-400/35">
            হাইলাইট: {toBanglaDigits(highlightedSet.size)}টি মৌল
            {step.showCountNote ? ` · ${step.showCountNote}` : ""}
          </span>
        </div>

        <h5 className="mt-1.5 text-sm font-bold text-white sm:text-base">
          {step.title}
        </h5>
        <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
          {step.description}
        </p>

        {/* Period 3 trend bar */}
        {step.id === "prop-period" && (
          <div className="mt-2.5 flex flex-wrap items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-950/70 px-3 py-2 text-[11px]">
            <span className="rounded bg-rose-500/25 px-2 py-0.5 font-semibold text-rose-200">
              Na, Mg (তীব্র ধাতু)
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="rounded bg-emerald-500/25 px-2 py-0.5 font-semibold text-emerald-200">
              Al (ধাতু) · Si (উপধাতু)
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="rounded bg-sky-500/25 px-2 py-0.5 font-semibold text-sky-200">
              P, S, Cl (অধাতু)
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="rounded bg-purple-500/25 px-2 py-0.5 font-semibold text-purple-200">
              Ar (নিষ্ক্রিয় গ্যাস)
            </span>
          </div>
        )}

        {/* Group similarity switcher */}
        {step.id === "prop-group" && (
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            {GROUP_DEMO_OPTIONS.map((opt) => (
              <button
                key={opt.group}
                type="button"
                onClick={() => setGroupDemo(opt.group)}
                className={cn(
                  "cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                  groupDemo === opt.group
                    ? "border-amber-300 bg-amber-400/20 text-amber-200"
                    : "border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-500"
                )}
              >
                {opt.label}
              </button>
            ))}
            <span className="text-[11px] text-amber-200/90">
              → {activeGroupDemoInfo.note}
            </span>
          </div>
        )}
      </div>

      {/* Real 18-Column Modern Periodic Table */}
      <div
        className={cn(
          "bg-slate-950 px-3 py-3.5 sm:px-4",
          isFullscreen ? "flex-1 overflow-auto" : "overflow-x-auto"
        )}
      >
        <div
          className={cn(
            "mx-auto grid min-w-[940px] gap-[3px]",
            isFullscreen ? "w-full max-w-none gap-1" : "max-w-[1220px]"
          )}
          style={{
            gridTemplateColumns: "28px repeat(18, minmax(46px, 1fr))",
          }}
        >
          {/* Corner label */}
          <div
            style={{ gridRow: 1, gridColumn: 1 }}
            className="flex items-end justify-center pb-1 text-[8px] font-semibold text-slate-500"
          >
            পর্যায়↓
          </div>

          {/* Group Headers 1..18 */}
          {GROUPS.map((g) => {
            const active = isHeaderGroupActive(g);
            return (
              <div
                key={`g-${g}`}
                style={{ gridRow: 1, gridColumn: g + 1 }}
                className={cn(
                  "flex items-center justify-center rounded-md py-1 text-[10px] font-bold transition-colors",
                  active
                    ? "bg-amber-400/25 text-amber-200 ring-1 ring-amber-400/50"
                    : "text-slate-500"
                )}
              >
                {toBanglaDigits(g)}
              </div>
            );
          })}

          {/* Period Headers 1..7 */}
          {PERIODS.map((p) => {
            const active = isHeaderPeriodActive(p);
            return (
              <div
                key={`p-${p}`}
                style={{ gridRow: p + 1, gridColumn: 1 }}
                className={cn(
                  "flex items-center justify-center rounded-md text-[11px] font-bold transition-colors",
                  active
                    ? "bg-sky-400/25 text-sky-200 ring-1 ring-sky-400/50"
                    : "text-slate-500"
                )}
              >
                {toBanglaDigits(p)}
              </div>
            );
          })}

          {/* Live Summary Badge inside empty gap above transition metals */}
          <div
            style={{ gridRow: "2 / 4", gridColumn: "4 / 13" }}
            className="flex flex-col items-center justify-center px-3 text-center"
          >
            <div className="rounded-xl border border-slate-800 bg-slate-900/75 px-4 py-2.5">
              <div className="text-[10px] font-semibold text-slate-400">
                {step.badge}
              </div>
              <div className="mt-0.5 text-lg font-extrabold text-white">
                {toBanglaDigits(highlightedSet.size)}টি মৌল হাইলাইট করা আছে
              </div>
              <div className="mt-0.5 text-[10px] text-slate-300">
                {activeEl
                  ? `${activeEl.nameBn} (${activeEl.symbol}) · Z=${toBanglaDigits(activeEl.z)} · পর্যায় ${toBanglaDigits(activeEl.period)} · গ্রুপ ${activeEl.group !== null ? toBanglaDigits(activeEl.group) : "—"}`
                  : "যেকোনো মৌলে হোভার করলে এখানে তার তথ্য দেখাবে"}
              </div>
            </div>
          </div>

          {/* Placeholders for 57-71 and 89-103 */}
          <div
            style={{ gridRow: 7, gridColumn: 4 }}
            className={cn(
              "flex h-[52px] flex-col items-center justify-center rounded-md border border-dashed text-center transition-all",
              step.highlightPlaceholder?.includes("lanthanide")
                ? "border-pink-300 bg-pink-500/30 text-white ring-1 ring-pink-300/70"
                : "border-slate-700/70 bg-slate-900/40 text-slate-500 opacity-45"
            )}
          >
            <span className="text-[8.5px] font-bold">57–71</span>
            <span className="text-[7.5px]">১৫টি</span>
          </div>

          <div
            style={{ gridRow: 8, gridColumn: 4 }}
            className={cn(
              "flex h-[52px] flex-col items-center justify-center rounded-md border border-dashed text-center transition-all",
              step.highlightPlaceholder?.includes("actinide")
                ? "border-fuchsia-300 bg-fuchsia-500/30 text-white ring-1 ring-fuchsia-300/70"
                : "border-slate-700/70 bg-slate-900/40 text-slate-500 opacity-45"
            )}
          >
            <span className="text-[8.5px] font-bold">89–103</span>
            <span className="text-[7.5px]">১৫টি</span>
          </div>

          {/* Spacer */}
          <div style={{ gridRow: 9, gridColumn: "1 / 20" }} className="h-3" />

          {/* f-block row labels */}
          <div
            style={{ gridRow: 10, gridColumn: "1 / 5" }}
            className={cn(
              "flex items-center justify-end pr-2 text-right text-[10px] font-semibold transition-opacity",
              step.highlightPlaceholder?.includes("lanthanide")
                ? "text-pink-300 opacity-100"
                : "text-slate-500 opacity-50"
            )}
          >
            ল্যান্থানাইড (পর্যায় ৬, গ্রুপ ৩) →
          </div>

          <div
            style={{ gridRow: 11, gridColumn: "1 / 5" }}
            className={cn(
              "flex items-center justify-end pr-2 text-right text-[10px] font-semibold transition-opacity",
              step.highlightPlaceholder?.includes("actinide")
                ? "text-fuchsia-300 opacity-100"
                : "text-slate-500 opacity-50"
            )}
          >
            অ্যাক্টিনাইড (পর্যায় ৭, গ্রুপ ৩) →
          </div>

          {/* All 118 Elements */}
          {PERIODIC_ELEMENTS.map((el) => {
            const meta = CATEGORY_META[el.category];
            const isHighlighted = highlightedSet.has(el.z);

            return (
              <button
                key={el.z}
                type="button"
                onMouseEnter={() => setActiveEl(el)}
                onMouseLeave={() => setActiveEl(null)}
                onFocus={() => setActiveEl(el)}
                onBlur={() => setActiveEl(null)}
                onClick={() => setActiveEl(el)}
                style={{ gridRow: el.row + 1, gridColumn: el.col + 1 }}
                aria-label={`${el.nameBn}, প্রতীক ${el.symbol}, পারমাণবিক সংখ্যা ${toBanglaDigits(el.z)}`}
                className={cn(
                  "flex h-[52px] cursor-pointer flex-col items-center justify-center rounded-md border px-0.5 py-0.5 text-center transition-all duration-200 focus:outline-none",
                  meta.bg,
                  meta.border,
                  isHighlighted
                    ? "opacity-100 ring-1 ring-white/25 hover:z-10 hover:scale-[1.08] hover:border-white"
                    : "opacity-15 grayscale"
                )}
              >
                <span className={cn("font-mono text-[8px] leading-none font-bold", meta.text)}>
                  {el.z}
                </span>
                <span className="mt-0.5 text-[14px] leading-none font-extrabold text-white">
                  {el.symbol}
                </span>
                <span className="mt-0.5 w-full truncate text-[7px] leading-none text-slate-200/90">
                  {el.nameBn.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-border bg-surface-muted/40 px-4 py-2 text-[11px] text-muted">
        <span>
          {activeEl ? (
            <>
              <strong className="text-foreground">
                {activeEl.nameBn} ({activeEl.symbol})
              </strong>{" "}
              · Z={toBanglaDigits(activeEl.z)} · ভর {activeEl.mass} · পর্যায়{" "}
              {toBanglaDigits(activeEl.period)} · গ্রুপ{" "}
              {activeEl.group !== null ? toBanglaDigits(activeEl.group) : "—"} ·{" "}
              {CATEGORY_META[activeEl.category].label}
            </>
          ) : (
            "উপরের বাটনগুলোতে ক্লিক করে (a) থেকে (e) এবং ধর্মের ২টি নিয়ম ধাপে ধাপে মিলিয়ে দেখো।"
          )}
        </span>
        <span className="text-[10px]">
          {isFullscreen
            ? "কিবোর্ডে ← → দিয়ে ধাপ বদলাও, Esc চেপে বের হও।"
            : "মোবাইলে ছকটি ডানে-বামে স্ক্রোল করো।"}
        </span>
      </div>
    </div>
  );
}
