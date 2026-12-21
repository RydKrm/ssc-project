"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type SurfaceId = "mirror" | "wood" | "black";

interface SurfaceInfo {
  id: SurfaceId;
  label: string;
  color: string;
  border: string;
  reflectedPct: number;
  absorbedPct: number;
  summary: string;
}

const SURFACES: Record<SurfaceId, SurfaceInfo> = {
  mirror: {
    id: "mirror",
    label: "মসৃণ আয়না",
    color: "#38bdf8",
    border: "#7dd3fc",
    reflectedPct: 92,
    absorbedPct: 8,
    summary: "প্রায় ৯০%–৯৫% ফোটন ফেরত আসে; খুব সামান্যই তলে শোষিত হয়!",
  },
  wood: {
    id: "wood",
    label: "সাধারণ কাঠ",
    color: "#92400e",
    border: "#d97706",
    reflectedPct: 50,
    absorbedPct: 50,
    summary: "প্রায় অর্ধেক ফোটন ফেরত আসে, বাকিটা কাঠের তল শুষে নেয়।",
  },
  black: {
    id: "black",
    label: "কালো তল",
    color: "#0f172a",
    border: "#f97316",
    reflectedPct: 10,
    absorbedPct: 90,
    summary: "প্রায় ৮৫%–৯৫% ফোটন শোষিত হয় — তাই কালো তল দ্রুত গরম হয়!",
  },
};

interface RefStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
  presetSurface?: SurfaceId;
}

const REF_STEPS: RefStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "টর্চ → তল",
    title: "ফোটন কণা তলের দিকে ছুটে যায়",
    body: (
      <>
        মসৃণ তলের (যেমন আয়না) দিকে <strong>টর্চ জ্বালানোর</strong> সাথে সাথেই
        তার ভেতর থেকে অসংখ্য <strong>ফোটন কণা</strong> (শক্তির প্যাকেট) বের হয়ে
        একসাথে ওই তলটির দিকে ছুটে গিয়ে আঘাত করে!
      </>
    ),
    caption: "হলুদ ফোটন কণাগুলো উৎস থেকে বের হয়ে মসৃণ তলের দিকে ছুটে যাচ্ছে →",
    presetSurface: "mirror",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "আলোর প্রতিফলন",
    title: "কিছু ফোটন বিপরীত দিকে ফেরত আসে",
    body: (
      <>
        তলের ওপর ধাক্কা খাওয়ার পর অনেক ফোটন কণা তলের ভেতরে না ঢুকে দিক বদলে{" "}
        <strong>বিপরীত দিকে (আগের মাধ্যমে)</strong> ফেরত চলে আসে! ফোটনগুলোর এই
        ধাক্কা খেয়ে ফেরত আসাকেই বলে <strong>আলোর প্রতিফলন</strong>।
      </>
    ),
    caption: "ফেরত আসা নীল ফোটনগুলো চোখে পৌঁছালেই আমরা তলটি চকচকে বা আয়নায় ছবি দেখি ✓",
    presetSurface: "mirror",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "শোষণ (Absorption)",
    title: "তবে সব ফোটন ফেরে না — কিছু শোষিত হয়!",
    body: (
      <>
        লাইট থেকে আসা ১০০টি ফোটনের ১০০টিই কিন্তু ফেরত আসে না! এমনকি সবচেয়ে
        ঝকঝকে মসৃণ আয়নাতেও আঘাত পাওয়া ফোটনগুলোর <strong>কিছু অংশ</strong> সেই
        তলটি নিজেই <strong>শুষে (Absorb)</strong> নেয়!
      </>
    ),
    caption: "লালচে হয়ে মিলিয়ে যাওয়া ফোটনগুলো তলের ভেতরে শোষিত হয়ে গেছে।",
    presetSurface: "wood",
  },
  {
    id: 3,
    badge: "তুলনা",
    tag: "আয়না · কাঠ · কালো",
    title: "আয়না, কাঠ ও কালো তলের পার্থক্য পরীক্ষা করো!",
    body: (
      <>
        ডান পাশের বাটনগুলোতে ক্লিক করে <strong>মসৃণ আয়না</strong>,{" "}
        <strong>সাধারণ কাঠ</strong> ও <strong>কালো তলের</strong> ওপর লাইট
        মেরে দেখো — কোথায় কত শতাংশ ফোটন ফেরত আসে আর কতটা শোষিত হয়!
      </>
    ),
    caption: "ওপরের ৩টি তল বদলে প্রতিফলন ও শোষণের পার্থক্য সরাসরি দেখে নাও ✓",
  },
];

export function PhotonReflectionScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [surface, setSurface] = useState<SurfaceId>("mirror");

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
          const next = REF_STEPS[closestIdx];
          if (next?.presetSurface) setSurface(next.presetSurface);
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

  const info = SURFACES[surface];
  const totalPhotons = 10;
  const reflectedCount =
    activeStep === 0
      ? 0
      : activeStep === 1
        ? 10
        : Math.round((info.reflectedPct / 100) * totalPhotons);

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };
      const dots =
        stageRef.current?.querySelectorAll<SVGCircleElement>(
          ".pr-story-photon"
        ) ?? [];

      const render = () => {
        dots.forEach((el, idx) => {
          const p = (sim.t * 0.45 + idx * 0.1) % 1;
          const sx = 64;
          const sy = 44 + (idx % 5) * 8;
          const mx = 235 + ((idx % 5) - 2) * 24;
          const my = 152;
          const isReflected = idx < reflectedCount;

          if (activeStep === 0) {
            el.setAttribute("cx", (sx + (mx - sx) * p).toFixed(1));
            el.setAttribute("cy", (sy + (my - sy) * p).toFixed(1));
            el.setAttribute("fill", "#facc15");
            el.setAttribute("opacity", p > 0.9 ? ((1 - p) / 0.1).toFixed(2) : "1");
            return;
          }

          if (p < 0.5) {
            const q = p / 0.5;
            el.setAttribute("cx", (sx + (mx - sx) * q).toFixed(1));
            el.setAttribute("cy", (sy + (my - sy) * q).toFixed(1));
            el.setAttribute("fill", "#facc15");
            el.setAttribute("opacity", "1");
          } else if (isReflected) {
            const q = (p - 0.5) / 0.5;
            const ex = 406;
            const ey = 44 + (idx % 5) * 8;
            el.setAttribute("cx", (mx + (ex - mx) * q).toFixed(1));
            el.setAttribute("cy", (my + (ey - my) * q).toFixed(1));
            el.setAttribute("fill", "#38bdf8");
            el.setAttribute("opacity", (q > 0.88 ? (1 - q) / 0.12 : 1).toFixed(2));
          } else {
            const q = (p - 0.5) / 0.5;
            el.setAttribute("cx", mx.toFixed(1));
            el.setAttribute("cy", (my + q * 18).toFixed(1));
            el.setAttribute("fill", "#f97316");
            el.setAttribute("opacity", Math.max(0, 1 - q * 1.4).toFixed(2));
          }
        });
      };

      render();
      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        t: 5,
        duration: 5,
        ease: "none",
        onUpdate: render,
      });
    },
    { scope: stageRef, dependencies: [activeStep, surface, reflectedCount], revertOnUpdate: true }
  );

  const current = REF_STEPS[activeStep] ?? REF_STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    const next = REF_STEPS[idx];
    if (next?.presetSurface) setSurface(next.presetSurface);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-photon-reflection-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: 4 scrolling cards */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {REF_STEPS.map((step, idx) => {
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
                "block w-full cursor-pointer rounded-2xl border border-l-4 px-4 py-3.5 text-left sm:px-5 sm:py-4 transition-all duration-300",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-border-strong"
              )}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors duration-300",
                    isActive
                      ? "bg-accent text-white"
                      : isPassed
                        ? "bg-accent/15 text-accent"
                        : "bg-surface-muted text-muted"
                  )}
                >
                  {step.badge} / {toBanglaDigits(REF_STEPS.length)}
                </span>
                <span
                  className={cn(
                    "rounded bg-surface-muted px-1.5 py-0.5 text-[11px] font-semibold transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.tag}
                </span>
              </div>

              <div className="text-base font-bold leading-snug text-foreground">
                {step.title}
              </div>

              <div
                className={cn(
                  "mt-1.5 text-sm leading-relaxed transition-colors duration-300",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {step.body}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right column: sticky GSAP photon reflection + absorption stage */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-200 pb-2 sm:mb-3 sm:gap-2 sm:pb-3 dark:border-slate-800">
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                GSAP অ্যানিমেশন · ফোটন প্রতিফলন ও শোষণ
              </span>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {current.badge}: {current.title}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(SURFACES) as SurfaceId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSurface(id)}
                  className={cn(
                    "rounded-lg px-2 py-1 text-xs font-semibold transition",
                    surface === id
                      ? "bg-sky-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  )}
                >
                  {SURFACES[id].label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg viewBox="0 0 470 210" className="w-full" role="img" aria-label={current.title}>
              {/* Torch source */}
              <rect x="26" y="34" width="38" height="24" rx="5" fill="#475569" stroke="#94a3b8" strokeWidth="1.4" />
              <circle cx="64" cy="46" r="7" fill="#fde047" />
              <text x="45" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fde047">
                টর্চলাইট
              </text>

              {/* Dashed beam guides */}
              <line x1="64" y1="52" x2="235" y2="152" stroke="#facc15" strokeOpacity="0.3" strokeDasharray="4 4" strokeWidth="1.8" />
              {activeStep >= 1 && (
                <line x1="235" y1="152" x2="406" y2="52" stroke="#38bdf8" strokeOpacity="0.32" strokeDasharray="4 4" strokeWidth="1.8" />
              )}

              {/* Target Surface */}
              <rect x="115" y="152" width="240" height="26" rx="5" fill={info.color} stroke={info.border} strokeWidth="2.2" />
              <text x="235" y="169" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#f8fafc">
                {info.label}
              </text>

              {/* Animated photons */}
              {Array.from({ length: totalPhotons }).map((_, i) => (
                <circle
                  key={i}
                  className="pr-story-photon"
                  cx="64"
                  cy="46"
                  r="4.8"
                  fill="#facc15"
                  stroke="#ffffff"
                  strokeWidth="1"
                />
              ))}

              {/* Stats bar */}
              {activeStep >= 2 && (
                <g>
                  <rect x="316" y="24" width="136" height="44" rx="8" fill="#0f172a" stroke="#334155" />
                  <text x="384" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7dd3fc">
                    প্রতিফলিত: ~{toBanglaDigits(info.reflectedPct)}%
                  </text>
                  <text x="384" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fb923c">
                    শোষিত: ~{toBanglaDigits(info.absorbedPct)}%
                  </text>
                </g>
              )}

              <text x="235" y="198" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#cbd5e1">
                {activeStep === 0
                  ? "ফোটন কণাগুলো উৎস থেকে তলের দিকে ছুটে যাচ্ছে →"
                  : activeStep === 1
                    ? "তলে ধাক্কা খেয়ে ফোটনগুলো বিপরীত দিকে প্রতিফলিত হচ্ছে ✓"
                    : info.summary}
              </text>
            </svg>
          </div>

          <div className="mt-3 hidden rounded-lg bg-slate-50 px-3 py-2 text-xs sm:block font-medium text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
            {current.caption}
          </div>
        </div>
      </div>
    </div>
  );
}
