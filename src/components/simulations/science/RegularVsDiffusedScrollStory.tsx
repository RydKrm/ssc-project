"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface RdStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const RD_STEPS: RdStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "মসৃণ তল · নিয়মিত",
    title: "নিয়মিত প্রতিফলন (Regular Reflection)",
    body: (
      <>
        একগুচ্ছ <strong>সমান্তরাল আলোকরশ্মি</strong> মসৃণ ও চকচকে তলে (যেমন
        আয়না বা শান্ত পুকুরের পানি) পড়লে প্রতিটি বিন্দুর{" "}
        <strong>অভিলম্বগুলো সমান্তরাল</strong> থাকে — ফলে সব রশ্মি একই কোণে
        প্রতিফলিত হয়ে <strong>সমান্তরালভাবেই</strong> নির্দিষ্ট দিকে ফিরে যায়!
      </>
    ),
    caption: "মসৃণ তলে সমান্তরাল রশ্মিগুলো প্রতিফলনের পরও সমান্তরালই থাকে ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "স্পষ্ট ছবি ও কম শোষণ",
    title: "মসৃণ তলে স্পষ্ট প্রতিবিম্ব দেখা যায় কেন?",
    body: (
      <>
        সমতল পৃষ্ঠ হওয়ায় ফোটনগুলো <strong>মাত্র ১ বার</strong> ধাক্কা খেয়েই
        বেরিয়ে আসে (খাঁজে আটকে শোষণ কম হয়) এবং সব রশ্মি একসাথে একদিকে চোখে
        পৌঁছায় — তাই আয়না বা স্থির পানিতে <strong>পরিষ্কার প্রতিবিম্ব</strong>{" "}
        দেখা যায়!
      </>
    ),
    caption: "মাত্র ১ বার ধাক্কা + সব রশ্মি একদিকে → উজ্জ্বল ও স্পষ্ট প্রতিবিম্ব ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "অমসৃণ তল · ব্যাপ্ত",
    title: "ব্যাপ্ত বা অনিয়মিত প্রতিফলন (Diffused Reflection)",
    body: (
      <>
        সাদা কাগজ বা দেয়ালের মতো অমসৃণ তলে অণুবীক্ষণের নিচে অসংখ্য{" "}
        <strong>উঁচু-নিচু খাঁজ</strong> থাকে! তাই প্রতিটি বিন্দুতে অভিলম্ব
        আলাদা দিকে থাকে — ফলে প্রতিফলনের পর রশ্মিগুলো সমান্তরাল না থেকে{" "}
        <strong>চারদিকে ছড়িয়ে পড়ে!</strong>{" "}
        <em>(তবে প্রতিটি বিন্দু ∠i = ∠r ঠিকই মেনে চলে।)</em>
      </>
    ),
    caption: "অমসৃণ তলে প্রতিটি খাঁজ ∠i = ∠r মেনে চললেও রশ্মিগুলো চারদিকে ছিটকে যায়!",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "দৈনন্দিন আশীর্বাদ",
    title: "ব্যাপ্ত প্রতিফলন আমাদের জন্য আশীর্বাদ কেন?",
    body: (
      <>
        খাঁজের ভেতর একাধিক ধাক্কায় কিছু ফোটন শোষিত হয় ও বাকি আলো{" "}
        <strong>চারদিকে ছড়িয়ে পড়ে</strong> বলেই ঘরের এক কোণে একটি বাল্ব
        জ্বালালে <strong>পুরো ঘর আলোকিত হয়</strong> এবং আমরা যেকোনো দিক থেকেই
        বই, খাতা ও দেয়াল পরিষ্কার দেখতে পাই!
      </>
    ),
    caption: "বইয়ের পাতা ও সিনেমার পর্দা অমসৃণ রাখা হয় যাতে সব কোণ থেকেই দেখা যায় ✓",
  },
];

export function RegularVsDiffusedScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);

  const isDiffused = activeStep >= 2;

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

  const regularRays = [
    { sx: 50, sy: 62, hx: 145, hy: 156, ex: 240, ey: 62 },
    { sx: 115, sy: 62, hx: 210, hy: 156, ex: 305, ey: 62 },
    { sx: 180, sy: 62, hx: 275, hy: 156, ex: 370, ey: 62 },
    { sx: 245, sy: 62, hx: 340, hy: 156, ex: 435, ey: 62 },
  ];

  const diffusedRays = [
    { sx: 58, sy: 48, hx: 132, hy: 148, ex: 84, ey: 52 },
    { sx: 132, sy: 48, hx: 206, hy: 158, ex: 266, ey: 44 },
    { sx: 206, sy: 48, hx: 280, hy: 144, ex: 392, ey: 62 },
    { sx: 280, sy: 48, hx: 354, hy: 160, ex: 432, ey: 108 },
  ];

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };
      const rays = isDiffused ? diffusedRays : regularRays;
      const dots =
        stageRef.current?.querySelectorAll<SVGCircleElement>(".rd-story-dot") ??
        [];

      const render = () => {
        dots.forEach((el, i) => {
          const r = rays[i];
          if (!r) return;
          const p = (sim.t * 0.48 + i * 0.08) % 1;
          if (p < 0.5) {
            const q = p / 0.5;
            el.setAttribute("cx", (r.sx + (r.hx - r.sx) * q).toFixed(1));
            el.setAttribute("cy", (r.sy + (r.hy - r.sy) * q).toFixed(1));
            el.setAttribute("fill", "#facc15");
          } else {
            const q = (p - 0.5) / 0.5;
            el.setAttribute("cx", (r.hx + (r.ex - r.hx) * q).toFixed(1));
            el.setAttribute("cy", (r.hy + (r.ey - r.hy) * q).toFixed(1));
            el.setAttribute("fill", isDiffused ? "#fb923c" : "#38bdf8");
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
    { scope: stageRef, dependencies: [isDiffused], revertOnUpdate: true }
  );

  const current = RD_STEPS[activeStep] ?? RD_STEPS[0];
  const activeRays = isDiffused ? diffusedRays : regularRays;

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-regular-diffused-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: 4 scrolling cards */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {RD_STEPS.map((step, idx) => {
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
                  {step.badge} / {toBanglaDigits(RD_STEPS.length)}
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

      {/* Right column: sticky GSAP regular vs diffused stage */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-2 flex items-center justify-between gap-1.5 border-b border-slate-200 pb-2 sm:mb-3 sm:gap-2 sm:pb-3 dark:border-slate-800">
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                GSAP অ্যানিমেশন · নিয়মিত বনাম ব্যাপ্ত প্রতিফলন
              </span>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {current.badge}: {current.title}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1" aria-label="প্রতিফলন সূচক">
              {RD_STEPS.map((s, idx) => (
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

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg viewBox="0 0 470 206" className="w-full" role="img" aria-label={current.title}>
              {/* Surface */}
              {!isDiffused ? (
                <g>
                  <rect x="44" y="156" width="388" height="14" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.8" />
                  <text x="235" y="185" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                    মসৃণ সমতল তল (আয়না / শান্ত পানি)
                  </text>
                  {regularRays.map((r, i) => (
                    <line key={i} x1={r.hx} y1="112" x2={r.hx} y2="156" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.65" />
                  ))}
                </g>
              ) : (
                <g>
                  <path
                    d="M44,158 L84,142 L132,148 L168,162 L206,158 L244,138 L280,144 L318,166 L354,160 L394,140 L432,158 L432,174 L44,174 Z"
                    fill="#78350f"
                    stroke="#f59e0b"
                    strokeWidth="2"
                  />
                  <text x="235" y="188" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fdba74">
                    অমসৃণ উঁচু-নিচু তল (কাগজ / দেয়াল / কাঠ)
                  </text>
                  {/* Tilted normals */}
                  <line x1="132" y1="148" x2="112" y2="108" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
                  <line x1="206" y1="158" x2="218" y2="114" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
                  <line x1="280" y1="144" x2="306" y2="104" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
                </g>
              )}

              {/* Incident & reflected rays */}
              {activeRays.map((r, i) => (
                <g key={i}>
                  <line x1={r.sx} y1={r.sy} x2={r.hx} y2={r.hy} stroke="#fde047" strokeWidth="1.8" opacity="0.78" />
                  <line
                    x1={r.hx}
                    y1={r.hy}
                    x2={r.ex}
                    y2={r.ey}
                    stroke={isDiffused ? "#fb923c" : "#38bdf8"}
                    strokeWidth="2"
                    opacity="0.88"
                  />
                  <circle className="rd-story-dot" cx={r.sx} cy={r.sy} r="4.5" fill="#facc15" />
                </g>
              ))}

              <text x="235" y="22" textAnchor="middle" fontSize="10.2" fontWeight="800" fill={isDiffused ? "#fdba74" : "#7dd3fc"}>
                {isDiffused
                  ? "ব্যাপ্ত প্রতিফলন: রশ্মিগুলো চারদিকে ছড়িয়ে পড়ে → পুরো ঘর আলোকিত হয় ✓"
                  : "নিয়মিত প্রতিফলন: সমান্তরাল রশ্মি সমান্তরালভাবেই একদিকে ফেরে → স্পষ্ট ছবি ✓"}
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
