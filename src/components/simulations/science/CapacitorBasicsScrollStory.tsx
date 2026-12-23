"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface CapacitorStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const DIELECTRICS = [
  { id: "air", label: "বায়ু", er: 1.0, color: "#1e293b", stroke: "#475569" },
  { id: "paper", label: "কাগজ", er: 3.5, color: "#78350f", stroke: "#f59e0b" },
  { id: "glass", label: "কাচ", er: 5.0, color: "#164e63", stroke: "#22d3ee" },
  { id: "mica", label: "অভ্র", er: 6.0, color: "#4c1d95", stroke: "#a78bfa" },
] as const;

const STEPS: CapacitorStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "গঠন ও পরিচয়",
    title: "ধারক (Capacitor) কী? দুটি পাত ও মাঝখানে অন্তরক!",
    body: (
      <>
        যে যান্ত্রিক ব্যবস্থার মাধ্যমে দুটি পরিবাহী পাতের মাঝখানে একটি{" "}
        <strong>অন্তরক বা ডাই-ইলেকট্রিক (Dielectric)</strong> মাধ্যম রেখে অল্প
        জায়গায় অনেক বেশি <strong>তড়িৎ চার্জ ও বৈদ্যুতিক শক্তি</strong> সঞ্চয় করে
        রাখা যায়, তাকে <strong>ধারক বা ক্যাপাসিটর (Capacitor)</strong> বলে।
        ব্যাটারির সাথে এর বড় পার্থক্য হলো — ধারক রাসায়নিক বিক্রিয়ার বদলে সরাসরি{" "}
        <strong>তড়িৎ ক্ষেত্রে</strong> শক্তি ধরে রাখে এবং মুহূর্তের মধ্যে
        চার্জ ও ডিসচার্জ হতে পারে।
      </>
    ),
    caption:
      "দুটি সমান্তরাল পরিবাহী পাত + মাঝখানে অন্তরক (বায়ু/কাগজ/অভ্র) = সমান্তরাল পাত ধারক ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "চার্জিং প্রক্রিয়া",
    title: "ব্যাটারি লাগালে চার্জ জমা হয় কীভাবে?",
    body: (
      <>
        ধারকের দুই পাতকে একটি <strong>ব্যাটারির</strong> সাথে যুক্ত করলে
        ব্যাটারির ধনাত্মক (<strong>+</strong>) প্রান্ত বাম পাত (A) থেকে{" "}
        <strong>মুক্ত ইলেকট্রন</strong> টেনে নেয় এবং ঋণাত্মক (<strong>−</strong>)
        প্রান্ত দিয়ে ডান পাতে (B) পাঠিয়ে দেয়। ফলে A পাতে{" "}
        <strong>+Q</strong> এবং B পাতে সমান <strong>−Q</strong> চার্জ জমে।
        মনে রেখো, মাঝখানে অন্তরক থাকায় কোনো ইলেকট্রন সরাসরি এক পাত থেকে অন্য
        পাতে যেতে পারে না — এবং দুই পাতের বিভব পার্থক্য ব্যাটারির বিভব{" "}
        <strong>V</strong>-এর সমান হলে চার্জিং থেমে যায়!
      </>
    ),
    caption:
      "A পাত (+Q) থেকে ইলেকট্রন তার ঘুরে B পাতে (−Q) জমা হয়; V_capacitor = V_battery হলে স্থির ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "ডাই-ইলেকট্রিক",
    title: "মাঝখানে অন্তরক (ডাই-ইলেকট্রিক) দিলে কী হয়?",
    body: (
      <>
        ফাঁকা জায়গা (বায়ু) বাদ দিয়ে দুই পাতের মাঝে{" "}
        <strong>কাগজ, কাচ বা অভ্র</strong>-এর মতো পরাবৈদ্যুতিক (Dielectric)
        পদার্থ রাখলে এর অণুগুলো তড়িৎ ক্ষেত্রে{" "}
        <strong>পোলারাইজড (সম্মুখমুখী ডাইপোল)</strong> হয়ে যায়। এতে ভেতরে একটি
        বিপরীতমুখী ক্ষুদ্র তড়িৎ ক্ষেত্র তৈরি হয়, যা মূল প্রাবল্য{" "}
        <strong>E</strong> ও বিভব <strong>V</strong> কমিয়ে দেয়। চার্জ{" "}
        <strong>Q</strong> একই থাকায় বিভব কমলে ধারকত্ব{" "}
        <span className="font-mono text-[0.92em]">C = Q / V</span> সরাসরি{" "}
        <strong>εᵣ গুণ</strong> বেড়ে যায়!
      </>
    ),
    caption:
      "পোলারাইজেশনের ফলে কার্যকর E ও V কমে ⇒ ধারকত্ব C ঠিক εᵣ (k) গুণ বেড়ে যায় ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "মূল সূত্র",
    title: "ধারকত্ব কী? পানির ট্যাংক উপমা ও C = Q / V",
    body: (
      <>
        একটি পাত্রে পানি ঢাললে যেমন পানির উচ্চতা বাড়ে, ঠিক তেমনি কোনো পরিবাহীতে{" "}
        <strong>চার্জ (Q)</strong> দিলে তার <strong>বিভব (V)</strong> বাড়ে (
        <span className="font-mono text-[0.92em]">Q ∝ V</span>)। তাই{" "}
        <strong>একক বিভব (1 V)</strong> বাড়াতে যে পরিমাণ চার্জ লাগে, তাকেই{" "}
        <strong>ধারকত্ব (Capacitance, C)</strong> বলে:{" "}
        <span className="font-mono text-[0.92em]">C = Q / V</span>। এর এসআই একক{" "}
        <strong>ফ্যারাড (F)</strong> (<span className="font-mono text-[0.92em]">1 F = 1 C/V</span>)।
        যেহেতু 1 F অনেক বড় একক, তাই বাস্তবে সাধারণত{" "}
        <strong>µF, nF ও pF</strong> ব্যবহৃত হয়।
      </>
    ),
    caption:
      "সরু ট্যাংকে অল্প পানিতে উচ্চতা বেশি (কম C), চওড়া ট্যাংকে বেশি পানিতেও উচ্চতা কম (বেশি C) ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "লাইভ স্লাইডার",
    title: "সমান্তরাল পাত ধারক: C = ε₀ εᵣ A / d নিজে পরীক্ষা করো!",
    body: (
      <>
        ওপরের স্লাইডার দিয়ে পাতের <strong>ক্ষেত্রফল (A)</strong>, পাত দুটির{" "}
        <strong>মধ্যবর্তী দূরত্ব (d)</strong> এবং মাঝখানের{" "}
        <strong>ডাই-ইলেকট্রিক মাধ্যম (εᵣ)</strong> বদলে দেখো! ক্ষেত্রফল{" "}
        <strong>বাড়লে</strong> চার্জ রাখার জায়গা বাড়ে বলে ধারকত্ব বাড়ে (
        <span className="font-mono text-[0.92em]">C ∝ A</span>), আর দূরত্ব{" "}
        <strong>কমলে</strong> আকর্ষণ বাড়ে ও বিভব কমে বলে ধারকত্ব বাড়ে (
        <span className="font-mono text-[0.92em]">C ∝ 1/d</span>)।
      </>
    ),
    caption:
      "C = ε₀ εᵣ A / d · A বাড়াও, d কমাও বা অভ্র দাও — ধারকত্ব তাৎক্ষণিকভাবে বেড়ে যাবে ✓",
  },
];

const EPS0 = 8.854e-12; // F/m

export function CapacitorBasicsScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);

  // Interactive sliders for step 4
  const [areaCm2, setAreaCm2] = useState<number>(100);
  const [distMm, setDistMm] = useState<number>(2.0);
  const [dielectricIdx, setDielectricIdx] = useState<number>(0);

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

      setActiveStep((prev) => (prev !== closestIdx ? closestIdx : prev));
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

      if (activeStep === 1) {
        // Electrons moving from plate A (left, x=196) UP -> wire -> LEFT -> down battery + -> battery - -> RIGHT -> plate B (right, x=274)
        const eDots = root.querySelectorAll<SVGCircleElement>(".cap-chg-e");
        const sim = { t: 0 };
        const pts: Array<[number, number]> = [
          [196, 86],
          [196, 46],
          [92, 46],
          [92, 178],
          [378, 178],
          [378, 86],
          [274, 86],
        ];
        const segLens: number[] = [];
        let totalLen = 0;
        for (let i = 0; i < pts.length - 1; i++) {
          const dx = pts[i + 1][0] - pts[i][0];
          const dy = pts[i + 1][1] - pts[i][1];
          const len = Math.hypot(dx, dy);
          segLens.push(len);
          totalLen += len;
        }
        function posAt(u: number): [number, number] {
          let d = u * totalLen;
          for (let i = 0; i < segLens.length; i++) {
            if (d <= segLens[i] || i === segLens.length - 1) {
              const f = segLens[i] > 0 ? d / segLens[i] : 0;
              return [
                pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f,
                pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f,
              ];
            }
            d -= segLens[i];
          }
          return pts[pts.length - 1];
        }

        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 1,
          duration: 3.6,
          ease: "none",
          onUpdate: () => {
            eDots.forEach((dot, i) => {
              const u = (sim.t + i / eDots.length) % 1;
              const [cx, cy] = posAt(u);
              dot.setAttribute("cx", cx.toFixed(1));
              dot.setAttribute("cy", cy.toFixed(1));
            });
          },
        });
      } else if (activeStep === 2) {
        // Gentle oscillation of dielectric dipoles to emphasize alignment with field
        const dipoles = root.querySelectorAll<SVGGElement>(".cap-dipole");
        tlRef.current = gsap
          .timeline({ repeat: -1, yoyo: true })
          .fromTo(
            dipoles,
            { opacity: 0.72 },
            { opacity: 1, duration: 1.4, stagger: 0.08, ease: "sine.inOut" }
          );
      } else if (activeStep === 3) {
        // Gentle water level shimmer in tank analogy
        const bars = root.querySelectorAll<SVGRectElement>(".cap-tank-water");
        tlRef.current = gsap
          .timeline({ repeat: -1, yoyo: true })
          .to(bars, {
            opacity: 0.92,
            duration: 1.2,
            ease: "sine.inOut",
          });
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const dielectric = DIELECTRICS[dielectricIdx] ?? DIELECTRICS[0];
  const areaM2 = areaCm2 * 1e-4;
  const distM = distMm * 1e-3;
  const capF = (EPS0 * dielectric.er * areaM2) / distM;
  const capPf = capF * 1e12;
  const capDisplay =
    capPf >= 1000
      ? `${toBanglaDigits((capPf / 1000).toFixed(2))} nF`
      : `${toBanglaDigits(capPf.toFixed(1))} pF`;

  // Visual mapping for step 4 SVG plates
  const plateHeight = 46 + ((areaCm2 - 20) / 180) * 86; // 46..132
  const plateTop = 114 - plateHeight / 2;
  const gapPx = 28 + ((distMm - 0.5) / 4.5) * 116; // 28..144
  const leftPlateX = 235 - gapPx / 2 - 14;
  const rightPlateX = 235 + gapPx / 2;
  const chargeCount = Math.max(2, Math.min(8, Math.round(capPf / 120) + 2));

  const current = STEPS[activeStep] ?? STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-capacitor-basics-story="true"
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
                অ্যানিমেশন · ধারক ও ধারকত্ব (C)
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

          {activeStep === 4 && (
            <div className="mb-2 space-y-2 rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2 sm:mb-3 sm:px-3">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <label className="flex flex-col gap-1 text-[10.5px] font-semibold text-foreground sm:text-[11px]">
                  <span className="flex justify-between">
                    <span>ক্ষেত্রফল (A)</span>
                    <span className="font-mono text-accent">
                      {toBanglaDigits(areaCm2)} cm²
                    </span>
                  </span>
                  <input
                    type="range"
                    min={20}
                    max={200}
                    step={10}
                    value={areaCm2}
                    onChange={(e) => setAreaCm2(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer accent-accent"
                  />
                </label>
                <label className="flex flex-col gap-1 text-[10.5px] font-semibold text-foreground sm:text-[11px]">
                  <span className="flex justify-between">
                    <span>দূরত্ব (d)</span>
                    <span className="font-mono text-accent">
                      {toBanglaDigits(distMm.toFixed(1))} mm
                    </span>
                  </span>
                  <input
                    type="range"
                    min={0.5}
                    max={5.0}
                    step={0.5}
                    value={distMm}
                    onChange={(e) => setDistMm(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer accent-accent"
                  />
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10.5px] font-semibold text-muted">
                  মাধ্যম:
                </span>
                {DIELECTRICS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setDielectricIdx(idx)}
                    className={cn(
                      "cursor-pointer rounded-md px-2 py-0.5 text-[10.5px] font-semibold transition-colors",
                      idx === dielectricIdx
                        ? "bg-accent text-white"
                        : "border border-border bg-surface text-foreground hover:border-border-strong"
                    )}
                  >
                    {item.label} (εᵣ={toBanglaDigits(item.er)})
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 226"
              className="h-auto w-full"
              role="img"
              aria-label="ধারকের গঠন, চার্জিং, ডাই-ইলেকট্রিক পোলারাইজেশন এবং সমান্তরাল পাত ধারক সিমুলেশন"
            >
              <defs>
                <filter
                  id="capGlow"
                  x="-60%"
                  y="-60%"
                  width="220%"
                  height="220%"
                >
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <marker
                  id="capArrowAmber"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5.5"
                  markerHeight="5.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#fde047" />
                </marker>
              </defs>

              {/* Step 0: Basic structure of a parallel plate capacitor */}
              {activeStep === 0 && (
                <g>
                  <text
                    x="235"
                    y="24"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    সমান্তরাল পাত ধারকের (Parallel Plate Capacitor) গঠন
                  </text>

                  {/* Wires */}
                  <line
                    x1="80"
                    y1="112"
                    x2="178"
                    y2="112"
                    stroke="#94a3b8"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <line
                    x1="292"
                    y1="112"
                    x2="390"
                    y2="112"
                    stroke="#94a3b8"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <circle cx="80" cy="112" r="5" fill="#fb7185" />
                  <circle cx="390" cy="112" r="5" fill="#38bdf8" />

                  {/* Dielectric region */}
                  <rect
                    x="194"
                    y="56"
                    width="82"
                    height="112"
                    rx="4"
                    fill="#1e293b"
                    stroke="#475569"
                    strokeDasharray="4 3"
                    strokeWidth="1.2"
                  />
                  <text
                    x="235"
                    y="108"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="9.8"
                    fontWeight="700"
                  >
                    অন্তরক মাধ্যম
                  </text>
                  <text
                    x="235"
                    y="123"
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="8.8"
                  >
                    (বায়ু / কাগজ / অভ্র)
                  </text>

                  {/* Left plate A */}
                  <rect
                    x="178"
                    y="54"
                    width="16"
                    height="116"
                    rx="3"
                    fill="#e11d48"
                    stroke="#ffe4e6"
                    strokeWidth="1.4"
                  />
                  <text
                    x="186"
                    y="45"
                    textAnchor="middle"
                    fill="#fda4af"
                    fontSize="10"
                    fontWeight="700"
                  >
                    পাত A (+)
                  </text>

                  {/* Right plate B */}
                  <rect
                    x="276"
                    y="54"
                    width="16"
                    height="116"
                    rx="3"
                    fill="#0284c7"
                    stroke="#bae6fd"
                    strokeWidth="1.4"
                  />
                  <text
                    x="284"
                    y="45"
                    textAnchor="middle"
                    fill="#7dd3fc"
                    fontSize="10"
                    fontWeight="700"
                  >
                    পাত B (−)
                  </text>

                  {/* Dimension arrows */}
                  <line
                    x1="196"
                    y1="178"
                    x2="274"
                    y2="178"
                    stroke="#fde047"
                    strokeWidth="1.4"
                    markerStart="url(#capArrowAmber)"
                    markerEnd="url(#capArrowAmber)"
                  />
                  <text
                    x="235"
                    y="194"
                    textAnchor="middle"
                    fill="#fde047"
                    fontSize="10"
                    fontWeight="700"
                  >
                    দূরত্ব d
                  </text>

                  {/* Circuit symbol badge */}
                  <g transform="translate(362, 152)">
                    <rect
                      x="0"
                      y="0"
                      width="88"
                      height="54"
                      rx="10"
                      fill="#0f172a"
                      stroke="#38bdf8"
                      strokeWidth="1.1"
                    />
                    <text
                      x="44"
                      y="15"
                      textAnchor="middle"
                      fill="#bae6fd"
                      fontSize="8.8"
                      fontWeight="700"
                    >
                      বর্তনী প্রতীক
                    </text>
                    <line
                      x1="14"
                      y1="35"
                      x2="38"
                      y2="35"
                      stroke="#cbd5e1"
                      strokeWidth="2"
                    />
                    <line
                      x1="38"
                      y1="24"
                      x2="38"
                      y2="46"
                      stroke="#f43f5e"
                      strokeWidth="2.8"
                    />
                    <line
                      x1="50"
                      y1="24"
                      x2="50"
                      y2="46"
                      stroke="#38bdf8"
                      strokeWidth="2.8"
                    />
                    <line
                      x1="50"
                      y1="35"
                      x2="74"
                      y2="35"
                      stroke="#cbd5e1"
                      strokeWidth="2"
                    />
                  </g>

                  <rect
                    x="24"
                    y="152"
                    width="132"
                    height="54"
                    rx="10"
                    fill="#0f172a"
                    stroke="#4ade80"
                    strokeWidth="1.1"
                  />
                  <text
                    x="90"
                    y="171"
                    textAnchor="middle"
                    fill="#bbf7d0"
                    fontSize="9.2"
                    fontWeight="700"
                  >
                    পাতের ক্ষেত্রফল: A
                  </text>
                  <text
                    x="90"
                    y="189"
                    textAnchor="middle"
                    fill="#86efac"
                    fontSize="8.8"
                  >
                    মাঝখানে বিদ্যুৎ চলে না
                  </text>
                </g>
              )}

              {/* Step 1: Charging via battery with animated electron flow */}
              {activeStep === 1 && (
                <g>
                  <text
                    x="235"
                    y="22"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    চার্জিং: ইলেকট্রন তার ঘুরে A পাত থেকে B পাতে জমা হয়
                  </text>

                  {/* Outer circuit wires */}
                  <polyline
                    points="196,86 196,46 92,46 92,178 378,178 378,86 274,86"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="4.5"
                    strokeLinejoin="round"
                  />

                  {/* Battery on left vertical wire */}
                  <g transform="translate(92, 112)">
                    <rect
                      x="-26"
                      y="-24"
                      width="52"
                      height="48"
                      rx="8"
                      fill="#0f172a"
                      stroke="#94a3b8"
                      strokeWidth="1"
                    />
                    {/* + long plate */}
                    <line
                      x1="-16"
                      y1="-7"
                      x2="16"
                      y2="-7"
                      stroke="#fb7185"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    {/* - short plate */}
                    <line
                      x1="-9"
                      y1="7"
                      x2="9"
                      y2="7"
                      stroke="#38bdf8"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <text
                      x="18"
                      y="-13"
                      fill="#fda4af"
                      fontSize="11"
                      fontWeight="800"
                    >
                      +
                    </text>
                    <text
                      x="18"
                      y="17"
                      fill="#7dd3fc"
                      fontSize="12"
                      fontWeight="800"
                    >
                      −
                    </text>
                    <text
                      x="-36"
                      y="4"
                      textAnchor="end"
                      fill="#fde047"
                      fontSize="9.5"
                      fontWeight="700"
                    >
                      V ভোল্ট
                    </text>
                  </g>

                  {/* Plate A (+) */}
                  <rect
                    x="188"
                    y="62"
                    width="16"
                    height="86"
                    rx="3"
                    fill="#e11d48"
                    stroke="#ffe4e6"
                    strokeWidth="1.4"
                  />
                  {[76, 94, 112, 130].map((y) => (
                    <text
                      key={y}
                      x="196"
                      y={y + 4}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="11"
                      fontWeight="800"
                    >
                      +
                    </text>
                  ))}
                  <text
                    x="176"
                    y="110"
                    textAnchor="end"
                    fill="#fda4af"
                    fontSize="10"
                    fontWeight="700"
                  >
                    +Q
                  </text>

                  {/* Plate B (-) */}
                  <rect
                    x="266"
                    y="62"
                    width="16"
                    height="86"
                    rx="3"
                    fill="#0284c7"
                    stroke="#bae6fd"
                    strokeWidth="1.4"
                  />
                  {[76, 94, 112, 130].map((y) => (
                    <text
                      key={y}
                      x="274"
                      y={y + 4}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="12"
                      fontWeight="800"
                    >
                      −
                    </text>
                  ))}
                  <text
                    x="294"
                    y="110"
                    fill="#7dd3fc"
                    fontSize="10"
                    fontWeight="700"
                  >
                    −Q
                  </text>

                  {/* Uniform Electric field lines between plates */}
                  {[78, 96, 114, 132].map((y) => (
                    <line
                      key={y}
                      x1="208"
                      y1={y}
                      x2="262"
                      y2={y}
                      stroke="#fde047"
                      strokeWidth="1.2"
                      strokeDasharray="3 2"
                      markerEnd="url(#capArrowAmber)"
                    />
                  ))}
                  <text
                    x="235"
                    y="162"
                    textAnchor="middle"
                    fill="#fde047"
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    তড়িৎ ক্ষেত্র E
                  </text>

                  {/* Animated electrons traveling along wire */}
                  {[0, 1, 2, 3, 4].map((i) => (
                    <circle
                      key={i}
                      className="cap-chg-e"
                      r="5"
                      fill="#38bdf8"
                      stroke="#e0f2fe"
                      strokeWidth="1"
                      filter="url(#capGlow)"
                    />
                  ))}

                  <text
                    x="235"
                    y="206"
                    textAnchor="middle"
                    fill="#bbf7d0"
                    fontSize="10"
                    fontWeight="700"
                  >
                    ইলেকট্রন প্রবাহ: A পাত → ব্যাটারি → B পাত (অন্তরক ভেদ করে না!)
                  </text>
                </g>
              )}

              {/* Step 2: Dielectric polarization */}
              {activeStep === 2 && (
                <g>
                  <text
                    x="235"
                    y="24"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    ডাই-ইলেকট্রিক পোলারাইজেশন: E কমে, তাই ধারকত্ব εᵣ গুণ বাড়ে!
                  </text>

                  {/* Plate A */}
                  <rect
                    x="74"
                    y="52"
                    width="20"
                    height="120"
                    rx="3"
                    fill="#e11d48"
                    stroke="#ffe4e6"
                    strokeWidth="1.4"
                  />
                  {[68, 90, 112, 134, 156].map((y) => (
                    <text
                      key={y}
                      x="84"
                      y={y + 4}
                      textAnchor="middle"
                      fill="#fff"
                      fontSize="12"
                      fontWeight="800"
                    >
                      +
                    </text>
                  ))}

                  {/* Plate B */}
                  <rect
                    x="376"
                    y="52"
                    width="20"
                    height="120"
                    rx="3"
                    fill="#0284c7"
                    stroke="#bae6fd"
                    strokeWidth="1.4"
                  />
                  {[68, 90, 112, 134, 156].map((y) => (
                    <text
                      key={y}
                      x="386"
                      y={y + 4}
                      textAnchor="middle"
                      fill="#fff"
                      fontSize="13"
                      fontWeight="800"
                    >
                      −
                    </text>
                  ))}

                  {/* Dielectric slab */}
                  <rect
                    x="104"
                    y="54"
                    width="262"
                    height="116"
                    rx="6"
                    fill="#4c1d95"
                    fillOpacity="0.45"
                    stroke="#a78bfa"
                    strokeWidth="1.5"
                  />

                  {/* Aligned dipoles (negative faces left +, positive faces right -) */}
                  {[76, 112, 148].map((rowY) =>
                    [148, 235, 322].map((colX) => (
                      <g
                        key={`${colX}-${rowY}`}
                        className="cap-dipole"
                        transform={`translate(${colX}, ${rowY})`}
                      >
                        <rect
                          x="-26"
                          y="-11"
                          width="52"
                          height="22"
                          rx="11"
                          fill="#1e1b4b"
                          stroke="#c4b5fd"
                          strokeWidth="1.2"
                        />
                        <circle cx="-13" cy="0" r="8" fill="#0284c7" />
                        <text
                          x="-13"
                          y="4"
                          textAnchor="middle"
                          fill="#fff"
                          fontSize="11"
                          fontWeight="800"
                        >
                          −
                        </text>
                        <circle cx="13" cy="0" r="8" fill="#e11d48" />
                        <text
                          x="13"
                          y="4"
                          textAnchor="middle"
                          fill="#fff"
                          fontSize="10"
                          fontWeight="800"
                        >
                          +
                        </text>
                      </g>
                    ))
                  )}

                  {/* Field comparison footer */}
                  <rect
                    x="44"
                    y="182"
                    width="382"
                    height="30"
                    rx="9"
                    fill="#0f172a"
                    stroke="#a78bfa"
                    strokeWidth="1.2"
                  />
                  <text
                    x="235"
                    y="201"
                    textAnchor="middle"
                    fill="#e9d5ff"
                    fontSize="10.2"
                    fontWeight="700"
                  >
                    E_net = E₀ / εᵣ  ⇒  V কমে (V₀ / εᵣ)  ⇒  C = Q / V = εᵣ · C₀ ↑
                  </text>
                </g>
              )}

              {/* Step 3: Water tank analogy for C = Q / V */}
              {activeStep === 3 && (
                <g>
                  <text
                    x="235"
                    y="24"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    পানির ট্যাংক উপমা: একই চার্জ Q, কিন্তু বিভব V ভিন্ন!
                  </text>

                  {/* Narrow tank (Small C) */}
                  <g transform="translate(56, 48)">
                    <text
                      x="64"
                      y="10"
                      textAnchor="middle"
                      fill="#fda4af"
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      কম ধারকত্ব (ছোট C)
                    </text>
                    <rect
                      x="38"
                      y="22"
                      width="52"
                      height="104"
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="2.5"
                    />
                    <rect
                      className="cap-tank-water"
                      x="40"
                      y="38"
                      width="48"
                      height="86"
                      fill="#f43f5e"
                      fillOpacity="0.65"
                    />
                    <text
                      x="64"
                      y="86"
                      textAnchor="middle"
                      fill="#fff"
                      fontSize="10"
                      fontWeight="700"
                    >
                      Q চার্জ
                    </text>
                    <line
                      x1="100"
                      y1="38"
                      x2="100"
                      y2="124"
                      stroke="#fde047"
                      strokeWidth="1.5"
                      markerStart="url(#capArrowAmber)"
                      markerEnd="url(#capArrowAmber)"
                    />
                    <text
                      x="108"
                      y="84"
                      fill="#fde047"
                      fontSize="9.8"
                      fontWeight="700"
                    >
                      উচ্চ V
                    </text>
                  </g>

                  {/* Wide tank (Large C) */}
                  <g transform="translate(232, 48)">
                    <text
                      x="96"
                      y="10"
                      textAnchor="middle"
                      fill="#86efac"
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      বেশি ধারকত্ব (বড় C)
                    </text>
                    <rect
                      x="16"
                      y="22"
                      width="150"
                      height="104"
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="2.5"
                    />
                    <rect
                      className="cap-tank-water"
                      x="18"
                      y="96"
                      width="146"
                      height="28"
                      fill="#22c55e"
                      fillOpacity="0.65"
                    />
                    <text
                      x="91"
                      y="114"
                      textAnchor="middle"
                      fill="#fff"
                      fontSize="10"
                      fontWeight="700"
                    >
                      একই Q চার্জ!
                    </text>
                    <line
                      x1="176"
                      y1="96"
                      x2="176"
                      y2="124"
                      stroke="#fde047"
                      strokeWidth="1.5"
                    />
                    <text
                      x="183"
                      y="114"
                      fill="#fde047"
                      fontSize="9.8"
                      fontWeight="700"
                    >
                      কম V
                    </text>
                  </g>

                  <rect
                    x="56"
                    y="184"
                    width="358"
                    height="28"
                    rx="9"
                    fill="#0f172a"
                    stroke="#38bdf8"
                    strokeWidth="1.2"
                  />
                  <text
                    x="235"
                    y="202"
                    textAnchor="middle"
                    fill="#bae6fd"
                    fontSize="10.4"
                    fontWeight="700"
                  >
                    C = Q / V  ·  একক: ফ্যারাড (1 F = 1 C/V)  ·  1 µF = 10⁻⁶ F
                  </text>
                </g>
              )}

              {/* Step 4: Interactive parallel plate lab */}
              {activeStep === 4 && (
                <g>
                  <text
                    x="235"
                    y="22"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    লাইভ সমান্তরাল পাত ধারক: C = ε₀ εᵣ A / d
                  </text>

                  {/* Dielectric fill between plates */}
                  <rect
                    x={leftPlateX + 14}
                    y={plateTop}
                    width={gapPx}
                    height={plateHeight}
                    fill={dielectric.color}
                    fillOpacity="0.65"
                    stroke={dielectric.stroke}
                    strokeWidth="1.1"
                    strokeDasharray={dielectric.id === "air" ? "3 3" : undefined}
                  />
                  <text
                    x="235"
                    y={114 + 4}
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    {dielectric.label} (εᵣ={toBanglaDigits(dielectric.er)})
                  </text>

                  {/* Wires */}
                  <line
                    x1={leftPlateX - 28}
                    y1="114"
                    x2={leftPlateX}
                    y2="114"
                    stroke="#94a3b8"
                    strokeWidth="3.5"
                  />
                  <line
                    x1={rightPlateX + 14}
                    y1="114"
                    x2={rightPlateX + 42}
                    y2="114"
                    stroke="#94a3b8"
                    strokeWidth="3.5"
                  />

                  {/* Left plate */}
                  <rect
                    x={leftPlateX}
                    y={plateTop}
                    width="14"
                    height={plateHeight}
                    rx="3"
                    fill="#e11d48"
                    stroke="#ffe4e6"
                    strokeWidth="1.3"
                  />
                  {/* Right plate */}
                  <rect
                    x={rightPlateX}
                    y={plateTop}
                    width="14"
                    height={plateHeight}
                    rx="3"
                    fill="#0284c7"
                    stroke="#bae6fd"
                    strokeWidth="1.3"
                  />

                  {/* Dynamic charge symbols indicating capacity */}
                  {Array.from({ length: chargeCount }).map((_, idx) => {
                    const frac =
                      chargeCount === 1 ? 0.5 : idx / (chargeCount - 1);
                    const y = plateTop + 10 + frac * (plateHeight - 20);
                    return (
                      <g key={idx}>
                        <text
                          x={leftPlateX + 7}
                          y={y + 3.5}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="9.5"
                          fontWeight="800"
                        >
                          +
                        </text>
                        <text
                          x={rightPlateX + 7}
                          y={y + 3.5}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="10.5"
                          fontWeight="800"
                        >
                          −
                        </text>
                      </g>
                    );
                  })}

                  {/* Distance readout */}
                  <line
                    x1={leftPlateX + 14}
                    y1={Math.min(176, plateTop + plateHeight + 10)}
                    x2={rightPlateX}
                    y2={Math.min(176, plateTop + plateHeight + 10)}
                    stroke="#fde047"
                    strokeWidth="1.2"
                  />
                  <text
                    x="235"
                    y={Math.min(190, plateTop + plateHeight + 23)}
                    textAnchor="middle"
                    fill="#fde047"
                    fontSize="9"
                    fontWeight="700"
                  >
                    d = {toBanglaDigits(distMm.toFixed(1))} mm · A ={" "}
                    {toBanglaDigits(areaCm2)} cm²
                  </text>

                  {/* Live capacitance result pill */}
                  <rect
                    x="80"
                    y="196"
                    width="310"
                    height="24"
                    rx="8"
                    fill="#14532d"
                    stroke="#4ade80"
                    strokeWidth="1.2"
                  />
                  <text
                    x="235"
                    y="212"
                    textAnchor="middle"
                    fill="#bbf7d0"
                    fontSize="10.8"
                    fontWeight="800"
                  >
                    ধারকত্ব C = {capDisplay}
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
