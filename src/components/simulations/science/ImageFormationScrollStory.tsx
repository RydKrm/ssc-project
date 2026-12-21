"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ImageStep {
  id: number;
  badge: string;
  stageLabel: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const IMAGE_STEPS: ImageStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    stageLabel: "আলো বের হওয়া",
    title: "মোমবাতি থেকে আলো বের হয়ে আয়নায় পড়ে",
    body: (
      <>
        আয়নার সামনে রাখা জ্বলন্ত <strong>মোমবাতিটি</strong> থেকে চারদিকে অসংখ্য
        আলোকরশ্মি (ফোটন) ছড়িয়ে পড়ে এবং সামনের <strong>সমতল আয়নায়</strong> গিয়ে
        আঘাত করে!
      </>
    ),
    caption: "হলুদ আপতিত রশ্মিগুলো মোমবাতির শিখা থেকে বের হয়ে সমতল আয়নায় পৌঁছাচ্ছে।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    stageLabel: "প্রতিফলন → চোখ",
    title: "আয়নায় প্রতিফলিত হয়ে রশ্মি চোখে ঢোকে",
    body: (
      <>
        আয়নার মসৃণ তলে ধাক্কা খেয়ে ওই আলোকরশ্মিগুলো প্রতিফলনের নিয়ম মেনে (
        <strong>∠i = ∠r</strong>) বেঁকে গিয়ে আমাদের <strong>চোখে</strong> ঢুকে
        পড়ে!
      </>
    ),
    caption: "নীল প্রতিফলিত রশ্মিগুলো অভিলম্বের সাথে সমান কোণ বজায় রেখে চোখে প্রবেশ করছে।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    stageLabel: "চোখের কল্পনা",
    title: "চোখ ভাবে আলো সোজা পেছন থেকে আসছে!",
    body: (
      <>
        আমাদের চোখ ও মস্তিষ্ক সবসময় মনে করে{" "}
        <strong>&ldquo;আলো বুঝি সোজা পথেই আসছে&rdquo;</strong>! আলো যে আয়নায়
        ধাক্কা খেয়ে বেঁকে এসেছে, তা চোখ বুঝতে পারে না — তাই চোখ প্রতিফলিত
        রশ্মিগুলোকে <strong>পেছনের দিকে সোজা (ডটেড রেখায়)</strong> বাড়িয়ে
        কল্পনা করে!
      </>
    ),
    caption: "প্রতিফলিত রশ্মিগুলোকে পেছনের দিকে সোজা বাড়ালে সেগুলো আয়নার পেছনে একটি বিন্দুর দিকে যায়।",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    stageLabel: "প্রতিবিম্ব সৃষ্টি!",
    title: "মিলন বিন্দুতেই তৈরি হয় অবিকল প্রতিবিম্ব",
    body: (
      <>
        আয়নার ঠিক পেছনে যে বিন্দুতে ডটেড রেখাগুলো{" "}
        <strong>একসাথে মিলিত হয়েছে</strong>, আমাদের মস্তিষ্ক ঠিক সেখানেই
        মোমবাতিটির অবিকল একটি <strong>প্রতিবিম্ব</strong> দেখতে পায়!{" "}
        <strong>বস্তুর দূরত্ব = প্রতিবিম্বের দূরত্ব</strong> (স্লাইডার সরিয়ে
        নিজেই দেখো!)।
      </>
    ),
    caption: "স্লাইডার সরিয়ে দেখো: মোমবাতি যত সামনে, প্রতিবিম্বও ঠিক ততটাই পেছনে গঠিত হয় ✓",
  },
];

export function ImageFormationScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const pulse1Ref = useRef<SVGCircleElement>(null);
  const pulse2Ref = useRef<SVGCircleElement>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [objDist, setObjDist] = useState<number>(110); // 65..155 px
  const [eyeDist, setEyeDist] = useState<number>(145); // 75..195 px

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

      setActiveStep((prev) => (prev === closestIdx ? prev : closestIdx));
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

  // Exact mirror reflection geometry guaranteeing ∠i = ∠r
  const mirrorX = 240;
  const objX = mirrorX - objDist;
  const imgX = mirrorX + objDist;
  const tipY = 120;
  const eyeX = mirrorX - eyeDist;
  const eyeY = 50;
  const eye1Y = eyeY - 5;
  const eye2Y = eyeY + 5;

  const hit1Y = tipY + ((eye1Y - tipY) * (mirrorX - imgX)) / (eyeX - imgX);
  const hit2Y = tipY + ((eye2Y - tipY) * (mirrorX - imgX)) / (eyeX - imgX);
  const distMeters = Number((objDist / 35).toFixed(1));

  useGSAP(
    () => {
      if (!stageRef.current) return;

      const sim = { t: 0 };

      const render = () => {
        const p = (sim.t * 0.45) % 1;

        if (activeStep === 0) {
          // Only incident rays travel from candle -> mirror
          if (pulse1Ref.current) {
            pulse1Ref.current.setAttribute(
              "cx",
              (objX + (mirrorX - objX) * p).toFixed(1)
            );
            pulse1Ref.current.setAttribute(
              "cy",
              (tipY + (hit1Y - tipY) * p).toFixed(1)
            );
            pulse1Ref.current.setAttribute("fill", "#facc15");
            pulse1Ref.current.setAttribute("opacity", "1");
          }
          if (pulse2Ref.current) {
            pulse2Ref.current.setAttribute(
              "cx",
              (objX + (mirrorX - objX) * p).toFixed(1)
            );
            pulse2Ref.current.setAttribute(
              "cy",
              (tipY + (hit2Y - tipY) * p).toFixed(1)
            );
            pulse2Ref.current.setAttribute("fill", "#facc15");
            pulse2Ref.current.setAttribute("opacity", "1");
          }
          return;
        }

        // Steps 2, 3, 4: full path candle -> mirror -> eye
        if (pulse1Ref.current) {
          if (p < 0.5) {
            const q = p / 0.5;
            pulse1Ref.current.setAttribute(
              "cx",
              (objX + (mirrorX - objX) * q).toFixed(1)
            );
            pulse1Ref.current.setAttribute(
              "cy",
              (tipY + (hit1Y - tipY) * q).toFixed(1)
            );
            pulse1Ref.current.setAttribute("fill", "#facc15");
          } else {
            const q = (p - 0.5) / 0.5;
            pulse1Ref.current.setAttribute(
              "cx",
              (mirrorX + (eyeX - mirrorX) * q).toFixed(1)
            );
            pulse1Ref.current.setAttribute(
              "cy",
              (hit1Y + (eye1Y - hit1Y) * q).toFixed(1)
            );
            pulse1Ref.current.setAttribute("fill", "#38bdf8");
          }
          pulse1Ref.current.setAttribute("opacity", "1");
        }

        if (pulse2Ref.current) {
          if (p < 0.5) {
            const q = p / 0.5;
            pulse2Ref.current.setAttribute(
              "cx",
              (objX + (mirrorX - objX) * q).toFixed(1)
            );
            pulse2Ref.current.setAttribute(
              "cy",
              (tipY + (hit2Y - tipY) * q).toFixed(1)
            );
            pulse2Ref.current.setAttribute("fill", "#facc15");
          } else {
            const q = (p - 0.5) / 0.5;
            pulse2Ref.current.setAttribute(
              "cx",
              (mirrorX + (eyeX - mirrorX) * q).toFixed(1)
            );
            pulse2Ref.current.setAttribute(
              "cy",
              (hit2Y + (eye2Y - hit2Y) * q).toFixed(1)
            );
            pulse2Ref.current.setAttribute("fill", "#38bdf8");
          }
          pulse2Ref.current.setAttribute("opacity", "1");
        }
      };

      render();
      gsap.to(sim, {
        t: 5,
        duration: 5,
        repeat: -1,
        ease: "none",
        onUpdate: render,
      });

      if (activeStep === 2) {
        gsap.fromTo(
          ".virtual-ext-ray",
          { opacity: 0.25 },
          {
            opacity: 0.95,
            duration: 0.85,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      }

      if (activeStep === 3) {
        // Animate opacity only so SVG coordinates stay strictly locked to the ray intersection!
        gsap.fromTo(
          ".virtual-image-group",
          { opacity: 0 },
          {
            opacity: 0.92,
            duration: 0.55,
            ease: "power2.out",
          }
        );
      }
    },
    {
      scope: stageRef,
      dependencies: [
        activeStep,
        objDist,
        eyeDist,
        objX,
        imgX,
        eyeX,
        hit1Y,
        hit2Y,
        eye1Y,
        eye2Y,
      ],
      revertOnUpdate: true,
    }
  );

  const current = IMAGE_STEPS[activeStep] ?? IMAGE_STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-image-formation-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: 4 scrolling steps */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-14 md:py-8">
        {IMAGE_STEPS.map((step, idx) => {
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
                "block w-full cursor-pointer rounded-2xl border border-l-4 px-4 py-3.5 text-left sm:px-5 sm:py-5 transition-all duration-300",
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
                  {step.badge} / {toBanglaDigits(IMAGE_STEPS.length)}
                </span>
                <span
                  className={cn(
                    "text-[11px] font-medium transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.stageLabel}
                </span>
              </div>

              <div
                className={cn(
                  "text-base font-bold leading-snug transition-colors duration-300",
                  "text-foreground"
                )}
              >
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

      {/* Right column: sticky GSAP candle + mirror + eye simulation */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Header */}
          <div className="mb-2 flex items-center justify-between gap-1.5 border-b border-slate-200 pb-2 sm:mb-3 sm:gap-2 sm:pb-3 dark:border-slate-800">
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                GSAP অ্যানিমেশন · প্রতিবিম্ব তৈরি · {current.badge}
              </div>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {current.title}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1" aria-label="অ্যানিমেশন ধাপ">
              {IMAGE_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  aria-label={`${s.badge}: ${s.title}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    idx === activeStep
                      ? "w-5 bg-accent"
                      : idx < activeStep
                        ? "w-2 bg-accent/50"
                        : "w-2 bg-slate-300 dark:bg-slate-700"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Dark SVG stage */}
          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg
              viewBox="0 0 470 218"
              className="w-full"
              role="img"
              aria-label="সমতল আয়নায় আলোর প্রতিফলনে প্রতিবিম্ব গঠন"
            >
              {/* Mirror line at x = 240 */}
              <rect
                x={mirrorX - 3}
                y="24"
                width="6"
                height="150"
                fill="#bae6fd"
                stroke="#0284c7"
                strokeWidth="1.5"
              />
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={i}
                  x1={mirrorX + 3}
                  y1={28 + i * 12}
                  x2={mirrorX + 10}
                  y2={35 + i * 12}
                  stroke="#64748b"
                  strokeWidth="1.4"
                />
              ))}
              <text
                x={mirrorX}
                y="16"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#7dd3fc"
              >
                সমতল আয়না
              </text>

              {/* Base line */}
              <line x1="20" y1="168" x2="450" y2="168" stroke="#334155" strokeWidth="1.4" />

              {/* Real Object (Candle) on left — flame center strictly at (objX, tipY) */}
              <rect x={objX - 6} y={tipY + 8} width="12" height={168 - (tipY + 8)} rx="2" fill="#f59e0b" />
              <path
                d={`M${objX},${tipY - 10} Q${objX + 7},${tipY + 1} ${objX},${tipY + 8} Q${objX - 7},${tipY + 1} ${objX},${tipY - 10} Z`}
                fill="#fde047"
              />
              <circle cx={objX} cy={tipY} r="2.2" fill="#f97316" />
              <text
                x={objX}
                y="184"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#fde047"
              >
                বস্তু ({toBanglaDigits(distMeters)} m)
              </text>

              {/* Human Eye (prominent from step 2 onward) */}
              <g
                opacity={activeStep >= 1 ? 1 : 0.35}
                style={{ transition: "opacity 280ms ease" }}
              >
                <path
                  d={`M${eyeX - 18},${eyeY} Q${eyeX},${eyeY - 14} ${eyeX + 18},${eyeY} Q${eyeX},${eyeY + 14} ${eyeX - 18},${eyeY} Z`}
                  fill="#ffffff"
                  stroke={activeStep === 1 || activeStep === 2 ? "#38bdf8" : "#94a3b8"}
                  strokeWidth={activeStep === 1 || activeStep === 2 ? "2.2" : "1.6"}
                />
                <circle cx={eyeX + 4} cy={eyeY} r="5.5" fill="#0284c7" />
                <text
                  x={eyeX}
                  y={eyeY - 18}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill={activeStep >= 1 ? "#7dd3fc" : "#64748b"}
                >
                  চোখ
                </text>
              </g>

              {/* Incident rays (Yellow — active in ALL steps) */}
              <line
                x1={objX}
                y1={tipY}
                x2={mirrorX}
                y2={hit1Y}
                stroke="#fde047"
                strokeWidth={activeStep === 0 ? "2.4" : "1.6"}
                opacity={activeStep === 0 ? 1 : 0.72}
              />
              <line
                x1={objX}
                y1={tipY}
                x2={mirrorX}
                y2={hit2Y}
                stroke="#fde047"
                strokeWidth={activeStep === 0 ? "2.4" : "1.6"}
                opacity={activeStep === 0 ? 1 : 0.72}
              />

              {/* Normal line & Reflected rays (Step 2+) */}
              {activeStep >= 1 && (
                <g>
                  <line
                    x1={mirrorX - 38}
                    y1={hit1Y}
                    x2={mirrorX}
                    y2={hit1Y}
                    stroke="#10b981"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                    opacity="0.75"
                  />
                  <line
                    x1={mirrorX}
                    y1={hit1Y}
                    x2={eyeX}
                    y2={eye1Y}
                    stroke="#38bdf8"
                    strokeWidth={activeStep === 1 ? "2.5" : "1.8"}
                    opacity={activeStep === 1 ? 1 : 0.85}
                  />
                  <line
                    x1={mirrorX}
                    y1={hit2Y}
                    x2={eyeX}
                    y2={eye2Y}
                    stroke="#38bdf8"
                    strokeWidth={activeStep === 1 ? "2.5" : "1.8"}
                    opacity={activeStep === 1 ? 1 : 0.85}
                  />
                </g>
              )}

              {/* Virtual Backward Extensions behind mirror (Step 3+) */}
              {activeStep >= 2 && (
                <g className="virtual-ext-ray">
                  <line
                    x1={mirrorX}
                    y1={hit1Y}
                    x2={imgX}
                    y2={tipY}
                    stroke="#7dd3fc"
                    strokeWidth={activeStep === 2 ? "2.1" : "1.5"}
                    strokeDasharray="4 4"
                  />
                  <line
                    x1={mirrorX}
                    y1={hit2Y}
                    x2={imgX}
                    y2={tipY}
                    stroke="#7dd3fc"
                    strokeWidth={activeStep === 2 ? "2.1" : "1.5"}
                    strokeDasharray="4 4"
                  />
                  <circle cx={imgX} cy={tipY} r="4.5" fill="#fde047" opacity="0.85" />
                  {activeStep === 2 && (
                    <text
                      x={imgX}
                      y={tipY - 12}
                      textAnchor="middle"
                      fontSize="9.2"
                      fontWeight="700"
                      fill="#7dd3fc"
                    >
                      পেছনে মিলন বিন্দু
                    </text>
                  )}
                </g>
              )}

              {/* Virtual Image Candle (Step 4) — flame center strictly at (imgX, tipY) */}
              {activeStep === 3 && (
                <g className="virtual-image-group">
                  <rect
                    x={imgX - 6}
                    y={tipY + 8}
                    width="12"
                    height={168 - (tipY + 8)}
                    rx="2"
                    fill="#38bdf8"
                    stroke="#bae6fd"
                    strokeDasharray="3 2"
                  />
                  <path
                    d={`M${imgX},${tipY - 10} Q${imgX + 7},${tipY + 1} ${imgX},${tipY + 8} Q${imgX - 7},${tipY + 1} ${imgX},${tipY - 10} Z`}
                    fill="#bae6fd"
                  />
                  <circle cx={imgX} cy={tipY} r="3" fill="#fde047" stroke="#0284c7" strokeWidth="1.2" />
                  {/* Equal distance guide arrows */}
                  <line
                    x1={objX}
                    y1="196"
                    x2={mirrorX - 3}
                    y2="196"
                    stroke="#fde047"
                    strokeWidth="1.4"
                    strokeDasharray="3 2"
                  />
                  <line
                    x1={mirrorX + 3}
                    y1="196"
                    x2={imgX}
                    y2="196"
                    stroke="#7dd3fc"
                    strokeWidth="1.4"
                    strokeDasharray="3 2"
                  />
                  <text
                    x={imgX}
                    y="184"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="#7dd3fc"
                  >
                    প্রতিবিম্ব ({toBanglaDigits(distMeters)} m)
                  </text>
                </g>
              )}

              {/* Animated light pulses */}
              <circle
                ref={pulse1Ref}
                cx={objX}
                cy={tipY}
                r="4.5"
                fill="#facc15"
                stroke="#ffffff"
                strokeWidth="1"
              />
              <circle
                ref={pulse2Ref}
                cx={objX}
                cy={tipY}
                r="4.5"
                fill="#facc15"
                stroke="#ffffff"
                strokeWidth="1"
              />

              <text
                x="235"
                y="211"
                textAnchor="middle"
                fontSize="9.8"
                fontWeight="700"
                fill={activeStep === 3 ? "#4ade80" : "#94a3b8"}
              >
                {activeStep === 0 && "ধাপ ১: মোমবাতি থেকে আলো বের হয়ে আয়নায় পড়ছে →"}
                {activeStep === 1 && "ধাপ ২: আয়নায় প্রতিফলিত হয়ে আলো চোখে প্রবেশ করছে →"}
                {activeStep === 2 && "ধাপ ৩: চোখ রশ্মিগুলোকে পেছনে সোজা ডটেড রেখায় বাড়াচ্ছে →"}
                {activeStep === 3 &&
                  `ধাপ ৪: বস্তু ও প্রতিবিম্ব সমান দূরত্বে (${toBanglaDigits(distMeters)} m) গঠিত হয়েছে ✓`}
              </text>
            </svg>
          </div>

          {/* Interactive sliders */}
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 px-3 py-2 dark:border-amber-900/40 dark:bg-amber-950/20">
              <div className="mb-1 flex justify-between text-xs font-bold text-amber-900 dark:text-amber-200">
                <span>মোমবাতির দূরত্ব</span>
                <span>{toBanglaDigits(distMeters)} m</span>
              </div>
              <input
                type="range"
                min={65}
                max={155}
                step={5}
                value={objDist}
                onChange={(e) => setObjDist(Number(e.target.value))}
                aria-label="মোমবাতির দূরত্ব পরিবর্তন"
                className="w-full accent-amber-600"
              />
            </div>

            <div className="rounded-xl border border-cyan-200 bg-cyan-50/50 px-3 py-2 dark:border-cyan-900/40 dark:bg-cyan-950/20">
              <div className="mb-1 flex justify-between text-xs font-bold text-cyan-900 dark:text-cyan-200">
                <span>চোখের দূরত্ব</span>
                <span>{toBanglaDigits((eyeDist / 35).toFixed(1))} m</span>
              </div>
              <input
                type="range"
                min={75}
                max={195}
                step={5}
                value={eyeDist}
                onChange={(e) => setEyeDist(Number(e.target.value))}
                aria-label="চোখের দূরত্ব পরিবর্তন"
                className="w-full accent-cyan-600"
              />
            </div>
          </div>

          {/* Caption */}
          <div className="mt-3 hidden rounded-lg bg-slate-50 px-3 py-2 text-xs sm:block font-medium text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
            {current.caption}
          </div>
        </div>
      </div>
    </div>
  );
}
