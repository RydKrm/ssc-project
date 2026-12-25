"use client";

import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

type GroupDemoId = "g1" | "g2" | "g17" | "g18";

interface AtomDemo {
  symbol: string;
  nameBn: string;
  z: number;
  shells: number[];
  outerCount: number;
  ionLabel: string;
  reaction: string;
  speedNote: string;
  color: string;
}

interface GroupDemoConfig {
  id: GroupDemoId;
  label: string;
  title: string;
  valenceBadge: string;
  actionType: "lose1" | "lose2" | "gain1" | "inert";
  actionBtnLabel: string;
  why: string;
  trendNote: string;
  atoms: AtomDemo[];
}

const GROUP_DEMOS: GroupDemoConfig[] = [
  {
    id: "g1",
    label: "গ্রুপ ১ (ক্ষার ধাতু)",
    title: "Li, Na, K — সবার শেষ স্তরে ১টি ইলেকট্রন!",
    valenceBadge: "যোজ্যতা ইলেকট্রন = ১টি",
    actionType: "lose1",
    actionBtnLabel: "বিক্রিয়া চালাও (১টি e⁻ ছাড়ো!)",
    why: "সবার সর্বশেষ শক্তিস্তরে ঠিক ১টি ইলেকট্রন থাকে। তাই তিনটি মৌলই স্থিতিশীল হতে ১টি করে ইলেকট্রন ত্যাগ করে +1 আয়ন তৈরি করে এবং পানির সাথে একইভাবে ক্ষার ও H₂ গ্যাস তৈরি করে!",
    trendNote: "সক্রিয়তার ক্রম: Li < Na < K (নিচের দিকে আকার বড় বলে বিক্রিয়া আরও দ্রুত হয়!)",
    atoms: [
      {
        symbol: "Li",
        nameBn: "লিথিয়াম",
        z: 3,
        shells: [2, 1],
        outerCount: 1,
        ionLabel: "Li⁺",
        reaction: "2Li + 2H₂O → 2LiOH + H₂↑",
        speedNote: "ধীরে বিক্রিয়া",
        color: "#f472b6",
      },
      {
        symbol: "Na",
        nameBn: "সোডিয়াম",
        z: 11,
        shells: [2, 8, 1],
        outerCount: 1,
        ionLabel: "Na⁺",
        reaction: "2Na + 2H₂O → 2NaOH + H₂↑",
        speedNote: "দ্রুত বিক্রিয়া",
        color: "#fb7185",
      },
      {
        symbol: "K",
        nameBn: "পটাশিয়াম",
        z: 19,
        shells: [2, 8, 8, 1],
        outerCount: 1,
        ionLabel: "K⁺",
        reaction: "2K + 2H₂O → 2KOH + H₂↑",
        speedNote: "অত্যন্ত তীব্র!",
        color: "#ef4444",
      },
    ],
  },
  {
    id: "g2",
    label: "গ্রুপ ২ (মৃৎক্ষার)",
    title: "Be, Mg, Ca — সবার শেষ স্তরে ২টি ইলেকট্রন!",
    valenceBadge: "যোজ্যতা ইলেকট্রন = ২টি",
    actionType: "lose2",
    actionBtnLabel: "বিক্রিয়া চালাও (২টি e⁻ ছাড়ো!)",
    why: "তিনটি মৌলেরই সর্বশেষ শক্তিস্তরে ২টি ইলেকট্রন থাকে। তাই তিনটিই ২টি ইলেকট্রন ত্যাগ করে +2 আয়ন তৈরি করে এবং অক্সিজেনের সাথে একই সূত্রে (MO) অক্সাইড গঠন করে!",
    trendNote: "সক্রিয়তার ক্রম: Be < Mg < Ca (আকার বড় হলেই ২টি e⁻ ত্যাগ আরও সহজ হয়!)",
    atoms: [
      {
        symbol: "Be",
        nameBn: "বেরিলিয়াম",
        z: 4,
        shells: [2, 2],
        outerCount: 2,
        ionLabel: "Be²⁺",
        reaction: "2Be + O₂ → 2BeO",
        speedNote: "কম সক্রিয়",
        color: "#fdba74",
      },
      {
        symbol: "Mg",
        nameBn: "ম্যাগনেসিয়াম",
        z: 12,
        shells: [2, 8, 2],
        outerCount: 2,
        ionLabel: "Mg²⁺",
        reaction: "2Mg + O₂ → 2MgO",
        speedNote: "মাঝারি সক্রিয়",
        color: "#fb923c",
      },
      {
        symbol: "Ca",
        nameBn: "ক্যালসিয়াম",
        z: 20,
        shells: [2, 8, 8, 2],
        outerCount: 2,
        ionLabel: "Ca²⁺",
        reaction: "2Ca + O₂ → 2CaO",
        speedNote: "বেশি সক্রিয়!",
        color: "#f97316",
      },
    ],
  },
  {
    id: "g17",
    label: "গ্রুপ ১৭ (হ্যালোজেন)",
    title: "F, Cl, Br — সবার শেষ স্তরে ৭টি ইলেকট্রন!",
    valenceBadge: "যোজ্যতা ইলেকট্রন = ৭টি (১টি কম)",
    actionType: "gain1",
    actionBtnLabel: "বিক্রিয়া চালাও (১টি e⁻ নাও!)",
    why: "তিনটি মৌলেরই অষ্টক পূর্ণ করতে মাত্র ১টি ইলেকট্রন কম! তাই সবাই বাইরে থেকে ১টি ইলেকট্রন গ্রহণ করে −1 আয়ন তৈরি করে এবং সোডিয়ামের (Na) সাথে একই ধরনের লবণ (NaF, NaCl, NaBr) বানায়!",
    trendNote: "সক্রিয়তার ক্রম: F > Cl > Br (ছোট আকারের কারণে ফ্লুরিন সবচেয়ে তীব্র!)",
    atoms: [
      {
        symbol: "F",
        nameBn: "ফ্লুরিন",
        z: 9,
        shells: [2, 7],
        outerCount: 7,
        ionLabel: "F⁻",
        reaction: "2Na + F₂ → 2NaF",
        speedNote: "সবচেয়ে তীব্র!",
        color: "#6366f1",
      },
      {
        symbol: "Cl",
        nameBn: "ক্লোরিন",
        z: 17,
        shells: [2, 8, 7],
        outerCount: 7,
        ionLabel: "Cl⁻",
        reaction: "2Na + Cl₂ → 2NaCl",
        speedNote: "দ্রুত বিক্রিয়া",
        color: "#818cf8",
      },
      {
        symbol: "Br",
        nameBn: "ব্রোমিন",
        z: 35,
        shells: [2, 8, 18, 7],
        outerCount: 7,
        ionLabel: "Br⁻",
        reaction: "2Na + Br₂ → 2NaBr",
        speedNote: "তুলনামূলক ধীর",
        color: "#a78bfa",
      },
    ],
  },
  {
    id: "g18",
    label: "গ্রুপ ১৮ (নিষ্ক্রিয় গ্যাস)",
    title: "He, Ne, Ar — সবার শেষ স্তর সম্পূর্ণ পূর্ণ!",
    valenceBadge: "পূর্ণ স্থিতিশীল স্তর (দ্বিত্ব / অষ্টক)",
    actionType: "inert",
    actionBtnLabel: "বিক্রিয়ার চেষ্টা করো!",
    why: "হিলিয়ামের ২টি (দ্বিত্ব) এবং নিয়ন ও আর্গনের ৮টি (অষ্টক) ইলেকট্রন দিয়ে শেষ শক্তিস্তর সম্পূর্ণ পূর্ণ। তাই কেউ ইলেকট্রন দিতেও চায় না, নিতেও চায় না — সবাই বিক্রিয়ায় নিষ্ক্রিয়!",
    trendNote: "সবারই সাধারণ অবস্থা: বর্ণহীন, গন্ধহীন, এক-পরমাণুক গ্যাস!",
    atoms: [
      {
        symbol: "He",
        nameBn: "হিলিয়াম",
        z: 2,
        shells: [2],
        outerCount: 2,
        ionLabel: "He (স্থিতিশীল)",
        reaction: "সাধারণ অবস্থায় বিক্রিয়া নেই",
        speedNote: "নিষ্ক্রিয়",
        color: "#c084fc",
      },
      {
        symbol: "Ne",
        nameBn: "নিয়ন",
        z: 10,
        shells: [2, 8],
        outerCount: 8,
        ionLabel: "Ne (স্থিতিশীল)",
        reaction: "সাধারণ অবস্থায় বিক্রিয়া নেই",
        speedNote: "নিষ্ক্রিয়",
        color: "#a855f7",
      },
      {
        symbol: "Ar",
        nameBn: "আর্গন",
        z: 18,
        shells: [2, 8, 8],
        outerCount: 8,
        ionLabel: "Ar (স্থিতিশীল)",
        reaction: "সাধারণ অবস্থায় বিক্রিয়া নেই",
        speedNote: "নিষ্ক্রিয়",
        color: "#9333ea",
      },
    ],
  },
];

function TrioAtomSvg({
  atom,
  actionType,
  reacted,
}: {
  atom: AtomDemo;
  actionType: GroupDemoConfig["actionType"];
  reacted: boolean;
}) {
  const cx = 78;
  const cy = 62;
  const numShells = atom.shells.length;
  const maxR = Math.min(44, 24 + numShells * 6);
  const loseCount = actionType === "lose2" ? 2 : actionType === "lose1" ? 1 : 0;

  return (
    <svg
      viewBox="0 0 156 138"
      className="mx-auto h-[130px] w-[146px]"
      role="img"
      aria-label={`${atom.nameBn} পরমাণুর গ্রুপ বিক্রিয়া`}
    >
      {/* Shells */}
      {atom.shells.map((cnt, sIdx) => {
        const isOuter = sIdx === numShells - 1;
        const r = 16 + ((sIdx + 1) / numShells) * (maxR - 16);
        const visualDots = Math.min(cnt, 8);
        const staticCount =
          isOuter && loseCount > 0 ? Math.max(0, visualDots - loseCount) : visualDots;
        const slotCount =
          isOuter && actionType === "gain1" ? visualDots + 1 : visualDots;

        return (
          <g key={`sh-${sIdx}`}>
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke={isOuter ? atom.color : "#475569"}
              strokeWidth={isOuter ? 1.8 : 1}
              strokeDasharray={isOuter ? undefined : "2.5 2.5"}
            />
            {/* Static electron dots */}
            {Array.from({ length: staticCount }, (_, eIdx) => {
              const offset = actionType === "gain1" ? 1 : loseCount;
              const angle = isOuter
                ? (2 * Math.PI * (eIdx + offset)) / slotCount
                : (2 * Math.PI * eIdx) / Math.max(1, visualDots) - Math.PI / 2;
              return (
                <circle
                  key={`ed-${sIdx}-${eIdx}`}
                  cx={cx + r * Math.cos(angle)}
                  cy={cy + r * Math.sin(angle)}
                  r={isOuter ? 3.2 : 2}
                  fill={isOuter ? "#38bdf8" : "#64748b"}
                />
              );
            })}

            {/* Animated outgoing electrons for Group 1 & Group 2 */}
            {isOuter &&
              loseCount > 0 &&
              Array.from({ length: loseCount }, (_, mIdx) => {
                const angle = (2 * Math.PI * mIdx) / Math.max(1, visualDots);
                const startX = cx + r * Math.cos(angle);
                const startY = cy + r * Math.sin(angle);
                const dx = Math.cos(angle) * (reacted ? 22 : 0);
                const dy = Math.sin(angle) * (reacted ? 22 : 0);
                return (
                  <g
                    key={`out-${mIdx}`}
                    style={{
                      transform: `translate(${dx}px, ${dy}px)`,
                      transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <circle
                      cx={startX}
                      cy={startY}
                      r={4.2}
                      fill="#fde047"
                      stroke="#0f172a"
                      strokeWidth={1}
                    />
                  </g>
                );
              })}

            {/* Animated incoming electron for Group 17 */}
            {isOuter && actionType === "gain1" && (
              <>
                {!reacted && (
                  <circle
                    cx={cx + r}
                    cy={cy}
                    r={4.5}
                    fill="rgba(34,211,238,0.15)"
                    stroke="#22d3ee"
                    strokeWidth={1.2}
                    strokeDasharray="2 2"
                  />
                )}
                <g
                  style={{
                    transform: `translateX(${reacted ? r : r + 20}px)`,
                    transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={4.4}
                    fill="#22d3ee"
                    stroke="#fff"
                    strokeWidth={1}
                  />
                </g>
              </>
            )}
          </g>
        );
      })}

      {/* Inert shield glow */}
      {actionType === "inert" && reacted && (
        <circle
          cx={cx}
          cy={cy}
          r={maxR + 8}
          fill="none"
          stroke="#c084fc"
          strokeWidth={1.8}
          strokeDasharray="4 4"
        />
      )}

      {/* Nucleus */}
      <circle cx={cx} cy={cy} r={14} fill={atom.color} />
      <text
        x={cx}
        y={cy + 4}
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="800"
        fill="#fff"
      >
        {reacted && actionType !== "inert" ? atom.ionLabel : atom.symbol}
      </text>

      <text x={cx} y={126} textAnchor="middle" fontSize="9.5" fill="#cbd5e1">
        {atom.shells.join(", ")}
      </text>
    </svg>
  );
}

export function SameGroupSamePropertiesAnimation() {
  const [groupId, setGroupId] = useState<GroupDemoId>("g1");
  const [reacted, setReacted] = useState(false);

  const demo = GROUP_DEMOS.find((g) => g.id === groupId) ?? GROUP_DEMOS[0];

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-sky-300">
            ইন্টারেক্টিভ অ্যানিমেশন · একই গ্রুপ = একই রাসায়নিক আচরণ!
          </span>
          <h4 className="text-sm font-bold text-white">{demo.title}</h4>
        </div>

        <button
          type="button"
          onClick={() => setReacted((r) => !r)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-sky-400/70 bg-sky-500/20 px-3 py-1.5 text-xs font-bold text-sky-200 hover:bg-sky-500/30"
        >
          {reacted ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              রিসেট করো
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              {demo.actionBtnLabel}
            </>
          )}
        </button>
      </div>

      {/* Group Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {GROUP_DEMOS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setGroupId(item.id);
              setReacted(false);
            }}
            className={cn(
              "cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all",
              item.id === demo.id
                ? "border-white bg-white/15 text-white"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.label}
          </button>
        ))}

        <span className="ml-auto rounded-md bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
          {demo.valenceBadge}
        </span>
      </div>

      {/* 3 Atoms Side-by-Side */}
      <div className="grid gap-3 p-4 sm:grid-cols-3">
        {demo.atoms.map((atom) => (
          <div
            key={atom.symbol}
            className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-center"
          >
            <div className="text-xs font-extrabold text-white">
              {atom.nameBn} ({atom.symbol}, Z={toBanglaDigits(atom.z)})
            </div>

            <TrioAtomSvg
              atom={atom}
              actionType={demo.actionType}
              reacted={reacted}
            />

            <div className="mt-1 w-full rounded-md border border-slate-700/80 bg-slate-950/80 px-2 py-1 font-mono text-[10px] font-semibold text-sky-200">
              {atom.reaction}
            </div>

            <span className="mt-1.5 text-[10px] font-bold text-amber-300">
              {reacted ? `${atom.ionLabel} · ${atom.speedNote}` : atom.speedNote}
            </span>
          </div>
        ))}
      </div>

      {/* Explanation Footer */}
      <div className="space-y-1 border-t border-slate-800 bg-slate-900/75 px-4 py-3 text-xs leading-relaxed text-slate-300">
        <p>
          <strong className="text-white">কেন একই রকম?</strong> {demo.why}
        </p>
        <p className="text-[11px] font-semibold text-amber-200">
          ⚡ {demo.trendNote}
        </p>
      </div>
    </div>
  );
}
