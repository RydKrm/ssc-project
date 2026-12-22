"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface LensMakeStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: LensMakeStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "জ্যামিতিক ধারণা",
    title: "দুটি স্বচ্ছ কাচের গোলক কল্পনা করো",
    body: (
      <>
        জ্যামিতিকভাবে ভাবলে লেন্স বানানোর ধারণাটি খুব সহজ। কল্পনা করো, দুটি
        স্বচ্ছ কাচের গোলক রয়েছে — একটির কেন্দ্র{" "}
        <strong>
          <span className="font-mono text-[0.92em]">C₁</span>
        </strong>{" "}
        এবং অন্যটির কেন্দ্র{" "}
        <strong>
          <span className="font-mono text-[0.92em]">C₂</span>
        </strong>
        । এই দুটি গোলকের পৃষ্ঠ থেকেই লেন্সের বক্রতা তৈরি হয়।
      </>
    ),
    caption: "দুটি স্বচ্ছ কাচের গোলক — কেন্দ্র C₁ ও C₂।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "উত্তল লেন্স",
    title: "দুটি গোলকের মিলিত অংশ কাটলেই উত্তল লেন্স!",
    body: (
      <>
        যদি দুটি কাচের গোলককে একে অপরের সাথে কিছুটা মিলিয়ে (overlap করে) ধরা
        হয়, তবে তাদের মাঝের <strong>মিলিত অংশটি</strong> কেটে নিলেই তৈরি হয় একটি{" "}
        <strong>উত্তল লেন্স</strong>, যার মাঝখানটি মোটা এবং দুই প্রান্ত সরু।
      </>
    ),
    caption: "দুটি গোলকের overlap অংশ = মাঝখানে মোটা, প্রান্তে সরু উত্তল লেন্স ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "অবতল লেন্স",
    title: "দুটি গোলকের মাঝের ফাঁকা অংশ ভরলেই অবতল লেন্স!",
    body: (
      <>
        আবার দুটি গোলককে পাশাপাশি রেখে তাদের{" "}
        <strong>মাঝখানের ফাঁকা অংশটি</strong> স্বচ্ছ কাচ দিয়ে ভরে দিয়ে দুই পাশে
        সমান করে কাটলে তৈরি হয় একটি <strong>অবতল লেন্স</strong>, যার মাঝখানটি
        সরু এবং দুই প্রান্ত মোটা।
      </>
    ),
    caption: "দুটি গোলকের মাঝখানের অংশ = মাঝখানে সরু, প্রান্তে মোটা অবতল লেন্স ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "একপাশ সমতল",
    title: "একটি গোলক ও একটি সমতল পৃষ্ঠ জুড়ে দিলে",
    body: (
      <>
        আর একটি গোলকের অংশ ও একটি সমতল কাচের পৃষ্ঠ জুড়ে দিলে তৈরি হয় একপাশ সমতল
        লেন্স — যেমন একটি পৃষ্ঠ সমতল ও অন্যটি উত্তল হলে{" "}
        <strong>সমতলোত্তল</strong>, অথবা একটি সমতল ও অন্যটি অবতল হলে{" "}
        <strong>সমতলাবতল</strong> লেন্স।
      </>
    ),
    caption: "একটি গোলীয় পৃষ্ঠ + একটি সমতল পৃষ্ঠ → একপাশ সমতল লেন্স।",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "কারখানায় নির্মাণ",
    title: "বাস্তব কারখানায় লেন্স তৈরির চারটি ধাপ",
    body: (
      <>
        বাস্তব কারখানায় লেন্স তৈরির ধাপটিও বেশ নিখুঁত। প্রথমে উচ্চমানের স্বচ্ছ{" "}
        <strong>অপটিক্যাল কাচ</strong> বা বিশেষ প্লাস্টিকের (পলিকার্বনেট/রেজিন)
        একটি সমতল চাকতি বা ব্ল্যাঙ্ক নেওয়া হয়। এরপর নির্ভুল মেশিনে (grinding
        tool) নির্দিষ্ট বক্রতার ব্যাসার্ধ অনুযায়ী কাচের পৃষ্ঠ দুটি ঘষে উত্তল বা
        অবতল আকার দেওয়া হয়। ঘষার পর পৃষ্ঠটি প্রথমে কিছুটা খসখসে থাকে, তাই সূক্ষ্ম
        পাউডার ও পলিশিং প্যাড দিয়ে দীর্ঘক্ষণ পালিশ করে একে সম্পূর্ণ স্বচ্ছ ও মসৃণ
        করা হয়। সবশেষে চশমা বা ক্যামেরার লেন্সের ক্ষেত্রে পৃষ্ঠে একটি পাতলা{" "}
        <strong>অ্যান্টি-রিফ্লেকশন (প্রতিফলন-রোধী) প্রলেপ</strong> দেওয়া হয়,
        যাতে অপ্রয়োজনীয় আলো প্রতিফলিত হয়ে নষ্ট না হয় এবং ছবি আরও উজ্জ্বল ও
        পরিষ্কার আসে।
      </>
    ),
    caption: "ব্ল্যাঙ্ক → গ্রাইন্ডিং → পলিশিং → অ্যান্টি-রিফ্লেকশন প্রলেপ ✓",
  },
];

export function LensMakingScrollStory() {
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

      if (activeStep === 1) {
        const glow = root.querySelector<SVGElement>(".lm-convex-glow");
        if (glow) {
          tlRef.current = gsap.timeline({ repeat: -1, yoyo: true }).fromTo(
            glow,
            { opacity: 0.45 },
            { opacity: 0.95, duration: 1.3, ease: "sine.inOut" }
          );
        }
      } else if (activeStep === 2) {
        const glow = root.querySelector<SVGElement>(".lm-concave-glow");
        if (glow) {
          tlRef.current = gsap.timeline({ repeat: -1, yoyo: true }).fromTo(
            glow,
            { opacity: 0.45 },
            { opacity: 0.95, duration: 1.3, ease: "sine.inOut" }
          );
        }
      } else if (activeStep === 4) {
        const shine = root.querySelector<SVGRectElement>(".lm-polish-sweep");
        if (shine) {
          tlRef.current = gsap.timeline({ repeat: -1 }).fromTo(
            shine,
            { attr: { x: 24 } },
            { attr: { x: 430 }, duration: 2.6, ease: "power1.inOut" }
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
      data-lens-making-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
                অ্যানিমেশন · লেন্স তৈরি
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

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 226"
              className="h-auto w-full"
              role="img"
              aria-label="দুটি গোলকের অংশ দিয়ে উত্তল ও অবতল লেন্স তৈরির চিত্র"
            >
              <defs>
                <clipPath id="lmClipLeft">
                  <circle cx="195" cy="112" r="78" />
                </clipPath>
              </defs>

              {/* Step 0: Two separate glass spheres */}
              {activeStep === 0 && (
                <g>
                  <circle cx="145" cy="112" r="70" fill="#0284c7" fillOpacity="0.16" stroke="#7dd3fc" strokeWidth="1.8" strokeDasharray="5 4" />
                  <circle cx="325" cy="112" r="70" fill="#0284c7" fillOpacity="0.16" stroke="#7dd3fc" strokeWidth="1.8" strokeDasharray="5 4" />
                  <circle cx="145" cy="112" r="3.8" fill="#fde047" />
                  <circle cx="325" cy="112" r="3.8" fill="#fde047" />
                  <text x="145" y="130" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="700">C₁</text>
                  <text x="325" y="130" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="700">C₂</text>
                  <text x="235" y="206" textAnchor="middle" fill="#e2e8f0" fontSize="10.8" fontWeight="600">
                    দুটি স্বচ্ছ কাচের গোলক (কেন্দ্র C₁ ও C₂)
                  </text>
                </g>
              )}

              {/* Step 1: Overlapping spheres -> Convex lens */}
              {activeStep === 1 && (
                <g>
                  <circle cx="195" cy="112" r="78" fill="#0284c7" fillOpacity="0.1" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 4" />
                  <circle cx="275" cy="112" r="78" fill="#0284c7" fillOpacity="0.1" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 4" />
                  {/* Exact overlap intersection via clipPath */}
                  <circle
                    className="lm-convex-glow"
                    cx="275"
                    cy="112"
                    r="78"
                    clipPath="url(#lmClipLeft)"
                    fill="#38bdf8"
                    fillOpacity="0.55"
                    stroke="#bae6fd"
                    strokeWidth="2.4"
                  />
                  <circle cx="195" cy="112" r="3.5" fill="#fde047" />
                  <circle cx="275" cy="112" r="3.5" fill="#fde047" />
                  <text x="176" y="116" textAnchor="end" fill="#fef08a" fontSize="10.5" fontWeight="700">C₂</text>
                  <text x="294" y="116" textAnchor="start" fill="#fef08a" fontSize="10.5" fontWeight="700">C₁</text>
                  <text x="235" y="209" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">
                    মিলিত অংশ = উত্তল লেন্স (মাঝে মোটা, প্রান্তে সরু) ✓
                  </text>
                </g>
              )}

              {/* Step 2: Side-by-side spheres -> Concave lens filling the gap */}
              {activeStep === 2 && (
                <g>
                  <circle cx="132" cy="112" r="80" fill="#0f172a" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 4" />
                  <circle cx="338" cy="112" r="80" fill="#0f172a" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 4" />
                  {/* Exact concave glass lens region between the two spheres */}
                  <path
                    className="lm-concave-glow"
                    d="M 192 59 L 278 59 A 80 80 0 0 0 278 165 L 192 165 A 80 80 0 0 0 192 59 Z"
                    fill="#2dd4bf"
                    fillOpacity="0.48"
                    stroke="#99f6e4"
                    strokeWidth="2.4"
                  />
                  <circle cx="132" cy="112" r="3.5" fill="#fde047" />
                  <circle cx="338" cy="112" r="3.5" fill="#fde047" />
                  <text x="132" y="130" textAnchor="middle" fill="#fef08a" fontSize="10.5" fontWeight="700">C₁</text>
                  <text x="338" y="130" textAnchor="middle" fill="#fef08a" fontSize="10.5" fontWeight="700">C₂</text>
                  <text x="235" y="209" textAnchor="middle" fill="#5eead4" fontSize="11" fontWeight="700">
                    মাঝখানের অংশ = অবতল লেন্স (মাঝে সরু, প্রান্তে মোটা) ✓
                  </text>
                </g>
              )}

              {/* Step 3: Plano-convex & Plano-concave */}
              {activeStep === 3 && (
                <g>
                  {/* Left: Plano-convex */}
                  <rect x="24" y="28" width="198" height="162" rx="12" fill="#0c2238" stroke="#38bdf8" strokeOpacity="0.5" />
                  <path
                    d="M 106 54 L 106 154 A 72 72 0 0 0 106 54 Z"
                    fill="#38bdf8"
                    fillOpacity="0.48"
                    stroke="#bae6fd"
                    strokeWidth="2.2"
                  />
                  <text x="123" y="176" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="700">
                    সমতলোত্তল (Plano-convex)
                  </text>

                  {/* Right: Plano-concave */}
                  <rect x="248" y="28" width="198" height="162" rx="12" fill="#042f2e" stroke="#2dd4bf" strokeOpacity="0.5" />
                  <path
                    d="M 326 54 L 368 54 A 72 72 0 0 0 368 154 L 326 154 Z"
                    fill="#2dd4bf"
                    fillOpacity="0.48"
                    stroke="#99f6e4"
                    strokeWidth="2.2"
                  />
                  <text x="347" y="176" textAnchor="middle" fill="#99f6e4" fontSize="11" fontWeight="700">
                    সমতলাবতল (Plano-concave)
                  </text>
                  <text x="235" y="212" textAnchor="middle" fill="#cbd5e1" fontSize="10.2">
                    একটি গোলীয় পৃষ্ঠ + একটি সমতল পৃষ্ঠ
                  </text>
                </g>
              )}

              {/* Step 4: Factory manufacturing pipeline */}
              {activeStep === 4 && (
                <g>
                  {[
                    { x: 24, title: "১. কাচের ব্ল্যাঙ্ক", sub: "সমতল চাকতি", color: "#94a3b8" },
                    { x: 136, title: "২. গ্রাইন্ডিং", sub: "বক্রতা তৈরি", color: "#f59e0b" },
                    { x: 248, title: "৩. পলিশিং", sub: "স্বচ্ছ ও মসৃণ", color: "#38bdf8" },
                    { x: 360, title: "৪. প্রলেপ", sub: "AR কোটিং", color: "#4ade80" },
                  ].map((st, i) => (
                    <g key={i}>
                      <rect x={st.x} y="56" width="88" height="106" rx="10" fill="#0f172a" stroke={st.color} strokeWidth="1.6" />
                      {i === 0 && <rect x={st.x + 22} y="82" width="44" height="36" rx="4" fill="#64748b" fillOpacity="0.45" stroke="#cbd5e1" />}
                      {i === 1 && <path d={`M ${st.x + 44} 78 Q ${st.x + 68} 100 ${st.x + 44} 122 Q ${st.x + 20} 100 ${st.x + 44} 78 Z`} fill="#fbbf24" fillOpacity="0.3" stroke="#fcd34d" strokeWidth="1.8" strokeDasharray="3 2" />}
                      {i === 2 && <path d={`M ${st.x + 44} 78 Q ${st.x + 68} 100 ${st.x + 44} 122 Q ${st.x + 20} 100 ${st.x + 44} 78 Z`} fill="#38bdf8" fillOpacity="0.45" stroke="#bae6fd" strokeWidth="1.8" />}
                      {i === 3 && <path d={`M ${st.x + 44} 78 Q ${st.x + 68} 100 ${st.x + 44} 122 Q ${st.x + 20} 100 ${st.x + 44} 78 Z`} fill="#4ade80" fillOpacity="0.4" stroke="#86efac" strokeWidth="2.4" />}
                      <text x={st.x + 44} y="141" textAnchor="middle" fill={st.color} fontSize="9.2" fontWeight="700">{st.title}</text>
                      <text x={st.x + 44} y="153" textAnchor="middle" fill="#cbd5e1" fontSize="8.2">{st.sub}</text>
                      {i < 3 && (
                        <text x={st.x + 100} y="112" textAnchor="middle" fill="#94a3b8" fontSize="14" fontWeight="700">→</text>
                      )}
                    </g>
                  ))}
                  {/* Sweeping sheen indicator */}
                  <rect className="lm-polish-sweep" x="24" y="54" width="16" height="110" rx="4" fill="#ffffff" fillOpacity="0.14" />
                  <text x="235" y="196" textAnchor="middle" fill="#bbf7d0" fontSize="10.4" fontWeight="600">
                    পলিশিং ও অ্যান্টি-রিফ্লেকশন প্রলেপ → উজ্জ্বল ও স্পষ্ট ছবি ✓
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
