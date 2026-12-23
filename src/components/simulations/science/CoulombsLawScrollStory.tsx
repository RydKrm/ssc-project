"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface CoulombStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
  presetQ1?: number;
  presetQ2?: number;
  presetR?: number;
}

const STEPS: CoulombStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "আকর্ষণ ও বিকর্ষণ",
    title: "দুটি চার্জের মাঝে ক্রিয়াশীল বৈদ্যুতিক বল",
    body: (
      <>
        দুটি আহিত (চার্জযুক্ত) বস্তু পরস্পরকে স্পর্শ না করেও যে অদৃশ্য{" "}
        <strong>আকর্ষণ বা বিকর্ষণ বল</strong> দিয়ে কাছে টানে বা দূরে ঠেলে দেয়,
        তাকেই <strong>বৈদ্যুতিক বল (Electric Force)</strong> বলে। সমধর্মী চার্জ
        (<strong>+ +</strong> বা <strong>− −</strong>) একে অপরকে{" "}
        <strong>বিকর্ষণ</strong> করে, আর বিপরীতধর্মী চার্জ (
        <strong>+ −</strong>) একে অপরকে <strong>আকর্ষণ</strong> করে। মজার
        ব্যাপার হলো — একটি চার্জ খুব বড় আর অন্যটি খুব ছোট হলেও নিউটনের তৃতীয়
        সূত্র অনুযায়ী তারা পরস্পরের ওপর <strong>ঠিক সমান মানের</strong> ও{" "}
        <strong>বিপরীতমুখী</strong> বল প্রয়োগ করে, আর সেই বল সবসময় কাজ করে
        চার্জ দুটির কেন্দ্র সংযোগকারী সরলরেখা বরাবর!
      </>
    ),
    caption:
      "বিপরীত চার্জ (+ −) পরস্পরকে আকর্ষণ করে; সমধর্মী চার্জ (+ + বা − −) বিকর্ষণ করে।",
    presetQ1: 4,
    presetQ2: -4,
    presetR: 1.5,
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "F ∝ q₁q₂",
    title: "চার্জের মান বাড়ালে বল সমানুপাতিকভাবে বাড়ে!",
    body: (
      <>
        ধরো দুটি চার্জের মাঝের দূরত্ব (<span className="font-mono text-[0.92em]">r</span>)
        একই রাখলে, আর শুধু একটি চার্জের মান বাড়িয়ে <strong>২ গুণ</strong> করে
        দিলে — তখন তাদের মধ্যবর্তী বৈদ্যুতিক বলও ঠিক <strong>২ গুণ</strong> হয়ে
        যাবে। আবার যদি একটি চার্জ <strong>২ গুণ</strong> এবং অন্য চার্জ{" "}
        <strong>৩ গুণ</strong> করো, তবে বল বেড়ে হবে{" "}
        <strong>২ × ৩ = ৬ গুণ</strong>! ঠিক একইভাবে দুটি চার্জই ২ গুণ করলে বল
        হবে <strong>৪ গুণ</strong>। অর্থাৎ বৈদ্যুতিক বল চার্জ দুটির আলাদা মানের
        নয়, বরং তাদের <strong>গুণফলের সমানুপাতিক</strong> (
        <span className="font-mono text-[0.92em]">F ∝ q₁q₂</span>)।
      </>
    ),
    caption: "দূরত্ব স্থির থাকলে F ∝ q₁q₂ — চার্জ যত বড়, বলও তত বেশি ✓",
    presetQ1: 6,
    presetQ2: 4,
    presetR: 1.5,
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "F ∝ 1/r²",
    title: "দূরত্ব দ্বিগুণ করলে বল কমে এক-চতুর্থাংশ (১/৪) হয়!",
    body: (
      <>
        একটি চার্জের প্রভাব তার চারপাশে ত্রিমাত্রিক গোলকের মতো ছড়িয়ে পড়ে — আর
        গোলকের পৃষ্ঠতলের ক্ষেত্রফল দূরত্বের বর্গ (
        <span className="font-mono text-[0.92em]">r²</span>) অনুযায়ী বাড়ে। ঠিক
        এজন্যই চার্জের মান স্থির রেখে তাদের মধ্যবর্তী দূরত্ব{" "}
        <strong>২ গুণ</strong> করলে বল কিন্তু অর্ধেক হয় না — বরং কমে{" "}
        <strong>
          <span className="font-mono text-[0.92em]">1/2² = 1/4</span> ভাগ
        </strong>{" "}
        হয়ে যায়! দূরত্ব <strong>৩ গুণ</strong> করলে বল কমে দাঁড়ায়{" "}
        <strong>
          <span className="font-mono text-[0.92em]">1/3² = 1/9</span> ভাগ
        </strong>
        । উল্টোভাবে চার্জ দুটিকে অর্ধেক দূরত্বে কাছে আনলে বল হঠাৎ{" "}
        <strong>৪ গুণ</strong> বেড়ে যায়! একেই বলে{" "}
        <strong>বিপরীত বর্গীয় সূত্র (Inverse-Square Law)</strong>:{" "}
        <span className="font-mono text-[0.92em]">F ∝ 1/r²</span>।
      </>
    ),
    caption: "দূরত্ব r → 2r হলে বল F → F/4; দূরত্ব r → 3r হলে বল F → F/9 ✓",
    presetQ1: 4,
    presetQ2: -4,
    presetR: 3.0,
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "মাধ্যমের প্রভাব",
    title: "চার্জ দুটির মাঝখানে পানি বা কাচ রাখলে বল কমে যায়!",
    body: (
      <>
        কুলম্বের সূত্রের ধ্রুবক{" "}
        <span className="font-mono text-[0.92em]">k = 1 / (4πε₀)</span>{" "}
        শূন্যস্থান বা বায়ুর জন্য (
        <span className="font-mono text-[0.92em]">k ≈ 9 × 10⁹ N·m²/C²</span>)।
        কিন্তু চার্জ দুটিকে বায়ুতে না রেখে <strong>পানি</strong> (পরাবৈদ্যুতিক
        ধ্রুবক <span className="font-mono text-[0.92em]">εᵣ ≈ 80</span>) বা{" "}
        <strong>কাচের</strong> মতো মাধ্যমে রাখলে মাধ্যমের অণুগুলো চার্জের
        প্রভাবে এমনভাবে ঘুরে সজ্জিত হয়ে পড়ে যে তারা মাঝখানের তড়িৎ ক্ষেত্রকে
        আংশিকভাবে আড়াল ও দুর্বল করে দেয়! ফলে একই দূরত্বে পানির ভেতর দুটি চার্জের
        মধ্যবর্তী আকর্ষণ বা বিকর্ষণ বল বায়ুর তুলনায় প্রায়{" "}
        <strong>৮০ গুণ কমে যায়</strong> — ঠিক এই কারণেই খাবার লবণের (Na⁺ ও Cl⁻)
        আয়নগুলো পানিতে সহজেই আলাদা হয়ে গুলে যায়!
      </>
    ),
    caption: "F_মাধ্যম = F_শূন্যস্থান / εᵣ — পানিতে বল প্রায় ৮০ গুণ কমে যায় ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "লাইভ ল্যাব",
    title: "নিজেই q₁, q₂ ও দূরত্ব (r) বদলে বলের মান হিসাব করো!",
    body: (
      <>
        এবার নিজেই হাতেকলমে পরীক্ষা করে দেখো! ওপরের স্লাইডার তিনটি টেনে প্রথমে
        একটি চার্জকে ধনাত্মক ও অন্যটিকে ঋণাত্মক করে দেখো (তীর চিহ্ন দুটি পরস্পরের
        দিকে মুখ করে <strong>আকর্ষণ</strong> দেখাবে), তারপর দুটিকেই এক চিহ্নের
        করে দেখো (তীর দুটি বাইরের দিকে ঘুরে <strong>বিকর্ষণ</strong> দেখাবে)।
        এরপর চার্জের মান স্থির রেখে দূরত্ব (
        <span className="font-mono text-[0.92em]">r</span>) ধীরে ধীরে কমাতে
        থাকো — দেখো দূরত্ব সামান্য কমতেই বলের মান কীভাবে লাফ দিয়ে অনেক বেড়ে যায়!
      </>
    ),
    caption: "F = k · |q₁q₂| / r², যেখানে k ≈ 9 × 10⁹ N·m²/C² (বায়ু/শূন্যস্থান) ✓",
    presetQ1: 4,
    presetQ2: -6,
    presetR: 1.0,
  },
];

export function CoulombsLawScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [q1, setQ1] = useState<number>(4); // µC
  const [q2, setQ2] = useState<number>(-4); // µC
  const [distR, setDistR] = useState<number>(1.5); // m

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
          const next = STEPS[closestIdx];
          if (typeof next?.presetQ1 === "number") setQ1(next.presetQ1);
          if (typeof next?.presetQ2 === "number") setQ2(next.presetQ2);
          if (typeof next?.presetR === "number") setDistR(next.presetR);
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

  // Exact Coulomb's law math: k * |q1*q2| * 1e-12 / r^2 = 0.009 * |q1*q2| / r^2 (Newtons)
  const forceN = (0.009 * Math.abs(q1 * q2)) / (distR * distR);
  const isZero = q1 === 0 || q2 === 0;
  const isAttract = !isZero && q1 * q2 < 0;
  const isRepel = !isZero && q1 * q2 > 0;

  // Map distR [0.5..3.0] to visual gap between charge centers inside viewBox
  const halfGap = 48 + ((distR - 0.5) / 2.5) * 116;
  const x1 = 235 - halfGap;
  const x2 = 235 + halfGap;
  const cy = 114;

  // Scale force arrow length smoothly with log/sqrt of force so tiny & huge forces remain visible
  const arrowLen = isZero ? 0 : Math.min(62, Math.max(18, 22 + Math.sqrt(forceN) * 42));

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
      const root = stageRef.current;
      if (!root) return;
      const pulses = root.querySelectorAll<SVGCircleElement>(".cl-force-pulse");
      if (!pulses.length || activeStep === 3 || isZero) return;

      tlRef.current = gsap.timeline({ repeat: -1, yoyo: true }).fromTo(
        pulses,
        { opacity: 0.25 },
        { opacity: 0.85, duration: 0.9, ease: "sine.inOut" }
      );
    },
    { scope: stageRef, dependencies: [activeStep, q1, q2, distR, isZero], revertOnUpdate: true }
  );

  const current = STEPS[activeStep] ?? STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    const next = STEPS[idx];
    if (typeof next?.presetQ1 === "number") setQ1(next.presetQ1);
    if (typeof next?.presetQ2 === "number") setQ2(next.presetQ2);
    if (typeof next?.presetR === "number") setDistR(next.presetR);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-coulombs-law-story="true"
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
                    "font-mono text-[10px] font-semibold transition-colors duration-300",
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
                লাইভ ল্যাব · কুলম্বের সূত্র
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

          {/* Interactive sliders (visible on Step 4, or anytime user interacts) */}
          {activeStep === 4 && (
            <div className="mb-2 grid gap-1.5 rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2 text-[10.5px] sm:mb-3 sm:grid-cols-3 sm:gap-3 sm:px-3">
              <label className="flex flex-col gap-0.5">
                <span className="font-semibold text-foreground">
                  q₁ ={" "}
                  <span className="font-mono text-accent">
                    {q1 > 0 ? `+${toBanglaDigits(q1)}` : toBanglaDigits(q1)} µC
                  </span>
                </span>
                <input
                  type="range"
                  min={-6}
                  max={6}
                  step={1}
                  value={q1}
                  onChange={(e) => setQ1(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer accent-accent"
                />
              </label>
              <label className="flex flex-col gap-0.5">
                <span className="font-semibold text-foreground">
                  q₂ ={" "}
                  <span className="font-mono text-accent">
                    {q2 > 0 ? `+${toBanglaDigits(q2)}` : toBanglaDigits(q2)} µC
                  </span>
                </span>
                <input
                  type="range"
                  min={-6}
                  max={6}
                  step={1}
                  value={q2}
                  onChange={(e) => setQ2(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer accent-accent"
                />
              </label>
              <label className="flex flex-col gap-0.5">
                <span className="font-semibold text-foreground">
                  দূরত্ব r ={" "}
                  <span className="font-mono text-accent">
                    {toBanglaDigits(distR.toFixed(1))} m
                  </span>
                </span>
                <input
                  type="range"
                  min={0.5}
                  max={3.0}
                  step={0.1}
                  value={distR}
                  onChange={(e) => setDistR(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer accent-accent"
                />
              </label>
            </div>
          )}

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 226"
              className="h-auto w-full"
              role="img"
              aria-label="বৈদ্যুতিক বল এবং কুলম্বের সূত্রের আকর্ষণ ও বিকর্ষণ ল্যাব"
            >
              {activeStep === 3 ? (
                /* Step 3: Medium effect (Air vs Water) */
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">
                    মাধ্যমের প্রভাব: শূন্যস্থান/বায়ু বনাম পানি
                  </text>

                  {/* Left: Vacuum / Air */}
                  <rect x="20" y="44" width="206" height="162" rx="12" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
                  <text x="123" y="66" textAnchor="middle" fill="#fef08a" fontSize="10.8" fontWeight="700">
                    শূন্যস্থান / বায়ু (εᵣ ≈ 1)
                  </text>
                  <circle cx="72" cy="116" r="18" fill="#f43f5e" />
                  <text x="72" y="121" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">+</text>
                  <circle cx="174" cy="116" r="18" fill="#a855f7" />
                  <text x="174" y="121" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">−</text>
                  <line x1="94" y1="116" x2="118" y2="116" stroke="#4ade80" strokeWidth="3.5" />
                  <polygon points="122,116 114,111 114,121" fill="#4ade80" />
                  <line x1="152" y1="116" x2="128" y2="116" stroke="#4ade80" strokeWidth="3.5" />
                  <polygon points="124,116 132,111 132,121" fill="#4ade80" />
                  <text x="123" y="164" textAnchor="middle" fill="#86efac" fontSize="10.2" fontWeight="700">
                    সর্বোচ্চ বল (F = F₀)
                  </text>
                  <text x="123" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">
                    কোনো বাধা নেই
                  </text>

                  {/* Right: Water */}
                  <rect x="244" y="44" width="206" height="162" rx="12" fill="#042f2e" stroke="#2dd4bf" strokeWidth="1.5" />
                  <text x="347" y="66" textAnchor="middle" fill="#5eead4" fontSize="10.8" fontWeight="700">
                    পানি মাধ্যম (εᵣ ≈ 80)
                  </text>
                  <circle cx="296" cy="116" r="18" fill="#f43f5e" />
                  <text x="296" y="121" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">+</text>
                  <circle cx="398" cy="116" r="18" fill="#a855f7" />
                  <text x="398" y="121" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">−</text>
                  <line x1="318" y1="116" x2="328" y2="116" stroke="#fb923c" strokeWidth="2.2" />
                  <line x1="376" y1="116" x2="366" y2="116" stroke="#fb923c" strokeWidth="2.2" />
                  <text x="347" y="164" textAnchor="middle" fill="#fed7aa" fontSize="10.2" fontWeight="700">
                    খুব কম বল (F ≈ F₀ / 80)
                  </text>
                  <text x="347" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">
                    অণুগুলো তড়িৎক্ষেত্র দুর্বল করে
                  </text>
                </g>
              ) : (
                /* Steps 0, 1, 2, 4: Interactive two-charge Coulomb diagram */
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                    {isZero
                      ? "একটি চার্জ শূন্য → কোনো বৈদ্যুতিক বল নেই"
                      : isAttract
                        ? "বিপরীত চার্জ → আকর্ষণ বল (কাছে টানছে)"
                        : "সমধর্মী চার্জ → বিকর্ষণ বল (দূরে ঠেলছে)"}
                  </text>

                  {/* Center connecting line & distance marker */}
                  <line x1={x1} y1={cy} x2={x2} y2={cy} stroke="#475569" strokeDasharray="4 4" strokeWidth="1.2" />
                  <line x1={x1} y1="158" x2={x2} y2="158" stroke="#94a3b8" strokeWidth="1.4" />
                  <line x1={x1} y1="153" x2={x1} y2="163" stroke="#94a3b8" strokeWidth="1.4" />
                  <line x1={x2} y1="153" x2={x2} y2="163" stroke="#94a3b8" strokeWidth="1.4" />
                  <text x="235" y="172" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="700">
                    r = {toBanglaDigits(distR.toFixed(1))} m
                  </text>

                  {/* Pulse rings */}
                  <circle className="cl-force-pulse" cx={x1} cy={cy} r="28" fill="none" stroke={q1 > 0 ? "#fb7185" : q1 < 0 ? "#c084fc" : "#64748b"} strokeWidth="1.5" opacity="0.4" />
                  <circle className="cl-force-pulse" cx={x2} cy={cy} r="28" fill="none" stroke={q2 > 0 ? "#fb7185" : q2 < 0 ? "#c084fc" : "#64748b"} strokeWidth="1.5" opacity="0.4" />

                  {/* Force vectors */}
                  {!isZero && (
                    <g>
                      {isAttract ? (
                        <>
                          <line x1={x1 + 23} y1={cy} x2={x1 + 23 + Math.min(arrowLen, halfGap - 28)} y2={cy} stroke="#4ade80" strokeWidth="3.2" strokeLinecap="round" />
                          <polygon points={`${x1 + 23 + Math.min(arrowLen, halfGap - 28) + 4},${cy} ${x1 + 23 + Math.min(arrowLen, halfGap - 28) - 4},${cy - 5} ${x1 + 23 + Math.min(arrowLen, halfGap - 28) - 4},${cy + 5}`} fill="#4ade80" />
                          <line x1={x2 - 23} y1={cy} x2={x2 - 23 - Math.min(arrowLen, halfGap - 28)} y2={cy} stroke="#4ade80" strokeWidth="3.2" strokeLinecap="round" />
                          <polygon points={`${x2 - 23 - Math.min(arrowLen, halfGap - 28) - 4},${cy} ${x2 - 23 - Math.min(arrowLen, halfGap - 28) + 4},${cy - 5} ${x2 - 23 - Math.min(arrowLen, halfGap - 28) + 4},${cy + 5}`} fill="#4ade80" />
                        </>
                      ) : (
                        <>
                          <line x1={x1 - 23} y1={cy} x2={Math.max(14, x1 - 23 - arrowLen)} y2={cy} stroke="#fb923c" strokeWidth="3.2" strokeLinecap="round" />
                          <polygon points={`${Math.max(10, x1 - 23 - arrowLen - 4)},${cy} ${Math.max(18, x1 - 23 - arrowLen + 4)},${cy - 5} ${Math.max(18, x1 - 23 - arrowLen + 4)},${cy + 5}`} fill="#fb923c" />
                          <line x1={x2 + 23} y1={cy} x2={Math.min(456, x2 + 23 + arrowLen)} y2={cy} stroke="#fb923c" strokeWidth="3.2" strokeLinecap="round" />
                          <polygon points={`${Math.min(460, x2 + 23 + arrowLen + 4)},${cy} ${Math.min(452, x2 + 23 + arrowLen - 4)},${cy - 5} ${Math.min(452, x2 + 23 + arrowLen - 4)},${cy + 5}`} fill="#fb923c" />
                        </>
                      )}
                    </g>
                  )}

                  {/* Charge 1 */}
                  <circle cx={x1} cy={cy} r="22" fill={q1 > 0 ? "#e11d48" : q1 < 0 ? "#7e22ce" : "#475569"} stroke="#f8fafc" strokeWidth="1.8" />
                  <text x={x1} y={cy + 5} textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">
                    {q1 > 0 ? `+${toBanglaDigits(q1)}` : toBanglaDigits(q1)}
                  </text>
                  <text x={x1} y={cy - 31} textAnchor="middle" fill="#e2e8f0" fontSize="9.2" fontWeight="700">
                    q₁ (µC)
                  </text>

                  {/* Charge 2 */}
                  <circle cx={x2} cy={cy} r="22" fill={q2 > 0 ? "#e11d48" : q2 < 0 ? "#7e22ce" : "#475569"} stroke="#f8fafc" strokeWidth="1.8" />
                  <text x={x2} y={cy + 5} textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">
                    {q2 > 0 ? `+${toBanglaDigits(q2)}` : toBanglaDigits(q2)}
                  </text>
                  <text x={x2} y={cy - 31} textAnchor="middle" fill="#e2e8f0" fontSize="9.2" fontWeight="700">
                    q₂ (µC)
                  </text>

                  {/* Live force readout pill */}
                  <rect x="74" y="186" width="322" height="28" rx="9" fill="#0f172a" stroke={isAttract ? "#4ade80" : isRepel ? "#fb923c" : "#64748b"} strokeWidth="1.2" />
                  <text x="235" y="204" textAnchor="middle" fill={isAttract ? "#bbf7d0" : isRepel ? "#fed7aa" : "#cbd5e1"} fontSize="10.4" fontWeight="700">
                    {`F = 9×10⁹ · |q₁q₂| / r² = ${forceN.toFixed(3)} N (${
                      isZero ? "শূন্য" : isAttract ? "আকর্ষণ" : "বিকর্ষণ"
                    })`}
                  </text>
                </g>
              )}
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
