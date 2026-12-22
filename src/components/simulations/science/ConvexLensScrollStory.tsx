"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ConvexStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: ConvexStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "অভিসারী ধর্ম",
    title: "কেন একে অভিসারী লেন্স বলা হয়? (প্রিজমের ধারণা)",
    body: (
      <>
        উত্তল লেন্সটিকে কল্পনায় অনেকগুলো ছোট প্রিজমের সমষ্টি ভাবলে দেখা যায়,
        ওপরের দিকের প্রিজমগুলোর <strong>ভূমি থাকে নিচের দিকে</strong> এবং নিচের
        দিকের প্রিজমগুলোর <strong>ভূমি থাকে ওপরের দিকে</strong> — অর্থাৎ সবগুলোর
        ভূমিই প্রধান অক্ষের দিকে। আমরা জানি প্রিজমের মধ্য দিয়ে গেলে আলো সর্বদা
        ভূমির দিকে বেঁকে যায়। তাই প্রধান অক্ষের সমান্তরাল রশ্মিগুলো প্রতিসরণের
        পর একটি নির্দিষ্ট বিন্দুতে এসে <strong>মিলিত (অভিসারী)</strong> হয়।
      </>
    ),
    caption: "প্রিজমগুলোর ভূমি প্রধান অক্ষের দিকে → সমান্তরাল রশ্মি F বিন্দুতে মিলিত হয় ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "ফোকাস ও চিহ্ন",
    title: "বাস্তব ফোকাস (F), ধনাত্মক দূরত্ব (+f) ও ক্ষমতা (+D)",
    body: (
      <>
        উত্তল লেন্সে প্রতিসরণের পর সমান্তরাল রশ্মিগুলো{" "}
        <strong>প্রকৃতপক্ষেই</strong> প্রধান ফোকাসে (<strong>F</strong>) মিলিত
        হয় বলে এর ফোকাসটি <strong>বাস্তব (সদ)</strong>। প্রচলিত চিহ্ন প্রথা
        অনুযায়ী এর ফোকাস দূরত্ব <strong>ধনাত্মক (f &gt; 0)</strong> এবং ক্ষমতাও{" "}
        <strong>ধনাত্মক (+D)</strong>। উদাহরণস্বরূপ, কারো চশমার পাওয়ার{" "}
        <span className="font-mono text-[0.92em]">+2.0 D</span> মানে তিনি{" "}
        <span className="font-mono text-[0.92em]">f = +0.5 m (+50 cm)</span>{" "}
        ফোকাস দূরত্বের উত্তল লেন্স ব্যবহার করছেন।
      </>
    ),
    caption: "বাস্তব ফোকাস (F) · +2.0 D ⇒ f = +0.5 m (+50 cm) ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "ব্যবহার",
    title: "উত্তল লেন্সের বাস্তব ব্যবহার",
    body: (
      <>
        আলোকে একত্রিত করার এই গুণের কারণে উত্তল লেন্স{" "}
        <strong>আতশি কাচ (magnifying glass)</strong>, <strong>ক্যামেরা</strong>,{" "}
        <strong>প্রজেক্টর</strong>,{" "}
        <strong>অণুবীক্ষণ যন্ত্র (microscope)</strong>,{" "}
        <strong>দূরবীক্ষণ যন্ত্র (telescope)</strong> এবং{" "}
        <strong>দীর্ঘদৃষ্টি (Hypermetropia)</strong> ত্রুটি দূর করার চশমায়
        বহুল ব্যবহৃত হয়।
      </>
    ),
    caption: "দীর্ঘদৃষ্টির চশমায় উত্তল লেন্স রশ্মিকে আগে অভিসারী করে রেটিনায় ফেলে ✓",
  },
];

const LX = 235;
const LY = 114;
const F_LEN = 64;

export function ConvexLensScrollStory() {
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
      const dots = root.querySelectorAll<SVGCircleElement>(".cv-ray-dot");
      if (!dots.length || activeStep !== 0) return;

      const sim = { t: 0 };
      const ys = [68, 90, 138, 160];
      const render = () => {
        dots.forEach((dot, i) => {
          const p = (sim.t * 0.45 + i * 0.08) % 1;
          const y0 = ys[i % ys.length];
          if (p <= 0.5) {
            const q = p / 0.5;
            dot.setAttribute("cx", (42 + (LX - 42) * q).toFixed(1));
            dot.setAttribute("cy", y0.toFixed(1));
          } else {
            const q = (p - 0.5) / 0.5;
            const xEnd = LX + F_LEN * 2.1;
            const yEnd = LY + ((LY - y0) / F_LEN) * (xEnd - (LX + F_LEN));
            dot.setAttribute("cx", (LX + (xEnd - LX) * q).toFixed(1));
            dot.setAttribute("cy", (y0 + (yEnd - y0) * q).toFixed(1));
          }
        });
      };
      render();
      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        t: 4,
        duration: 4,
        ease: "none",
        onUpdate: render,
      });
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
      data-convex-lens-story="true"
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
                অ্যানিমেশন · উত্তল লেন্স (অভিসারী)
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
              aria-label="উত্তল লেন্সের অভিসারী ধর্ম, বাস্তব ফোকাস ও ব্যবহার"
            >
              <defs>
                <filter id="cvGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {activeStep < 2 ? (
                <g>
                  <line x1="16" y1={LY} x2="454" y2={LY} stroke="#64748b" strokeDasharray="4 4" strokeWidth="1.2" />

                  <path
                    d={`M ${LX} 38 Q ${LX + 34} ${LY} ${LX} 190 Q ${LX - 34} ${LY} ${LX} 38 Z`}
                    fill="#38bdf8"
                    fillOpacity="0.28"
                    stroke="#7dd3fc"
                    strokeWidth="2.2"
                  />

                  <circle cx={LX} cy={LY} r="3.4" fill="#ffffff" />
                  <text x={LX - 10} y={LY + 14} fill="#e2e8f0" fontSize="9.5" fontWeight="700">O</text>
                  <circle cx={LX + F_LEN} cy={LY} r="3.5" fill="#4ade80" />
                  <text x={LX + F_LEN} y={LY + 16} textAnchor="middle" fill="#86efac" fontSize="9.8" fontWeight="700">F</text>

                  {activeStep === 0 && (
                    <g>
                      <polygon points={`${LX},44 ${LX - 11},74 ${LX + 11},74`} fill="none" stroke="#fde047" strokeOpacity="0.45" strokeWidth="1" />
                      <polygon points={`${LX},184 ${LX - 11},154 ${LX + 11},154`} fill="none" stroke="#fde047" strokeOpacity="0.45" strokeWidth="1" />
                      {[68, 90, 138, 160].map((y0, i) => {
                        const xEnd = LX + F_LEN * 2.1;
                        const yEnd = LY + ((LY - y0) / F_LEN) * (xEnd - (LX + F_LEN));
                        return (
                          <g key={i}>
                            <line x1="42" y1={y0} x2={LX} y2={y0} stroke="#fde047" strokeWidth="2.2" />
                            <line x1={LX} y1={y0} x2={xEnd} y2={yEnd} stroke="#4ade80" strokeWidth="2.2" />
                            <circle className="cv-ray-dot" r="3.6" fill="#fde047" filter="url(#cvGlow)" />
                          </g>
                        );
                      })}
                      <circle cx={LX + F_LEN} cy={LY} r="6.5" fill="none" stroke="#4ade80" strokeWidth="1.8" />
                      <text x="235" y="24" textAnchor="middle" fill="#bbf7d0" fontSize="10.5" fontWeight="700">
                        সব সমান্তরাল রশ্মি F বিন্দুতে মিলিত (অভিসারী) ✓
                      </text>
                    </g>
                  )}

                  {activeStep === 1 && (
                    <g>
                      {[72, 156].map((y0, i) => (
                        <g key={i}>
                          <line x1="56" y1={y0} x2={LX} y2={y0} stroke="#fde047" strokeWidth="2" />
                          <line x1={LX} y1={y0} x2={LX + F_LEN} y2={LY} stroke="#4ade80" strokeWidth="2.2" />
                        </g>
                      ))}
                      <circle cx={LX + F_LEN} cy={LY} r="7" fill="none" stroke="#4ade80" strokeWidth="1.8" />
                      <line x1={LX} y1="146" x2={LX + F_LEN} y2="146" stroke="#4ade80" strokeWidth="2" />
                      <text x={LX + F_LEN / 2} y="162" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="700">f &gt; 0</text>
                      <text x="235" y="24" textAnchor="middle" fill="#bbf7d0" fontSize="10.5" fontWeight="700">
                        বাস্তব ফোকাস (F) · +2.0 D ⇒ f = +0.5 m (+50 cm)
                      </text>
                    </g>
                  )}
                </g>
              ) : (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">
                    দীর্ঘদৃষ্টির চশমায় উত্তল লেন্স (রেটিনায় ফোকাস!)
                  </text>
                  <path d="M 142 66 Q 160 114 142 162 Q 124 114 142 66 Z" fill="#38bdf8" fillOpacity="0.4" stroke="#7dd3fc" strokeWidth="2" />
                  <text x="142" y="182" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">উত্তল লেন্স</text>
                  <circle cx="316" cy="114" r="56" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.2" />
                  <path d="M 268 82 Q 254 114 268 146" fill="#38bdf8" fillOpacity="0.25" stroke="#bae6fd" strokeWidth="1.5" />
                  <line x1="36" y1="92" x2="142" y2="92" stroke="#fde047" strokeWidth="2.2" />
                  <line x1="36" y1="136" x2="142" y2="136" stroke="#fde047" strokeWidth="2.2" />
                  <line x1="142" y1="92" x2="262" y2="98" stroke="#4ade80" strokeWidth="2.2" />
                  <line x1="142" y1="136" x2="262" y2="130" stroke="#4ade80" strokeWidth="2.2" />
                  <line x1="262" y1="98" x2="371" y2="114" stroke="#4ade80" strokeWidth="2.2" />
                  <line x1="262" y1="130" x2="371" y2="114" stroke="#4ade80" strokeWidth="2.2" />
                  <circle cx="371" cy="114" r="4.5" fill="#4ade80" />
                  <text x="384" y="118" fill="#bbf7d0" fontSize="9.8" fontWeight="700">রেটিনা ✓</text>
                  <text x="235" y="210" textAnchor="middle" fill="#cbd5e1" fontSize="9.8">
                    এছাড়া আতশি কাচ, ক্যামেরা, প্রজেক্টর, মাইক্রোস্কোপ ও টেলিস্কোপে ব্যবহৃত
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
