"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface SpectrumStep {
  id: number;
  badge: string;
  stageLabel: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const SPECTRUM_STEPS: SpectrumStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    stageLabel: "দৃশ্যমান সীমা",
    title: "আমরা কি সব আলো দেখতে পাই?",
    body: (
      <>
        আমরা যেমন সব শব্দ শুনতে পাই না, ঠিক তেমনি প্রকৃতিতে ছড়িয়ে থাকা{" "}
        <strong>সব ধরনের আলোও আমাদের চোখ দেখতে পায় না!</strong> আলোর ফোটন
        কণাগুলো এগিয়ে যাওয়ার সময় বিভিন্ন মাপের ঢেউ বা{" "}
        <strong>তরঙ্গদৈর্ঘ্য (ন্যানোমিটার, nm)</strong> তৈরি করে — আর আমাদের
        চোখ কেবল মাঝারি মাপের একটি ছোট্ট সীমাই চিনতে পারে!
      </>
    ),
    caption: "অতি বড় বা অতি ছোট তরঙ্গের আলো আমাদের চোখে ধরা পড়ে না — শুধু মাঝারি সীমাটাই দেখা যায়।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    stageLabel: "বেনীআসহকলা",
    title: "সাদা আলোর ভেতরে লুকানো ৭টি রঙ (৪০০–৭০০ nm)",
    body: (
      <>
        আমাদের চোখ কেবল <strong>৪০০ nm থেকে ৭০০ nm</strong> তরঙ্গদৈর্ঘ্যের
        আলোকেই দেখতে পায় — একে বলে <strong>দৃশ্যমান আলো</strong>। সূর্য বা
        টিউবলাইটের সাদা আলোর ভেতরে আসলে মিলেমিশে থাকে <strong>৭টি রঙ</strong>{" "}
        (&ldquo;বেনীআসহকলা&rdquo;)। কাচের <strong>প্রিজম</strong> বা বৃষ্টির
        পর <strong>রংধনুতে</strong> এই ৭টি রঙ আলাদা হয়ে ধরা পড়ে!
      </>
    ),
    caption: "প্রিজমের ভেতর দিয়ে গেলে সাদা আলো ভেঙে ৭টি রঙের রংধনু তৈরি করে।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    stageLabel: "বেগুনি বনাম লাল",
    title: "ট্রাফিক লাইট ও বিপদ সংকেত লাল কেন?",
    body: (
      <>
        এই ৭ রঙের মধ্যে <strong>বেগুনি আলোর তরঙ্গ সবচেয়ে ছোট ও ঘন</strong>{" "}
        (~৪০০ nm), আর <strong>লাল আলোর তরঙ্গ সবচেয়ে লম্বা</strong> (~৭০০ nm)।
        লাল আলোর তরঙ্গ লম্বা হওয়ায় তা ধোঁয়া, ধুলো বা কুয়াশায় সহজে আটকে যায় না —
        তাই রাস্তার বিপদ সংকেত ও <strong>ট্রাফিক লাইটে লাল রঙ</strong> ব্যবহার
        করা হয়!
      </>
    ),
    caption: "ঘন বেগুনি আলো কুয়াশায় ছিটকে যায়, কিন্তু লম্বা লাল তরঙ্গ সোজা এগিয়ে চোখে পৌঁছায়।",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    stageLabel: "রঙের বিজ্ঞান",
    title: "পাতা সবুজ, কাগজ সাদা ও কাপড় কালো দেখায় কেন?",
    body: (
      <>
        সাদা আলোর ৭টি রঙ একটি <strong>সবুজ পাতায়</strong> পড়লে সেটি বাকি ৬টি
        রঙ শুষে নেয় এবং শুধু <strong>সবুজ আলোটি ফিরিয়ে চোখে পাঠায়</strong>।{" "}
        <strong>সাদা কাগজ</strong> ৭টি রঙই ফিরিয়ে দেয় বলে সাদা দেখায়, আর{" "}
        <strong>কালো কাপড়</strong> প্রায় সবগুলো রঙ শুষে নেয় বলে কালো দেখায় ও
        রোদে তাড়াতাড়ি <strong>গরম হয়ে যায়</strong>!
      </>
    ),
    caption: "বস্তু যে রঙটি ফিরিয়ে দিয়ে চোখে পাঠায়, আমরা তাকে সেই রঙেই দেখি।",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    stageLabel: "বড় তরঙ্গ (অদৃশ্য)",
    title: "দৃশ্যমান আলোর চেয়ে বড় তরঙ্গের অদৃশ্য আলো",
    body: (
      <div className="space-y-1.5">
        <div>
          <strong>অবলোহিত (Infrared):</strong> টিভি বা এসির রিমোটের অদৃশ্য বাতি
          (মোবাইল ক্যামেরায় দেখা যায়!) ও শরীরের তাপ —{" "}
          <em>সাপ অন্ধকারেও এই তাপ টের পায়।</em>
        </div>
        <div>
          <strong>মাইক্রোওয়েভ:</strong> ওভেনে খুব কম সময়ে খাবার গরম করতে।
        </div>
        <div>
          <strong>রেডিও তরঙ্গ:</strong> মোবাইল ফোন, Wi-Fi, এফএম রেডিও ও টিভির
          ছবি পৌঁছে দিতে।
        </div>
      </div>
    ),
    caption: "৭০০ nm-এর চেয়ে বড় তরঙ্গ চোখে দেখা যায় না, তবে প্রতিদিন রিমোট, ওভেন ও Wi-Fi-এ কাজে লাগে।",
  },
  {
    id: 5,
    badge: "ধাপ ৬",
    stageLabel: "ছোট তরঙ্গ (অদৃশ্য)",
    title: "ছোট তরঙ্গ ও বেশি শক্তির অদৃশ্য আলো",
    body: (
      <div className="space-y-1.5">
        <div>
          <strong>অতিবেগুনি (UV):</strong> ত্বকে ভিটামিন-ডি তৈরি করে (
          <em>মৌমাছি UV দেখতে পায়!</em>), তবে অতিরিক্ত রোদ ক্ষতিকর।
        </div>
        <div>
          <strong>এক্স-রে (X-ray):</strong> মাংস ভেদ করে যায় কিন্তু শক্ত হাড়
          ভেদ করতে পারে না — তাই হাসপাতালে <strong>ভাঙা হাড়ের ছবি</strong> তোলা
          হয়।
        </div>
        <div>
          <strong>গামা রশ্মি (Gamma):</strong> সবচেয়ে শক্তিশালী — চিকিৎসায়
          ক্যান্সারের জীবাণু ধ্বংস করতে কাজে লাগে।
        </div>
      </div>
    ),
    caption: "৪০০ nm-এর চেয়ে ছোট তরঙ্গগুলোর শক্তি অনেক বেশি — হাড়ের ছবি ও ক্যান্সার চিকিৎসায় ব্যবহৃত হয়।",
  },
  {
    id: 6,
    badge: "ধাপ ৭",
    stageLabel: "পুরো স্কেল",
    title: "এক নজরে পুরো আলোর জগৎ",
    body: (
      <>
        বাম থেকে ডানে সাজালে: <strong>রেডিও → মাইক্রোওয়েভ → ইনফ্রারেড →</strong>{" "}
        <strong>দৃশ্যমান (৪০০–৭০০ nm)</strong>{" "}
        <strong>→ UV → এক্স-রে → গামা রশ্মি</strong>। বিশাল এই আলোর পরিবারের
        ভেতর আমাদের চোখ কেবল মাঝের ওই ছোট্ট <strong>রঙিন ফালিটুকুই</strong>{" "}
        দেখতে পায়!
      </>
    ),
    caption: "পুরো তড়িৎ-চৌম্বকীয় বর্ণালির মাত্র ছোট্ট একটি অংশ (৪০০–৭০০ nm) আমাদের চোখে দৃশ্যমান।",
  },
];

const RAINBOW_RAYS = [
  { color: "#ef4444", y2: 68, label: "লাল (~৭০০ nm)" },
  { color: "#f97316", y2: 80, label: "কমলা" },
  { color: "#eab308", y2: 92, label: "হলুদ" },
  { color: "#22c55e", y2: 104, label: "সবুজ" },
  { color: "#0ea5e9", y2: 116, label: "আসমানি" },
  { color: "#3b82f6", y2: 128, label: "নীল" },
  { color: "#8b5cf6", y2: 140, label: "বেগুনি (~৪০০ nm)" },
];

function buildSinePath(
  xStart: number,
  xEnd: number,
  yCenter: number,
  amp: number,
  cycles: number
) {
  const pts: string[] = [];
  const steps = 90;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = xStart + (xEnd - xStart) * t;
    const y = yCenter - Math.sin(t * Math.PI * 2 * cycles) * amp;
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

export function LightSpectrumScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState(0);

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

  useGSAP(
    () => {
      if (!stageRef.current) return;

      if (activeStep === 0) {
        gsap.to(".vis-wave-pulse", {
          opacity: 1,
          strokeWidth: 4,
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".wave-shift-slow", {
          x: -24,
          duration: 2.4,
          repeat: -1,
          ease: "none",
        });
      }

      if (activeStep === 1) {
        gsap.fromTo(
          ".prism-white-ray",
          { strokeDashoffset: 180 },
          { strokeDashoffset: 0, duration: 0.8, ease: "power2.out" }
        );
        gsap.fromTo(
          ".rainbow-ray",
          { strokeDashoffset: 220, opacity: 0.3 },
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            delay: 0.35,
            ease: "power2.out",
          }
        );
      }

      if (activeStep === 2) {
        gsap.to(".fog-scatter", {
          x: -10,
          y: -14,
          opacity: 0,
          duration: 1.1,
          stagger: 0.25,
          repeat: -1,
          ease: "power1.out",
        });
        gsap.fromTo(
          ".red-pass-dot",
          { x: 0, opacity: 1 },
          {
            x: 344,
            opacity: 0.9,
            duration: 1.8,
            repeat: -1,
            ease: "none",
          }
        );
      }

      if (activeStep === 3) {
        gsap.fromTo(
          ".color-bounce-green",
          { y: 0, opacity: 1 },
          { y: -28, opacity: 0.2, duration: 1.1, repeat: -1, ease: "power1.out" }
        );
        gsap.fromTo(
          ".color-bounce-white",
          { y: 0, opacity: 1 },
          {
            y: -28,
            opacity: 0.2,
            duration: 1.1,
            stagger: 0.14,
            repeat: -1,
            ease: "power1.out",
          }
        );
        gsap.to(".black-heat-glow", {
          opacity: 0.8,
          scale: 1.12,
          duration: 0.85,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "center center",
        });
      }

      if (activeStep === 4) {
        gsap.to(".ir-wave-slide", {
          x: -44,
          duration: 2.2,
          repeat: -1,
          ease: "none",
        });
        gsap.fromTo(
          ".ir-pulse-dot",
          { opacity: 0.35, scale: 0.9 },
          {
            opacity: 1,
            scale: 1.25,
            duration: 0.85,
            stagger: 0.2,
            repeat: -1,
            yoyo: true,
            transformOrigin: "center center",
          }
        );
      }

      if (activeStep === 5) {
        gsap.to(".uv-wave-slide", {
          x: -28,
          duration: 0.95,
          repeat: -1,
          ease: "none",
        });
        gsap.to(".high-energy-badge", {
          scale: 1.06,
          duration: 0.65,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "center center",
        });
      }

      if (activeStep === 6) {
        gsap.to(".visible-window-glow", {
          strokeWidth: 3.5,
          opacity: 1,
          duration: 0.95,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = SPECTRUM_STEPS[activeStep] ?? SPECTRUM_STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-spectrum-scroll-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-start md:gap-8"
    >
      {/* Left column: scrolling steps */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {SPECTRUM_STEPS.map((step, idx) => {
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
              <div className="mb-2 flex items-center justify-between gap-2">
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
                  {step.badge} / {toBanglaDigits(SPECTRUM_STEPS.length)}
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
                  "mt-2 text-sm leading-relaxed transition-colors duration-300",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {step.body}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right column: sticky GSAP animation stage */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-3 py-2 sm:px-4 sm:py-3 dark:border-slate-800">
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                লাইভ স্ক্রল অ্যানিমেশন · {current.badge}
              </div>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {current.title}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1" aria-label="অ্যানিমেশন ধাপ">
              {SPECTRUM_STEPS.map((s, idx) => (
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
          <div className="bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg
              viewBox="0 0 470 220"
              className="w-full"
              role="img"
              aria-label={current.title}
            >
              {/* STEP 1: Three wave scales vs Human Eye */}
              {activeStep === 0 && (
                <g>
                  {/* Very long wave (invisible) */}
                  <g className="wave-shift-slow">
                    <path
                      d={buildSinePath(24, 340, 48, 12, 2.2)}
                      fill="none"
                      stroke="#64748b"
                      strokeWidth="2.4"
                    />
                  </g>
                  <rect x="336" y="32" width="114" height="32" rx="8" fill="#1e293b" stroke="#475569" />
                  <text x="393" y="52" textAnchor="middle" fontSize="10" fontWeight="700" fill="#f87171">
                    খুব বড় · অদৃশ্য ✗
                  </text>

                  {/* Medium wave (visible) */}
                  <rect x="18" y="84" width="308" height="52" rx="10" fill="#10b981" opacity="0.1" stroke="#10b981" strokeDasharray="4 3" />
                  <path
                    className="vis-wave-pulse"
                    d={buildSinePath(28, 316, 110, 15, 5.5)}
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="2.8"
                  />
                  <rect x="336" y="94" width="114" height="32" rx="8" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" />
                  <text x="393" y="114" textAnchor="middle" fontSize="10" fontWeight="800" fill="#6ee7b7">
                    চোখ দেখতে পায় ✓
                  </text>

                  {/* Very short wave (invisible) */}
                  <path
                    d={buildSinePath(24, 320, 172, 12, 16)}
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="2.2"
                  />
                  <rect x="336" y="156" width="114" height="32" rx="8" fill="#1e293b" stroke="#475569" />
                  <text x="393" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="#f87171">
                    খুব ছোট · অদৃশ্য ✗
                  </text>

                  <text x="172" y="210" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#94a3b8">
                    আমাদের চোখ কেবল ৪০০ nm – ৭০০ nm তরঙ্গদৈর্ঘ্যের আলোই চিনতে পারে
                  </text>
                </g>
              )}

              {/* STEP 2: White light entering prism and splitting into 7 rainbow colors */}
              {activeStep === 1 && (
                <g>
                  {/* White beam */}
                  <line
                    className="prism-white-ray"
                    x1="20"
                    y1="112"
                    x2="165"
                    y2="104"
                    stroke="#f8fafc"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray="180"
                  />
                  <text x="80" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#f1f5f9">
                    সাদা আলো
                  </text>

                  {/* 7 Rainbow rays exiting prism */}
                  {RAINBOW_RAYS.map((ray) => (
                    <g key={ray.color}>
                      <line
                        className="rainbow-ray"
                        x1="212"
                        y1="104"
                        x2="365"
                        y2={ray.y2}
                        stroke={ray.color}
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray="220"
                      />
                      <text
                        x="373"
                        y={ray.y2 + 3.5}
                        fontSize="9.5"
                        fontWeight="700"
                        fill={ray.color}
                      >
                        {ray.label}
                      </text>
                    </g>
                  ))}

                  {/* Glass Prism Triangle */}
                  <polygon
                    points="186,44 128,164 244,164"
                    fill="#38bdf8"
                    fillOpacity="0.18"
                    stroke="#bae6fd"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <text x="186" y="182" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#7dd3fc">
                    কাচের প্রিজম
                  </text>

                  <text x="235" y="208" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#e2e8f0">
                    বেনীআসহকলা — সাদা আলোর ভেতরে এই ৭টি রঙ মিলেমিশে থাকে!
                  </text>
                </g>
              )}

              {/* STEP 3: Violet scatters in fog vs Red travels through fog */}
              {activeStep === 2 && (
                <g>
                  {/* Fog / dust particles band in middle */}
                  <rect x="200" y="28" width="90" height="156" rx="12" fill="#475569" opacity="0.22" />
                  <text x="245" y="45" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#cbd5e1">
                    কুয়াশা / ধোঁয়া
                  </text>
                  {[
                    [218, 68], [248, 86], [272, 64], [228, 128], [258, 146], [238, 110],
                  ].map(([cx, cy], i) => (
                    <circle key={i} cx={cx} cy={cy} r="5" fill="#94a3b8" opacity="0.45" />
                  ))}

                  {/* Violet wave (short, gets scattered) */}
                  <path
                    d={buildSinePath(36, 212, 82, 11, 10)}
                    fill="none"
                    stroke="#a78bfa"
                    strokeWidth="2.6"
                  />
                  <text x="115" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fill="#c4b5fd">
                    বেগুনি (~৪০০ nm) · ছোট তরঙ্গ
                  </text>
                  {/* Scattered violet dots */}
                  {[0, 1, 2].map((i) => (
                    <circle
                      key={i}
                      className="fog-scatter"
                      cx={218 + i * 10}
                      cy={82}
                      r="4.5"
                      fill="#a78bfa"
                    />
                  ))}
                  <text x="366" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fill="#94a3b8">
                    কুয়াশায় আটকে যায় ✗
                  </text>

                  {/* Red wave (long, passes straight through) */}
                  <path
                    d={buildSinePath(36, 382, 148, 12, 4.5)}
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="3.2"
                  />
                  <circle
                    className="red-pass-dot"
                    cx="36"
                    cy="148"
                    r="5.5"
                    fill="#fca5a5"
                    stroke="#ef4444"
                    strokeWidth="2"
                  />
                  <text x="115" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fca5a5">
                    লাল (~৭০০ nm) · লম্বা তরঙ্গ
                  </text>
                  <circle cx="408" cy="148" r="16" fill="#dc2626" stroke="#fca5a5" strokeWidth="2" />
                  <text x="408" y="152" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">
                    সিগন্যাল
                  </text>

                  <text x="235" y="208" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fca5a5">
                    লাল আলো কুয়াশা পেরিয়ে দূরে পৌঁছায় — তাই ট্রাফিক সিগন্যাল লাল!
                  </text>
                </g>
              )}

              {/* STEP 4: Green leaf, White paper, Black cloth */}
              {activeStep === 3 && (
                <g>
                  {/* Green Leaf */}
                  <rect x="24" y="96" width="124" height="58" rx="12" fill="#16a34a" stroke="#86efac" strokeWidth="2" />
                  <text x="86" y="122" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff">
                    সবুজ পাতা
                  </text>
                  <text x="86" y="140" textAnchor="middle" fontSize="9.5" fill="#dcfce7">
                    ৬ রঙ শোষণ · সবুজ ফেরে
                  </text>
                  <line x1="68" y1="36" x2="68" y2="92" stroke="#f8fafc" strokeWidth="2.5" strokeDasharray="3 3" />
                  <circle className="color-bounce-green" cx="106" cy="92" r="6" fill="#4ade80" stroke="#ffffff" strokeWidth="1.2" />
                  <text x="106" y="54" textAnchor="middle" fontSize="9" fontWeight="700" fill="#86efac">
                    সবুজ ↑
                  </text>

                  {/* White Paper */}
                  <rect x="173" y="96" width="124" height="58" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
                  <text x="235" y="122" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">
                    সাদা কাগজ
                  </text>
                  <text x="235" y="140" textAnchor="middle" fontSize="9.5" fill="#475569">
                    ৭টি রঙই ফিরে যায়
                  </text>
                  <line x1="210" y1="36" x2="210" y2="92" stroke="#f8fafc" strokeWidth="2.5" strokeDasharray="3 3" />
                  {["#ef4444", "#22c55e", "#3b82f6"].map((c, i) => (
                    <circle
                      key={c}
                      className="color-bounce-white"
                      cx={236 + i * 16}
                      cy={92}
                      r="4.5"
                      fill={c}
                    />
                  ))}
                  <text x="252" y="54" textAnchor="middle" fontSize="9" fontWeight="700" fill="#e2e8f0">
                    সব রঙ ↑
                  </text>

                  {/* Black Cloth */}
                  <circle className="black-heat-glow" cx="384" cy="125" r="56" fill="#f97316" opacity="0.16" />
                  <rect x="322" y="96" width="124" height="58" rx="12" fill="#0f172a" stroke="#f97316" strokeWidth="2" />
                  <text x="384" y="122" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#f8fafc">
                    কালো কাপড়
                  </text>
                  <text x="384" y="140" textAnchor="middle" fontSize="9.5" fill="#fdba74">
                    সব রঙ শোষণ → গরম ↑
                  </text>
                  <line x1="384" y1="36" x2="384" y2="92" stroke="#f8fafc" strokeWidth="2.5" strokeDasharray="3 3" />

                  <text x="235" y="198" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#cbd5e1">
                    যে বস্তু সব আলো শুষে নেয়, সেটি কালো দেখায় ও রোদে দ্রুত গরম হয়!
                  </text>
                </g>
              )}

              {/* STEP 5: Longer invisible waves (IR, Microwave, Radio) */}
              {activeStep === 4 && (
                <g>
                  <defs>
                    <clipPath id="ir-clip">
                      <rect x="20" y="20" width="430" height="56" />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#ir-clip)">
                    <g className="ir-wave-slide">
                      <path
                        d={buildSinePath(16, 520, 48, 16, 5)}
                        fill="none"
                        stroke="#fb923c"
                        strokeWidth="3"
                      />
                    </g>
                  </g>
                  <text x="235" y="24" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fdba74">
                    দৃশ্যমান আলোর চেয়ে লম্বা তরঙ্গ (&gt; ৭০০ nm) · খালি চোখে অদৃশ্য
                  </text>

                  {[
                    { x: 24, title: "ইনফ্রারেড (IR)", desc: "টিভি রিমোট", extra: "ও শরীরের তাপ", stroke: "#f97316", dot: "#fb923c" },
                    { x: 173, title: "মাইক্রোওয়েভ", desc: "ওভেনে দ্রুত", extra: "খাবার গরম করা", stroke: "#f59e0b", dot: "#fbbf24" },
                    { x: 322, title: "রেডিও তরঙ্গ", desc: "মোবাইল, Wi-Fi", extra: "রেডিও ও টিভি", stroke: "#38bdf8", dot: "#7dd3fc" },
                  ].map((item) => (
                    <g key={item.title}>
                      <rect x={item.x} y="92" width="124" height="82" rx="12" fill="#0f172a" stroke={item.stroke} strokeWidth="1.8" />
                      <circle className="ir-pulse-dot" cx={item.x + 62} cy="112" r="6" fill={item.dot} />
                      <text x={item.x + 62} y="135" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#f8fafc">
                        {item.title}
                      </text>
                      <text x={item.x + 62} y="151" textAnchor="middle" fontSize="9.5" fill="#cbd5e1">
                        {item.desc}
                      </text>
                      <text x={item.x + 62} y="164" textAnchor="middle" fontSize="9.5" fill="#94a3b8">
                        {item.extra}
                      </text>
                    </g>
                  ))}

                  <text x="235" y="204" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#7dd3fc">
                    চোখ দেখে না, কিন্তু প্রতিদিন রিমোট, ওভেন ও ইন্টারনেটে ব্যবহার হচ্ছে!
                  </text>
                </g>
              )}

              {/* STEP 6: Shorter high-energy invisible waves (UV, X-ray, Gamma) */}
              {activeStep === 5 && (
                <g>
                  <defs>
                    <clipPath id="uv-clip">
                      <rect x="20" y="20" width="430" height="56" />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#uv-clip)">
                    <g className="uv-wave-slide">
                      <path
                        d={buildSinePath(16, 520, 48, 16, 20)}
                        fill="none"
                        stroke="#c084fc"
                        strokeWidth="2.8"
                      />
                    </g>
                  </g>
                  <text x="235" y="24" textAnchor="middle" fontSize="10" fontWeight="700" fill="#e9d5ff">
                    দৃশ্যমান আলোর চেয়ে ছোট ও ঘন তরঙ্গ (&lt; ৪০০ nm) · অনেক বেশি শক্তি!
                  </text>

                  {[
                    { x: 24, title: "অতিবেগুনি (UV)", desc: "ত্বকে ভিটামিন-ডি", extra: "মৌমাছি দেখতে পায়", stroke: "#a855f7" },
                    { x: 173, title: "এক্স-রে (X-ray)", desc: "মাংস ভেদ করে", extra: "ভাঙা হাড়ের ছবি", stroke: "#38bdf8" },
                    { x: 322, title: "গামা রশ্মি", desc: "সবচেয়ে শক্তিশালী", extra: "ক্যান্সার চিকিৎসা", stroke: "#f43f5e" },
                  ].map((item) => (
                    <g key={item.title} className="high-energy-badge">
                      <rect x={item.x} y="92" width="124" height="82" rx="12" fill="#0f172a" stroke={item.stroke} strokeWidth="1.8" />
                      <text x={item.x + 62} y="122" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#f8fafc">
                        {item.title}
                      </text>
                      <text x={item.x + 62} y="142" textAnchor="middle" fontSize="9.5" fill="#cbd5e1">
                        {item.desc}
                      </text>
                      <text x={item.x + 62} y="158" textAnchor="middle" fontSize="9.5" fill="#fde68a">
                        {item.extra}
                      </text>
                    </g>
                  ))}

                  <text x="235" y="204" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#f9a8d4">
                    তরঙ্গ যত ছোট ও ঘন হয়, তার শক্তি ততই বেশি হয়!
                  </text>
                </g>
              )}

              {/* STEP 7: Full electromagnetic spectrum overview */}
              {activeStep === 6 && (
                <g>
                  <defs>
                    <linearGradient id="visibleBandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ef4444" />
                      <stop offset="18%" stopColor="#f97316" />
                      <stop offset="35%" stopColor="#eab308" />
                      <stop offset="52%" stopColor="#22c55e" />
                      <stop offset="68%" stopColor="#0ea5e9" />
                      <stop offset="84%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>

                  <text x="235" y="28" textAnchor="middle" fontSize="11" fontWeight="800" fill="#f8fafc">
                    সম্পূর্ণ তড়িৎ-চৌম্বকীয় বর্ণালি (Electromagnetic Spectrum)
                  </text>

                  {/* Continuous wave shrinking left->right */}
                  <path
                    d="M24,62 Q48,40 72,62 T120,62 Q136,40 152,62 T184,62 Q196,42 208,62 T232,62 Q240,44 248,62 T264,62 Q270,44 276,62 T288,62 T300,62 T312,62 Q316,42 320,62 T328,62 T336,62 T344,62 T352,62 T360,62 T368,62 T376,62 T384,62 T392,62 T400,62 T408,62 T416,62 T424,62 T432,62 T440,62"
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="2.2"
                  />

                  {/* Spectrum blocks */}
                  <rect x="20" y="96" width="66" height="44" rx="6" fill="#1e293b" stroke="#475569" />
                  <text x="53" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#cbd5e1">রেডিও</text>

                  <rect x="90" y="96" width="54" height="44" rx="6" fill="#1e293b" stroke="#475569" />
                  <text x="117" y="122" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#cbd5e1">মাইক্রো</text>

                  <rect x="148" y="96" width="56" height="44" rx="6" fill="#1e293b" stroke="#f97316" />
                  <text x="176" y="122" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fdba74">ইনফ্রারেড</text>

                  {/* Visible highlight band */}
                  <rect x="208" y="92" width="76" height="52" rx="8" fill="url(#visibleBandGrad)" />
                  <rect
                    className="visible-window-glow"
                    x="206"
                    y="90"
                    width="80"
                    height="56"
                    rx="9"
                    fill="none"
                    stroke="#fde047"
                    strokeWidth="2.2"
                    opacity="0.7"
                  />
                  <text x="246" y="164" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fde047">
                    ৪০০–৭০০ nm
                  </text>
                  <text x="246" y="178" textAnchor="middle" fontSize="9" fontWeight="700" fill="#6ee7b7">
                    শুধু এইটুকু দেখি ✓
                  </text>

                  <rect x="288" y="96" width="46" height="44" rx="6" fill="#1e293b" stroke="#a855f7" />
                  <text x="311" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#d8b4fe">UV</text>

                  <rect x="338" y="96" width="54" height="44" rx="6" fill="#1e293b" stroke="#38bdf8" />
                  <text x="365" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7dd3fc">এক্স-রে</text>

                  <rect x="396" y="96" width="54" height="44" rx="6" fill="#1e293b" stroke="#f43f5e" />
                  <text x="423" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fda4af">গামা</text>

                  <text x="64" y="166" textAnchor="middle" fontSize="9" fill="#94a3b8">← বড় তরঙ্গ, কম শক্তি</text>
                  <text x="392" y="166" textAnchor="middle" fontSize="9" fill="#94a3b8">ছোট তরঙ্গ, বেশি শক্তি →</text>

                  <text x="235" y="206" textAnchor="middle" fontSize="10" fontWeight="700" fill="#cbd5e1">
                    আমাদের চোখ পুরো আলোর জগতের খুব ছোট্ট একটি অংশই কেবল দেখতে পায়!
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Caption */}
          <div className="hidden border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs sm:block font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            {current.caption}
          </div>
        </div>
      </div>
    </div>
  );
}
