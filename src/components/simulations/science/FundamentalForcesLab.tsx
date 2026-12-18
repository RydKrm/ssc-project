"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";

gsap.registerPlugin(useGSAP);

type FundamentalForceId = "gravity" | "em" | "weak" | "strong";

interface FundamentalForcesLabProps {
  force: FundamentalForceId;
}

const META: Record<FundamentalForceId, { badge: string; title: string; desc: string }> = {
  gravity: {
    badge: "GSAP অ্যানিমেশন · ১. মহাকর্ষ বল",
    title: "অসীম পাল্লার আকর্ষণ বল: সূর্যের চারপাশে পৃথিবীর ঘূর্ণন",
    desc: "ভর থাকার কারণে সূর্য ও পৃথিবী পরস্পরকে আকর্ষণ করে — সবলতা সবচেয়ে কম (১০⁻³⁸) হলেও পাল্লা অসীম।",
  },
  em: {
    badge: "GSAP অ্যানিমেশন · ২. তড়িৎচৌম্বক বল",
    title: "বিপরীত চার্জ (+, −) আকর্ষণ করে এবং সমধর্মী চার্জ (+, +) বিকর্ষণ করে",
    desc: "তড়িৎচৌম্বক বল আকর্ষণ ও বিকর্ষণ উভয়ই করতে পারে; ঘর্ষণ, ধাক্কা ও রাসায়নিক বন্ধন এরই ফল।",
  },
  weak: {
    badge: "GSAP অ্যানিমেশন · ৩. দুর্বল নিউক্লীয় বল",
    title: "বিটা ক্ষয় (Beta Decay): নিউট্রন ভেঙে প্রোটন ও ইলেকট্রন তৈরি",
    desc: "অত্যন্ত ক্ষুদ্র পাল্লায় (১০⁻¹⁸ m) কাজ করে তেজস্ক্রিয় ক্ষয় ও সূর্যের ভেতরে শক্তি উৎপাদন ঘটায়।",
  },
  strong: {
    badge: "GSAP অ্যানিমেশন · ৪. সবল নিউক্লীয় বল",
    title: "প্রকৃতির সবচেয়ে শক্তিশালী বল: প্রোটন–নিউট্রনকে নিউক্লিয়াসে বেঁধে রাখা",
    desc: "প্রোটনগুলোর মধ্যকার প্রবল তড়িৎ বিকর্ষণকে হার মানিয়ে নিউক্লিয়াসকে একত্র রাখে (পাল্লা ১০⁻¹⁵ m)।",
  },
};

export function FundamentalForcesLab({ force }: FundamentalForcesLabProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const meta = META[force] ?? META.gravity;

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: force === "gravity" ? 0 : 1.3,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: force === "gravity" ? 5.0 : 4.0,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [force], revertOnUpdate: true }
  );

  const state = useMemo(() => {
    if (force === "gravity") {
      const angle = prog * Math.PI * 2;
      const ex = 280 + Math.cos(angle) * 110;
      const ey = 85 + Math.sin(angle) * 46;
      return { ex, ey };
    }
    if (force === "em") {
      // Top pair (+ and -) attract inward; bottom pair (+ and +) repel outward
      const t = Math.sin(prog * Math.PI); // 0 -> 1 -> 0
      const attractSep = 95 - t * 50;
      const repelSep = 50 + t * 75;
      return { attractSep, repelSep };
    }
    if (force === "weak") {
      // 0..0.35: neutron sitting, 0.35..1.0: decays into proton + electron + antineutrino flying out
      const decayed = prog >= 0.35;
      const t = decayed ? (prog - 0.35) / 0.65 : 0;
      const ex = 260 + t * 185;
      const ey = 85 - t * 42;
      const nx = 260 + t * 175;
      const ny = 85 + t * 42;
      return { decayed, ex, ey, nx, ny, flash: prog >= 0.33 && prog <= 0.43 };
    }
    // strong: nucleons vibrating tightly inside nucleus with binding glow
    const pulse = Math.sin(prog * Math.PI * 4) * 2.5;
    return { pulse };
  }, [force, prog]);

  function togglePlay() {
    const tl = tlRef.current;
    if (!tl) return;
    if (tl.paused()) {
      tl.resume();
      setIsPlaying(true);
    } else {
      tl.pause();
      setIsPlaying(false);
    }
  }

  function replay() {
    const tl = tlRef.current;
    if (!tl) return;
    setProg(0);
    tl.restart();
    setIsPlaying(true);
  }

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            {meta.badge}
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            {meta.title}
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "থামান" : "চালান"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={replay}
            aria-label="আবার দেখান"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Stage */}
      <div className="space-y-2 p-4">
        {force === "gravity" ? (
          <svg viewBox="0 0 560 170" className="h-auto w-full rounded-xl border border-border bg-surface-muted/40">
            <ellipse cx={280} cy={85} rx={110} ry={46} fill="none" stroke="currentColor" strokeOpacity={0.22} strokeDasharray="4 3" />
            <line x1={280} y1={85} x2={state.ex} y2={state.ey} stroke="#e11d48" strokeOpacity={0.6} strokeWidth={1.8} strokeDasharray="3 2" />
            <circle cx={280} cy={85} r={22} fill="#f59e0b" />
            <text x={280} y={89} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#fff">
              সূর্য
            </text>
            <circle cx={state.ex} cy={state.ey} r={10} fill="#2563eb" />
            <text x={state.ex} y={(state.ey ?? 85) - 14} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#2563eb">
              পৃথিবী
            </text>
          </svg>
        ) : force === "em" ? (
          <svg viewBox="0 0 560 170" className="h-auto w-full rounded-xl border border-border bg-surface-muted/40">
            {/* Top: Attraction */}
            <text x={280} y={22} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#059669">
              বিপরীত চার্জ (+ ও −): পরস্পরকে আকর্ষণ করে
            </text>
            <circle cx={280 - (state.attractSep ?? 70)} cy={52} r={14} fill="#e11d48" />
            <text x={280 - (state.attractSep ?? 70)} y={56} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#fff">+</text>
            <circle cx={280 + (state.attractSep ?? 70)} cy={52} r={14} fill="#2563eb" />
            <text x={280 + (state.attractSep ?? 70)} y={56} textAnchor="middle" fontSize={13} fontWeight="bold" fill="#fff">−</text>

            {/* Bottom: Repulsion */}
            <text x={280} y={102} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#e11d48">
              সমধর্মী চার্জ (+ ও +): পরস্পরকে বিকর্ষণ করে দূরে ঠেলে দেয়
            </text>
            <circle cx={280 - (state.repelSep ?? 70)} cy={132} r={14} fill="#e11d48" />
            <text x={280 - (state.repelSep ?? 70)} y={136} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#fff">+</text>
            <circle cx={280 + (state.repelSep ?? 70)} cy={132} r={14} fill="#e11d48" />
            <text x={280 + (state.repelSep ?? 70)} y={136} textAnchor="middle" fontSize={12} fontWeight="bold" fill="#fff">+</text>
          </svg>
        ) : force === "weak" ? (
          <svg viewBox="0 0 560 170" className="h-auto w-full rounded-xl border border-border bg-surface-muted/40">
            <text x={280} y={22} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="currentColor" opacity={0.9}>
              {state.decayed
                ? "দুর্বল নিউক্লীয় বলের প্রভাবে নিউট্রন ভেঙে প্রোটন (+), ইলেকট্রন (e⁻) ও অ্যান্টি-নিউট্রিনো তৈরি হলো!"
                : "অস্থিতিশীল নিউট্রন (n)"}
            </text>
            {state.flash ? <circle cx={260} cy={85} r={30} fill="#f59e0b" fillOpacity={0.35} /> : null}
            {!state.decayed ? (
              <g transform="translate(260, 85)">
                <circle r={20} fill="#64748b" />
                <text y={4} textAnchor="middle" fontSize={11} fontWeight="bold" fill="#fff">n⁰</text>
              </g>
            ) : (
              <>
                <g transform="translate(245, 85)">
                  <circle r={19} fill="#e11d48" />
                  <text y={4} textAnchor="middle" fontSize={11} fontWeight="bold" fill="#fff">p⁺</text>
                </g>
                <g transform={`translate(${state.ex}, ${state.ey})`}>
                  <circle r={8} fill="#2563eb" />
                  <text y={-12} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#2563eb">ইলেকট্রন (e⁻)</text>
                </g>
                <g transform={`translate(${state.nx}, ${state.ny})`}>
                  <circle r={6} fill="#10b981" />
                  <text y={18} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#059669">অ্যান্টি-নিউট্রিনো (ν̄)</text>
                </g>
              </>
            )}
          </svg>
        ) : (
          <svg viewBox="0 0 560 170" className="h-auto w-full rounded-xl border border-border bg-surface-muted/40">
            <text x={280} y={22} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="currentColor" opacity={0.9}>
              তড়িৎ বিকর্ষণের পরও সবল নিউক্লীয় বল প্রোটন ও নিউট্রনকে শক্তভাবে বেঁধে রেখেছে
            </text>
            {/* Strong binding aura */}
            <circle cx={280} cy={92} r={44 + (state.pulse ?? 0)} fill="#f59e0b" fillOpacity={0.16} stroke="#f59e0b" strokeDasharray="4 3" />
            {/* Nucleons */}
            <circle cx={264} cy={80} r={14} fill="#e11d48" />
            <text x={264} y={84} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#fff">p⁺</text>
            <circle cx={296} cy={80} r={14} fill="#64748b" />
            <text x={296} y={84} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#fff">n⁰</text>
            <circle cx={264} cy={106} r={14} fill="#64748b" />
            <text x={264} y={110} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#fff">n⁰</text>
            <circle cx={296} cy={106} r={14} fill="#e11d48" />
            <text x={296} y={110} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#fff">p⁺</text>
          </svg>
        )}
        <p className="text-xs text-muted">{meta.desc}</p>
      </div>
    </div>
  );
}
