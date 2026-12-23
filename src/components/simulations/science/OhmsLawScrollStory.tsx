"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface OhmStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
  presetV?: number;
  presetR?: number;
}

const STEPS: OhmStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "ওহমের বিবৃতি",
    title: "তাপমাত্রা স্থির থাকলে প্রবাহ বিভব পার্থক্যের সমানুপাতিক!",
    body: (
      <>
        ১৮২৭ সালে জার্মান বিজ্ঞানী <strong>জর্জ সাইমন ওহম</strong> একটি সহজ অথচ
        যুগান্তকারী নিয়ম আবিষ্কার করেন। তিনি দেখেন যে —{" "}
        <strong>তাপমাত্রা ও অন্যান্য ভৌত অবস্থা স্থির থাকলে</strong> কোনো
        পরিবাহীর ভেতর দিয়ে প্রবাহিত তড়িৎ প্রবাহ (
        <span className="font-mono text-[0.92em]">I</span>) ওই পরিবাহীর দুই
        প্রান্তের বিভব পার্থক্যের (
        <span className="font-mono text-[0.92em]">V</span>) সমানুপাতিক (
        <span className="font-mono text-[0.92em]">I ∝ V</span>)। সহজ কথায় —
        ব্যাটারির &ldquo;ধাক্কা&rdquo; (ভোল্টেজ) যত গুণ বাড়াবে, তারের ভেতর
        দিয়ে বিদ্যুৎ প্রবাহও ঠিক তত গুণই বেড়ে যাবে!
      </>
    ),
    caption: "তাপমাত্রা স্থির থাকলে I ∝ V — ভোল্টেজ দ্বিগুণ করলে প্রবাহও দ্বিগুণ হয় ✓",
    presetV: 12,
    presetR: 4,
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "V = I · R",
    title: "সূত্রের তিনটি রূপ ও মনে রাখার সহজ ত্রিভুজ কৌশল!",
    body: (
      <>
        সমানুপাতিক চিহ্ন তুলে ধ্রুবক হিসেবে পরিবাহীর <strong>রোধ (R)</strong>{" "}
        বসালে ওহমের সূত্রের বিখ্যাত রূপটি পাওয়া যায়:{" "}
        <strong>
          <span className="font-mono text-[0.92em]">V = I × R</span>
        </strong>
        । এখান থেকেই আরও দুটি রূপ আসে:{" "}
        <span className="font-mono text-[0.92em]">I = V / R</span> (প্রবাহ বের
        করতে) এবং <span className="font-mono text-[0.92em]">R = V / I</span>{" "}
        (রোধ বের করতে)। ডানের <strong>V–I–R ত্রিভুজটি</strong> মনে রাখো — যে
        রাশিটি বের করতে চাও, আঙুল দিয়ে সেটি ঢেকে দিলেই বাকি দুটির সম্পর্ক পেয়ে
        যাবে!
      </>
    ),
    caption: "V = I × R · I = V / R · R = V / I (একই সূত্রের তিনটি সহজ রূপ!)",
    presetV: 12,
    presetR: 4,
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "I–V লেখচিত্র",
    title: "ওহমীয় পরিবাহীর I–V লেখচিত্র সবসময় মূলবিন্দুগামী সরলরেখা!",
    body: (
      <>
        যেহেতু <span className="font-mono text-[0.92em]">I = (1/R) · V</span>{" "}
        (অর্থাৎ <span className="font-mono text-[0.92em]">I = G · V</span>), তাই
        ভোল্টেজ (<strong>V</strong>)-এর বিপরীতে প্রবাহ (<strong>I</strong>)
        বসিয়ে গ্রাফ আঁকলে তা মূলবিন্দু <span className="font-mono text-[0.92em]">(0, 0)</span>{" "}
        দিয়ে যাওয়া একটি সোজা <strong>সরলরেখা</strong> হয়! এই সরলরেখার ঢাল (
        <span className="font-mono text-[0.92em]">I / V = 1 / R = G</span>)
        যত <strong>খাড়া</strong> হবে, তারটির রোধ তত <strong>কম</strong> ও
        পরিবাহিতা তত <strong>বেশি</strong>।
      </>
    ),
    caption: "সরলরেখার ঢাল = I/V = 1/R = পরিবাহিতা (G) — ঢাল খাড়া মানে রোধ কম ✓",
    presetV: 16,
    presetR: 4,
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "সীমাবদ্ধতা",
    title: "সব যন্ত্রেই কি ওহমের সূত্র হুবহু খাটে?",
    body: (
      <>
        না! ওহমের সূত্রের সবচেয়ে বড় শর্ত হলো —{" "}
        <strong>তাপমাত্রা স্থির থাকতে হবে</strong>। কিন্তু একটি পুরোনো বাল্বের
        ফিলামেন্টে প্রবাহ বাড়ালে তা প্রচণ্ড গরম হয়ে ওঠে; তখন তাপমাত্রা বাড়ায়
        তার রোধও বেড়ে যায় এবং{" "}
        <span className="font-mono text-[0.92em]">I–V</span> লেখচিত্র আর সোজা
        না থেকে <strong>বেঁকে যায়</strong>! এ ধরনের উপাদানকে{" "}
        <strong>অ-ওহমীয় (Non-ohmic)</strong> বলে — যেমন টাংস্টেন ফিলামেন্ট,
        ডায়োড ও ট্রানজিস্টর।
      </>
    ),
    caption: "তাপমাত্রা বদলালে বা ডায়োডের মতো যন্ত্রে I–V লেখচিত্র সরলরেখা থাকে না!",
    presetV: 18,
    presetR: 6,
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "লাইভ ল্যাব",
    title: "নিজেই ভোল্টেজ (V) ও রোধ (R) বদলে গ্রাফ ও প্রবাহ দেখো!",
    body: (
      <>
        ওপরের দুটি স্লাইডার ব্যবহার করে ব্যাটারির ভোল্টেজ (<strong>V</strong>)
        এবং তারের রোধ (<strong>R</strong>) পরিবর্তন করে দেখো!{" "}
        <strong>V</strong> বাড়ালে বিন্দুটি ঠিক একই সরলরেখা বেয়ে ওপরে উঠে যায়
        এবং প্রবাহমাত্রা (<strong>I</strong>) বাড়ে। আর <strong>R</strong>{" "}
        বাড়ালে পুরো সরলরেখাটিই নিচে হেলে পড়ে (ঢাল কমে যায়) এবং প্রবাহমাত্রা কমে
        যায়!
      </>
    ),
    caption: "V বাড়ালে বিন্দু সরলরেখায় ওপরে ওঠে · R বাড়ালে রেখার ঢাল নিচে হেলে পড়ে ✓",
    presetV: 12,
    presetR: 4,
  },
];

// Graph coordinate helpers
const GX0 = 266;
const GY0 = 176;
const GW = 170;
const GH = 114;
const V_MAX = 24;
const I_MAX = 12;

export function OhmsLawScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [voltV, setVoltV] = useState<number>(12);
  const [resR, setResR] = useState<number>(4);

  const currI = voltV / resR;

  useEffect(() => {
    let rafId = 0;

    function updateStepFromScroll() {
      const vh = window.innerHeight;
      const isDesktop = window.innerWidth >= 768;
      const focalY = vh * (isDesktop ? 0.46 : 0.68);

      let closestIdx = 0;
      let minDist = Infinity;

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - focalY);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveStep((prev) => {
        if (prev !== closestIdx) {
          const step = STEPS[closestIdx];
          if (step && closestIdx !== 4) {
            if (typeof step.presetV === "number") setVoltV(step.presetV);
            if (typeof step.presetR === "number") setResR(step.presetR);
          }
          return closestIdx;
        }
        return prev;
      });
    }

    function onScroll() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateStepFromScroll();
      });
    }

    updateStepFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
      const root = stageRef.current;
      if (!root) return;

      const dots = root.querySelectorAll<SVGGElement>(".ohm-dot");
      if (dots.length === 0) return;

      // Speed proportional to current I = V/R
      const dur = Math.max(0.75, Math.min(5.2, 6.0 / Math.max(0.4, currI)));
      const sim = { t: 0 };

      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        t: 1,
        duration: dur,
        ease: "none",
        onUpdate: () => {
          dots.forEach((g, i) => {
            const p = (sim.t + i / dots.length) % 1;
            let x = 36;
            let y = 78;
            if (p < 0.35) {
              const k = p / 0.35;
              x = 36 + k * 168;
              y = 78;
            } else if (p < 0.5) {
              const k = (p - 0.35) / 0.15;
              x = 204;
              y = 78 + k * 84;
            } else if (p < 0.85) {
              const k = (p - 0.5) / 0.35;
              x = 204 - k * 168;
              y = 162;
            } else {
              const k = (p - 0.85) / 0.15;
              x = 36;
              y = 162 - k * 84;
            }
            g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
          });
        },
      });
    },
    { scope: stageRef, dependencies: [currI, activeStep], revertOnUpdate: true }
  );

  const current = STEPS[activeStep] ?? STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    const step = STEPS[idx];
    if (step && idx !== 4) {
      if (typeof step.presetV === "number") setVoltV(step.presetV);
      if (typeof step.presetR === "number") setResR(step.presetR);
    }
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  // Linear I-V line endpoint clipped to graph box
  const maxLineV = Math.min(V_MAX, I_MAX * resR);
  const maxLineI = maxLineV / resR;
  const lx = GX0 + (maxLineV / V_MAX) * GW;
  const ly = GY0 - (maxLineI / I_MAX) * GH;

  // Current live operating point
  const px = GX0 + Math.min(1, voltV / V_MAX) * GW;
  const py = GY0 - Math.min(1, currI / I_MAX) * GH;

  // Non-ohmic curve (filament slows current rise as V increases)
  const nonOhmicPath = (() => {
    const pts: string[] = [];
    for (let v = 0; v <= 24; v += 2) {
      const iVal = Math.pow(v, 0.62) * 1.45;
      const cx = GX0 + (v / V_MAX) * GW;
      const cy = GY0 - Math.min(1, iVal / I_MAX) * GH;
      pts.push(`${v === 0 ? "M" : "L"} ${cx.toFixed(1)} ${cy.toFixed(1)}`);
    }
    return pts.join(" ");
  })();

  return (
    <div
      data-ohms-law-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {STEPS.map((step, idx) => {
          const isActive = idx === activeStep;
          const isPassed = idx < activeStep;
          return (
            <button
              key={step.id}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => scrollToStep(idx)}
              className={cn(
                "block w-full cursor-pointer rounded-2xl border border-l-4 px-4 py-3.5 text-left transition-all duration-300 sm:px-5 sm:py-4",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-border-strong"
              )}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2 sm:mb-2">
                <span
                  className={cn(
                    "inline-flex items-center rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors duration-300",
                    isActive
                      ? "bg-accent text-white"
                      : isPassed
                        ? "bg-accent/15 text-accent"
                        : "bg-surface-muted text-muted"
                  )}
                >
                  {step.badge}
                </span>
                <span
                  className={cn(
                    "text-[10px] font-medium transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.tag}
                </span>
              </div>
              <div className="text-[14.5px] font-semibold leading-snug text-foreground sm:text-[15.5px]">
                {step.title}
              </div>
              <div
                className={cn(
                  "mt-1.5 text-[13.5px] leading-relaxed sm:mt-2 sm:text-[14px]",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {step.body}
              </div>
            </button>
          );
        })}
      </div>

      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70"
        >
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-sky-500 sm:text-[11px]">
                লাইভ ল্যাব · ওহমের সূত্র (V = I · R)
              </div>
              <div className="mt-0.5 truncate text-xs font-semibold text-foreground sm:text-sm">
                {current.title}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1 pt-1">
              {STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  aria-label={s.badge}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all duration-300",
                    idx === activeStep
                      ? "w-5 bg-accent"
                      : idx < activeStep
                        ? "w-2 bg-accent/45"
                        : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Sliders */}
          <div className="mb-2.5 grid grid-cols-2 gap-2.5 rounded-xl border border-border bg-surface-muted/60 px-3 py-2 text-[11px]">
            <label className="flex flex-col gap-1">
              <span className="font-semibold text-foreground">
                ভোল্টেজ V ={" "}
                <span className="font-mono text-rose-600 dark:text-rose-400">
                  {toBanglaDigits(String(voltV))} V
                </span>
              </span>
              <input
                type="range"
                min={2}
                max={24}
                step={2}
                value={voltV}
                onChange={(e) => setVoltV(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-rose-500"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-semibold text-foreground">
                রোধ R ={" "}
                <span className="font-mono text-amber-600 dark:text-amber-400">
                  {toBanglaDigits(String(resR))} Ω
                </span>
              </span>
              <input
                type="range"
                min={2}
                max={12}
                step={1}
                value={resR}
                onChange={(e) => setResR(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-amber-500"
              />
            </label>
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 226"
              className="h-auto w-full"
              role="img"
              aria-label="ওহমের সূত্রের বর্তনী, V-I-R ত্রিভুজ এবং I বনাম V লেখচিত্র"
            >
              <text x="235" y="24" textAnchor="middle" fill="#bae6fd" fontSize="11.2" fontWeight="700">
                V = {toBanglaDigits(String(voltV))} V · R = {toBanglaDigits(String(resR))} Ω ⇒ I = V/R = {toBanglaDigits(currI.toFixed(2))} A
              </text>

              {/* Left side: Circuit loop (or V-I-R triangle on Step 1) */}
              {activeStep === 1 ? (
                <g>
                  <polygon
                    points="122,52 40,180 204,180"
                    fill="#1e293b"
                    stroke="#38bdf8"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <line x1="80" y1="118" x2="164" y2="118" stroke="#64748b" strokeWidth="2.5" />
                  <line x1="122" y1="118" x2="122" y2="180" stroke="#64748b" strokeWidth="2.5" />
                  <text x="122" y="102" textAnchor="middle" fill="#fb7185" fontSize="22" fontWeight="800">V</text>
                  <text x="92" y="158" textAnchor="middle" fill="#38bdf8" fontSize="21" fontWeight="800">I</text>
                  <text x="152" y="158" textAnchor="middle" fill="#fde047" fontSize="21" fontWeight="800">R</text>
                  <text x="122" y="202" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="700">
                    যা বের করবে, সেটি ঢেকে দাও!
                  </text>
                </g>
              ) : (
                <g>
                  <rect
                    x="36"
                    y="78"
                    width="168"
                    height="84"
                    rx="8"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="3.5"
                  />
                  {/* Resistor on top */}
                  <rect x="86" y="64" width="68" height="28" rx="6" fill="#0f172a" />
                  <path
                    d="M 86 78 L 96 68 L 106 88 L 116 68 L 126 88 L 136 68 L 146 88 L 154 78"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <text x="120" y="56" textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="700">
                    R = {toBanglaDigits(String(resR))} Ω
                  </text>
                  {/* Battery on bottom */}
                  <rect x="80" y="148" width="80" height="28" rx="6" fill="#1e293b" stroke="#fb7185" strokeWidth="2.2" />
                  <text x="120" y="166" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontWeight="800">
                    V = {toBanglaDigits(String(voltV))} V
                  </text>
                  {[0, 1, 2, 3].map((i) => (
                    <g key={i} className="ohm-dot">
                      <circle r="5.5" fill="#38bdf8" />
                      <text y="3" textAnchor="middle" fill="#082f49" fontSize="8.5" fontWeight="800">
                        +
                      </text>
                    </g>
                  ))}
                  <text x="120" y="200" textAnchor="middle" fill="#7dd3fc" fontSize="9.8" fontWeight="700">
                    প্রবাহ I = {toBanglaDigits(currI.toFixed(2))} A
                  </text>
                </g>
              )}

              {/* Right side: I vs V Graph */}
              <g>
                {/* Axes */}
                <line x1={GX0} y1={GY0} x2={GX0 + GW + 8} y2={GY0} stroke="#94a3b8" strokeWidth="2" />
                <line x1={GX0} y1={GY0} x2={GX0} y2={GY0 - GH - 10} stroke="#94a3b8" strokeWidth="2" />
                {/* Subtle grid */}
                {[0.25, 0.5, 0.75, 1].map((f) => (
                  <g key={f} stroke="#1e293b" strokeWidth="1">
                    <line x1={GX0} y1={GY0 - GH * f} x2={GX0 + GW} y2={GY0 - GH * f} />
                    <line x1={GX0 + GW * f} y1={GY0} x2={GX0 + GW * f} y2={GY0 - GH} />
                  </g>
                ))}
                <text x={GX0 + GW / 2} y={GY0 + 24} textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="700">
                  বিভব পার্থক্য, V (ভোল্ট) →
                </text>
                <text
                  x={GX0 - 16}
                  y={GY0 - GH / 2}
                  textAnchor="middle"
                  fill="#7dd3fc"
                  fontSize="9.6"
                  fontWeight="700"
                  transform={`rotate(-90 ${GX0 - 16} ${GY0 - GH / 2})`}
                >
                  প্রবাহ, I (A) →
                </text>

                {/* Linear ohmic line */}
                <line
                  x1={GX0}
                  y1={GY0}
                  x2={lx}
                  y2={ly}
                  stroke="#34d399"
                  strokeWidth="2.8"
                />

                {/* Non-ohmic curved comparison on Step 3 */}
                {activeStep === 3 && (
                  <g>
                    <path
                      d={nonOhmicPath}
                      fill="none"
                      stroke="#fb7185"
                      strokeWidth="2.6"
                      strokeDasharray="6 4"
                    />
                    <text x={GX0 + 106} y={GY0 - 88} fill="#fda4af" fontSize="8.8" fontWeight="700">
                      অ-ওহমীয় (বক্ররেখা)
                    </text>
                    <text x={GX0 + 114} y={GY0 - 26} fill="#6ee7b7" fontSize="8.8" fontWeight="700">
                      ওহমীয় (সরলরেখা)
                    </text>
                  </g>
                )}

                {/* Operating point marker */}
                {activeStep !== 3 && (
                  <g>
                    <line
                      x1={px}
                      y1={GY0}
                      x2={px}
                      y2={py}
                      stroke="#fde047"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                    <line
                      x1={GX0}
                      y1={py}
                      x2={px}
                      y2={py}
                      stroke="#fde047"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                    <circle cx={px} cy={py} r="5.5" fill="#fde047" stroke="#0f172a" strokeWidth="1.5" />
                  </g>
                )}

                <text x={GX0 + GW / 2} y={GY0 - GH - 14} textAnchor="middle" fill="#a7f3d0" fontSize="9.8" fontWeight="700">
                  I–V লেখচিত্র (ঢাল = 1/R)
                </text>
              </g>
            </svg>
          </div>

          <div className="mt-2 hidden rounded-xl bg-slate-50 px-3 py-2 text-center text-[11.5px] font-medium text-muted sm:block dark:bg-slate-800/60">
            {current.caption}
          </div>
        </div>
      </div>
    </div>
  );
}
