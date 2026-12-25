"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface WhyStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: WhyStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "কমিউটেটর কেন?",
    title: "কাটা রিং (কমিউটেটর) না থাকলে মোটরটি কেবল এদিক-ওদিক দুলত!",
    body: (
      <>
        ধরো আমরা কাটা স্প্লিট-রিংয়ের বদলে দুটি পূর্ণ-রিং লাগালাম বা তার সরাসরি
        জুড়ে দিলাম। তবে ১৮০° ঘোরার পর <strong>AB</strong> যখন ডানে চলে যাবে,
        তখন তার ভেতরের প্রবাহ উল্টাবে না — ফলে ডানে গিয়েও সে{" "}
        <strong>নিচের দিকেই</strong> টান খাবে! আর বামের <strong>CD</strong>{" "}
        খাবে <strong>ওপরের দিকে</strong>! মানে কুণ্ডলীটি আর ঘুরতে না পেরে
        কেবল দোলনার মতো এদিক-ওদিক দুলত। ঠিক এই সমস্যা সমাধান করতেই তৈরি হয়েছে{" "}
        <strong>স্প্লিট-রিং কমিউটেটর</strong>!
      </>
    ),
    caption: "কমিউটেটর ছাড়া ⇒ দোলনার মতো দোলে · কমিউটেটরসহ ⇒ একদিকেই অবিরাম ঘোরে ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "কার্বন ব্রাশ কেন?",
    title: "তার ঝালাই না করে স্প্রিং-চাপা কার্বন ব্রাশ কেন রাখা হয়?",
    body: (
      <>
        ব্যাটারির তার সরাসরি ঘূর্ণায়মান কুণ্ডলীতে লাগালে কয়েক সেকেন্ডেই তার
        পেঁচিয়ে ছিঁড়ে যেত! তাই স্থির <strong>ব্রাশ</strong> দিয়ে কেবল ছুঁয়ে
        বিদ্যুৎ পাঠানো হয়। আর ব্রাশটি লোহার বদলে <strong>কার্বন (গ্রাফাইট)</strong>{" "}
        দিয়ে বানানোর তিনটি দারুণ কারণ আছে: (১) কার্বন ভালো বিদ্যুৎ পরিবাহী, (২)
        এটি নরম ও পিচ্ছিল হওয়ায় তামার কমিউটেটরকে ক্ষয় করে না, এবং (৩) দীর্ঘদিন
        পর ব্রাশ ক্ষয় হলেও খুব কম খরচে বদলানো যায়!
      </>
    ),
    caption: "কার্বন = পরিবাহী + পিচ্ছিল (কম ঘর্ষণ) + তামার রিং ক্ষয় করে না ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "নরম লোহা ও বহু পাক",
    title: "একটি তারের বদলে বহু-পাক কুণ্ডলী ও নরম লোহার মজ্জা কেন?",
    body: (
      <>
        একটি মাত্র তারের ওপর চৌম্বক বল খুবই সামান্য হয় — তা দিয়ে একটি ছোট্ট
        ফ্যানও ঘোরানো যায় না! তাই কুণ্ডলীতে <strong>শত শত পাক</strong> দেওয়া
        হয় (পাক বাড়লে বলও বহুগুণ বাড়ে) এবং তার ভেতরে দেওয়া হয়{" "}
        <strong>নরম লোহার মজ্জা</strong>, যা চৌম্বক বলরেখাকে বহুগুণ ঘন করে
        মোটরের ঘূর্ণন শক্তি (<strong>টর্ক</strong>) অসাধারণভাবে বাড়িয়ে দেয়!
      </>
    ),
    caption: "বেশি পাক + নরম লোহার মজ্জা ⇒ প্রবল চৌম্বক ক্ষেত্র ও শক্তিশালী টর্ক ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "মসৃণ ঘূর্ণন!",
    title: "বাস্তব মোটরে একাধিক কুণ্ডলী ও বাঁকানো চুম্বক মেরু থাকে কেন?",
    body: (
      <>
        একটি মাত্র কুণ্ডলী থাকলে প্রতি ৯০°-এ টর্ক মুহূর্তের জন্য শূন্য হয়ে
        মোটরটি একটু কাঁপতে কাঁপতে ঘোরে! তাই বাস্তব ডিসি মোটরে{" "}
        <strong>একাধিক কুণ্ডলী</strong> ভিন্ন ভিন্ন কোণে সাজানো থাকে — একটি
        ৯০°-এ পৌঁছানোর আগেই অন্যটি সর্বোচ্চ টর্কে পৌঁছে যায়! আর স্থায়ী চুম্বকের
        মেরুগুলোকে <strong>অবতল (বাঁকানো)</strong> করা হয় যাতে কুণ্ডলী যে
        কোণেই থাকুক, বলরেখা প্রায় লম্বভাবেই পড়ে। এতে মোটর একদম{" "}
        <strong>নিঃশব্দে ও মসৃণভাবে</strong> ঘোরে!
      </>
    ),
    caption: "বহু-কুণ্ডলী আর্মেচার + বাঁকানো মেরু = ঝাঁকুনিহীন, মসৃণ ও প্রবল ঘূর্ণন ✓",
  },
];

export function DcMotorDesignWhyScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);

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

      if (activeStep === 0) {
        const bad = root.querySelector<SVGGElement>(".dmw-bad");
        const good = root.querySelector<SVGGElement>(".dmw-good");
        const tl = gsap.timeline({ repeat: -1 });
        if (bad) {
          tl.fromTo(
            bad,
            { rotation: -26, svgOrigin: "126 116" },
            { rotation: 26, svgOrigin: "126 116", duration: 0.75, yoyo: true, repeat: 3, ease: "sine.inOut" },
            0
          );
        }
        if (good) {
          tl.fromTo(
            good,
            { rotation: 0, svgOrigin: "344 116" },
            { rotation: -360, svgOrigin: "344 116", duration: 3.0, ease: "none" },
            0
          );
        }
        tlRef.current = tl;
      } else if (activeStep === 3) {
        const multi = root.querySelector<SVGGElement>(".dmw-multi");
        if (multi) {
          tlRef.current = gsap.timeline({ repeat: -1 }).fromTo(
            multi,
            { rotation: 0, svgOrigin: "235 116" },
            { rotation: -360, svgOrigin: "235 116", duration: 2.8, ease: "none" }
          );
        }
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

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
      data-dc-motor-design-why-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-emerald-500 sm:text-[11px]">
                GSAP অ্যানিমেশন · গঠনটি কেন উপযুক্ত · {current.badge}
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

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1.5 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 220"
              className="h-auto w-full"
              role="img"
              aria-label="কমিউটেটরের প্রয়োজনীয়তা, কার্বন ব্রাশের সুবিধা, নরম লোহার মজ্জা এবং বহু-কুণ্ডলী আর্মেচার"
            >
              {activeStep === 0 && (
                <g>
                  <text x="126" y="34" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="800">
                    কমিউটেটর ছাড়া ✕ (শুধু দোলে)
                  </text>
                  <rect x="28" y="48" width="196" height="140" rx="12" fill="#1e293b" stroke="#fb7185" strokeWidth="2" />
                  <g className="dmw-bad">
                    <line x1="76" y1="116" x2="176" y2="116" stroke="#94a3b8" strokeWidth="5" />
                    <circle cx="76" cy="116" r="11" fill="#f59e0b" />
                    <circle cx="176" cy="116" r="11" fill="#38bdf8" />
                    <circle cx="126" cy="116" r="5" fill="#fde047" />
                  </g>

                  <text x="344" y="34" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="800">
                    কমিউটেটরসহ ✓ (অবিরাম ঘোরে)
                  </text>
                  <rect x="246" y="48" width="196" height="140" rx="12" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
                  <g className="dmw-good">
                    <line x1="294" y1="116" x2="394" y2="116" stroke="#cbd5e1" strokeWidth="5" />
                    <circle cx="294" cy="116" r="11" fill="#f59e0b" />
                    <circle cx="394" cy="116" r="11" fill="#38bdf8" />
                    <circle cx="344" cy="116" r="5" fill="#fde047" />
                  </g>
                </g>
              )}

              {activeStep === 1 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#bae6fd" fontSize="11.4" fontWeight="700">
                    কেন কার্বন ব্রাশ? (তার পেঁচানো রোধ + কম ঘর্ষণ)
                  </text>
                  <rect x="36" y="60" width="124" height="106" rx="12" fill="#1e293b" stroke="#34d399" strokeWidth="2" />
                  <text x="98" y="96" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="800">বিদ্যুৎ পরিবাহী</text>
                  <text x="98" y="122" textAnchor="middle" fill="#cbd5e1" fontSize="9.6">নিরবচ্ছিন্ন প্রবাহ</text>
                  <text x="98" y="140" textAnchor="middle" fill="#cbd5e1" fontSize="9.6">পেঁচানো ছাড়াই ✓</text>

                  <rect x="173" y="60" width="124" height="106" rx="12" fill="#1e293b" stroke="#fde047" strokeWidth="2" />
                  <text x="235" y="96" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="800">নরম ও পিচ্ছিল</text>
                  <text x="235" y="122" textAnchor="middle" fill="#cbd5e1" fontSize="9.6">ঘর্ষণ খুব কম</text>
                  <text x="235" y="140" textAnchor="middle" fill="#cbd5e1" fontSize="9.6">রিং ক্ষয় করে না ✓</text>

                  <rect x="310" y="60" width="124" height="106" rx="12" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
                  <text x="372" y="96" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="800">সহজে বদলযোগ্য</text>
                  <text x="372" y="122" textAnchor="middle" fill="#cbd5e1" fontSize="9.6">ক্ষয় হলে সস্তায়</text>
                  <text x="372" y="140" textAnchor="middle" fill="#cbd5e1" fontSize="9.6">পাল্টানো যায় ✓</text>
                </g>
              )}

              {activeStep === 2 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#fde68a" fontSize="11.4" fontWeight="700">
                    শত শত পাক + নরম লোহার মজ্জা = প্রবল টর্ক!
                  </text>
                  <rect x="52" y="72" width="144" height="84" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                  <rect x="92" y="102" width="64" height="24" rx="4" fill="none" stroke="#f59e0b" strokeWidth="3" />
                  <text x="124" y="144" textAnchor="middle" fill="#94a3b8" fontSize="9.6" fontWeight="700">১ পাক → দুর্বল বল</text>

                  <text x="235" y="119" textAnchor="middle" fill="#4ade80" fontSize="22" fontWeight="800">→</text>

                  <rect x="274" y="72" width="144" height="84" rx="10" fill="#064e3b" stroke="#4ade80" strokeWidth="2.4" />
                  <rect x="302" y="98" width="88" height="32" rx="6" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
                  {[312, 326, 340, 354, 368, 380].map((cx, i) => (
                    <line key={i} x1={cx} y1="92" x2={cx} y2="136" stroke="#f59e0b" strokeWidth="3" />
                  ))}
                  <text x="346" y="148" textAnchor="middle" fill="#a7f3d0" fontSize="9.6" fontWeight="700">বহু পাক + লোহা → প্রবল ✓</text>
                </g>
              )}

              {activeStep === 3 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#a7f3d0" fontSize="11.2" fontWeight="700">
                    একাধিক কুণ্ডলী + অবতল চুম্বক মেরু = একদম মসৃণ ঘূর্ণন ✓
                  </text>
                  {/* Curved concave poles */}
                  <path d="M 60 54 L 122 54 A 72 72 0 0 0 122 178 L 60 178 Z" fill="#e11d48" />
                  <text x="80" y="122" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="800">N</text>
                  <path d="M 410 54 L 348 54 A 72 72 0 0 1 348 178 L 410 178 Z" fill="#2563eb" />
                  <text x="390" y="122" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="800">S</text>

                  {/* Multi-coil rotor (3 coils at 60 deg steps) */}
                  <g className="dmw-multi">
                    <circle cx="235" cy="116" r="54" fill="#334155" stroke="#94a3b8" strokeWidth="2.5" />
                    {[0, 60, 120].map((ang) => (
                      <g key={ang} transform={`rotate(${ang} 235 116)`}>
                        <line x1="184" y1="116" x2="286" y2="116" stroke="#f59e0b" strokeWidth="5" />
                        <circle cx="184" cy="116" r="8" fill="#fde047" />
                        <circle cx="286" cy="116" r="8" fill="#38bdf8" />
                      </g>
                    ))}
                    <circle cx="235" cy="116" r="10" fill="#e2e8f0" />
                  </g>
                  <text x="235" y="202" textAnchor="middle" fill="#fde68a" fontSize="9.6" fontWeight="700">
                    কোনো অবস্থানেই টর্ক শূন্য হয় না ⇒ ঝাঁকুনিহীন শক্তিশালী ঘূর্ণন ✓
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
