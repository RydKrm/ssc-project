"use client";

import { useState } from "react";
import {
  CATEGORY_META,
  PERIODIC_ELEMENTS,
  type PeriodicElement,
} from "@/data/periodicElements";
import { cn, toBanglaDigits } from "@/lib/utils";

type FamilyId =
  | "alkali"
  | "alkaline"
  | "coinage"
  | "halogen"
  | "noble"
  | "transition";

interface FamilyConfig {
  id: FamilyId;
  title: string;
  titleEn: string;
  groupLabel: string;
  badgeColor: string;
  highlightColor: string;
  summary: string;
  reaction?: string;
  exceptionNote?: string;
  memberZs: number[];
  excludedZs?: number[]; // e.g., H in group 1, Rg in group 11
  excludedLabel?: string;
}

const FAMILIES: FamilyConfig[] = [
  {
    id: "alkali",
    title: "ক্ষার ধাতু",
    titleEn: "Alkali Metals",
    groupLabel: "গ্রুপ ১ (H বাদে ৬টি)",
    badgeColor: "border-rose-400/60 bg-rose-500/20 text-rose-200",
    highlightColor: "ring-rose-400",
    summary:
      "পানিতে দ্রবীভূত হয়ে হাইড্রোজেন গ্যাস (H₂) ও ক্ষার তৈরি করে বলে এদের ক্ষার ধাতু বলে। এরা খুবই নরম ও সক্রিয় ধাতু।",
    reaction: "2Na + 2H₂O → 2NaOH (ক্ষার) + H₂↑",
    exceptionNote: "হাইড্রোজেন (H) গ্রুপ ১-এ থাকলেও এটি অধাতু — তাই ক্ষার ধাতু নয়!",
    memberZs: [3, 11, 19, 37, 55, 87],
    excludedZs: [1],
    excludedLabel: "অধাতু (ক্ষার ধাতু নয়)",
  },
  {
    id: "alkaline",
    title: "মৃৎক্ষার ধাতু",
    titleEn: "Alkaline Earth Metals",
    groupLabel: "গ্রুপ ২ (৬টি)",
    badgeColor: "border-orange-400/60 bg-orange-500/20 text-orange-200",
    highlightColor: "ring-orange-400",
    summary:
      "মাটিতে বিভিন্ন যৌগ হিসেবে পাওয়া যায় এবং পানির সাথে ক্ষার তৈরি করে বলে এদের মৃৎক্ষার ধাতু বলা হয়।",
    reaction: "MgO + H₂O → Mg(OH)₂ (ক্ষারীয়)",
    memberZs: [4, 12, 20, 38, 56, 88],
  },
  {
    id: "coinage",
    title: "মুদ্রা ধাতু",
    titleEn: "Coinage Metals",
    groupLabel: "গ্রুপ ১১ (প্রথম ৩টি)",
    badgeColor: "border-yellow-400/60 bg-yellow-500/20 text-yellow-200",
    highlightColor: "ring-yellow-400",
    summary:
      "প্রাচীনকাল থেকেই তামা (Cu), রূপা (Ag) ও সোনা (Au) দিয়ে মুদ্রা তৈরি ও ব্যবসা-বাণিজ্যের বিনিময় করা হতো!",
    reaction: "Cu (তামা) · Ag (রূপা) · Au (সোনা)",
    exceptionNote:
      "রন্টজেনিয়াম (Rg, Z=111) গ্রুপ ১১-তে থাকলেও এটি কৃত্রিম ও তেজস্ক্রিয় — তাই মুদ্রা ধাতু নয়!",
    memberZs: [29, 47, 79],
    excludedZs: [111],
    excludedLabel: "তেজস্ক্রিয় (মুদ্রা ধাতু নয়)",
  },
  {
    id: "halogen",
    title: "হ্যালোজেন গ্রুপ",
    titleEn: "Halogens (X)",
    groupLabel: "গ্রুপ ১৭ (৬টি)",
    badgeColor: "border-indigo-400/60 bg-indigo-500/20 text-indigo-200",
    highlightColor: "ring-indigo-400",
    summary:
      "'হ্যালোজেন' মানে লবণ উৎপাদনকারী (মূল উৎস সামুদ্রিক লবণ)। ধাতুর সাথে যুক্ত হয়ে লবণ এবং নিজেদের মধ্যে দ্বিমৌল অণু (Cl₂, I₂) বানায়!",
    reaction: "2Na + Cl₂ → 2NaCl (খাদ্যলবণ) · Na + F → NaF",
    memberZs: [9, 17, 35, 53, 85, 117],
  },
  {
    id: "noble",
    title: "নিষ্ক্রিয় গ্যাস",
    titleEn: "Inert / Noble Gases",
    groupLabel: "গ্রুপ ১৮ (৭টি)",
    badgeColor: "border-purple-400/60 bg-purple-500/20 text-purple-200",
    highlightColor: "ring-purple-400",
    summary:
      "সর্বশেষ শক্তিস্তর প্রয়োজনীয় ইলেকট্রনে পূর্ণ থাকে বলে এরা সাধারণত কোনো বিক্রিয়ায় অংশ নেয় না — তাই এদের নিষ্ক্রিয় গ্যাস বলে।",
    reaction: "He (2) · Ne (2,8) · Ar (2,8,8) — পূর্ণ স্তর!",
    exceptionNote:
      "He থেকে Rn পর্যন্ত সবকটিই সাধারণ তাপমাত্রায় গ্যাস; তবে অতি-ভারী কৃত্রিম মৌল ওগানেসন (Og, Z=118) নিয়ে তাত্ত্বিক পূর্বাভাস হলো এটি সাধারণ তাপমাত্রায় কঠিন হতে পারে।",
    memberZs: [2, 10, 18, 36, 54, 86, 118],
  },
  {
    id: "transition",
    title: "অবস্থান্তর মৌল",
    titleEn: "Transition Metals",
    groupLabel: "d-ব্লক (গ্রুপ ৩–১২)",
    badgeColor: "border-amber-400/60 bg-amber-500/20 text-amber-200",
    highlightColor: "ring-amber-400",
    summary:
      "সবগুলোই ধাতু এবং d-ব্লকের অন্তর্ভুক্ত। যেসব d-ব্লক মৌলের সুস্থিত আয়নের d অরবিটাল আংশিক পূর্ণ থাকে (যেমন Fe, Ni, Cr), তারা একাধিক যোজনী দেখায়, রঙিন যৌগ গঠন করে ও প্রভাবক হিসেবে কাজ করে!",
    reaction: "উদাহরণ: Fe²⁺/Fe³⁺ · রঙিন যৌগ (CuSO₄ নীল) · প্রভাবক (Fe, Ni)",
    exceptionNote:
      "সব d-ব্লক মৌল অবস্থান্তর নয়! যেমন Zn (3d¹⁰ পূর্ণ) বা Sc³⁺ (3d⁰ খালি) — এ নিয়ে HSC-তে আরও বিস্তারিত পড়বে।",
    memberZs: PERIODIC_ELEMENTS.filter(
      (el) => el.block === "d" && el.row <= 7
    ).map((el) => el.z),
  },
];

const GROUPS = Array.from({ length: 18 }, (_, i) => i + 1);
const PERIODS = Array.from({ length: 7 }, (_, i) => i + 1);

export function SpecialGroupNamesLab() {
  const [familyId, setFamilyId] = useState<FamilyId>("alkali");
  const [selectedEl, setSelectedEl] = useState<PeriodicElement | null>(null);

  const family = FAMILIES.find((f) => f.id === familyId) ?? FAMILIES[0];
  const memberSet = new Set(family.memberZs);
  const excludedSet = new Set(family.excludedZs ?? []);

  const memberElements = PERIODIC_ELEMENTS.filter((el) =>
    memberSet.has(el.z)
  ).sort((a, b) => a.z - b.z);

  const excludedElements = PERIODIC_ELEMENTS.filter((el) =>
    excludedSet.has(el.z)
  );

  // For transition metals show key highlights cleanly instead of crowding 38 tiles
  const displayedCutout =
    family.id === "transition"
      ? memberElements.filter((el) =>
          [22, 24, 25, 26, 27, 28, 29, 47, 79].includes(el.z)
        )
      : memberElements;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      {/* Header */}
      <div className="border-b border-border bg-surface-muted/50 px-4 py-3">
        <span className="text-[11px] font-semibold text-accent">
          ইন্টারেক্টিভ এক্সপ্লোরার · বিভিন্ন গ্রুপের বিশেষ নাম ও অবস্থান
        </span>
        <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
          যেকোনো গ্রুপ-নামে ক্লিক করো — পর্যায় সারণিতে তার সদস্যদের সাথে সাথে দেখো!
        </h4>
      </div>

      {/* Family Buttons */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/80 bg-surface-muted/25 px-4 py-2.5">
        {FAMILIES.map((item) => {
          const active = item.id === family.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setFamilyId(item.id);
                setSelectedEl(null);
              }}
              className={cn(
                "cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-all",
                active
                  ? "border-accent bg-accent text-white shadow-xs"
                  : "border-border bg-surface text-foreground/85 hover:border-border-strong"
              )}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      {/* Active Family Details & Mini Table */}
      <div className="space-y-4 bg-slate-950 p-4 text-slate-100">
        {/* Info Card */}
        <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/75 p-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <h5 className="text-base font-extrabold text-white">
              {family.title}{" "}
              <span className="text-xs font-medium text-slate-400">
                ({family.titleEn})
              </span>
            </h5>
            <span
              className={cn(
                "rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold",
                family.badgeColor
              )}
            >
              {family.groupLabel}
            </span>
          </div>

          <p className="text-xs leading-relaxed text-slate-300">
            {family.summary}
          </p>

          {family.reaction && (
            <div className="inline-block rounded-lg border border-slate-700/80 bg-slate-950/80 px-3 py-1.5 font-mono text-[11px] font-semibold text-sky-200">
              {family.reaction}
            </div>
          )}

          {family.exceptionNote && (
            <div className="rounded-lg border border-amber-400/35 bg-amber-500/10 px-3 py-1.5 text-[11px] text-amber-100">
              💡 {family.exceptionNote}
            </div>
          )}
        </div>

        {/* Sliced Member Tiles */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-semibold text-slate-400">
            {family.id === "transition"
              ? "উল্লেখযোগ্য অবস্থান্তর মৌলের উদাহরণ (নিচের মিনি-ম্যাপে পুরো d-ব্লক দেখো):"
              : `এই পরিবারের সদস্য মৌলসমূহ (${toBanglaDigits(memberElements.length)}টি):`}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {displayedCutout.map((el) => {
              const meta = CATEGORY_META[el.category];
              const isSelected = selectedEl?.z === el.z;
              return (
                <button
                  key={el.z}
                  type="button"
                  onClick={() => setSelectedEl(el)}
                  onMouseEnter={() => setSelectedEl(el)}
                  className={cn(
                    "flex h-[56px] w-[58px] cursor-pointer flex-col items-center justify-center rounded-lg border text-center transition-all hover:scale-[1.06]",
                    meta.bg,
                    meta.border,
                    isSelected && "ring-2 ring-white border-white scale-[1.06]"
                  )}
                >
                  <span className={cn("font-mono text-[8.5px] font-bold leading-none", meta.text)}>
                    {el.z}
                  </span>
                  <span className="mt-0.5 text-[15px] font-extrabold leading-none text-white">
                    {el.symbol}
                  </span>
                  <span className="mt-0.5 w-full truncate px-0.5 text-[7.5px] leading-none text-slate-200">
                    {el.nameBn.split(" ")[0]}
                  </span>
                </button>
              );
            })}

            {excludedElements.map((el) => (
              <div
                key={el.z}
                className="flex h-[56px] flex-col items-center justify-center rounded-lg border border-dashed border-slate-500/70 bg-slate-900/50 px-2.5 text-center opacity-75"
                title={family.excludedLabel}
              >
                <span className="font-mono text-[8px] text-slate-400">
                  {el.z}
                </span>
                <span className="text-[13px] font-bold text-slate-300 line-through">
                  {el.symbol}
                </span>
                <span className="text-[7px] text-amber-300">
                  বাদ ({family.excludedLabel?.split(" ")[0]})
                </span>
              </div>
            ))}
          </div>

          {selectedEl && (
            <div className="pt-1 text-[11px] text-sky-200">
              নির্বাচিত:{" "}
              <strong className="text-white">
                {selectedEl.nameBn} ({selectedEl.nameEn})
              </strong>{" "}
              · প্রতীক <strong className="text-white">{selectedEl.symbol}</strong> · Z=
              {toBanglaDigits(selectedEl.z)} · ভর {selectedEl.mass} · সাধারণ অবস্থা:{" "}
              {selectedEl.state}
            </div>
          )}
        </div>

        {/* Mini Periodic Table Highlight Map */}
        <div className="overflow-x-auto rounded-xl border border-slate-800/90 bg-slate-950 p-3">
          <div
            className="mx-auto grid min-w-[500px] max-w-[740px] gap-[3px]"
            style={{ gridTemplateColumns: "22px repeat(18, minmax(22px, 1fr))" }}
          >
            {GROUPS.map((g) => (
              <div
                key={`g-${g}`}
                style={{ gridRow: 1, gridColumn: g + 1 }}
                className="text-center text-[8px] font-bold text-slate-500"
              >
                {g}
              </div>
            ))}
            {PERIODS.map((p) => (
              <div
                key={`p-${p}`}
                style={{ gridRow: p + 1, gridColumn: 1 }}
                className="flex items-center justify-center text-[8.5px] font-bold text-slate-500"
              >
                {p}
              </div>
            ))}

            {PERIODIC_ELEMENTS.filter((el) => el.row <= 7).map((el) => {
              const meta = CATEGORY_META[el.category];
              const isMember = memberSet.has(el.z);
              const isExcluded = excludedSet.has(el.z);

              return (
                <button
                  key={el.z}
                  type="button"
                  onMouseEnter={() => isMember && setSelectedEl(el)}
                  onClick={() => isMember && setSelectedEl(el)}
                  style={{ gridRow: el.row + 1, gridColumn: el.col + 1 }}
                  className={cn(
                    "flex h-[22px] items-center justify-center rounded-[3px] border text-[8px] font-bold transition-all",
                    meta.bg,
                    meta.border,
                    isMember
                      ? cn("cursor-pointer text-white opacity-100 ring-1", family.highlightColor)
                      : isExcluded
                        ? "border-dashed border-amber-400/70 text-amber-200 opacity-70"
                        : "opacity-15 grayscale"
                  )}
                  title={`${el.nameBn} (${el.symbol})`}
                >
                  {el.symbol}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
