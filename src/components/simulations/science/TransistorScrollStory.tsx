"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface TrStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: TrStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "১৯৪৭ · বেল ল্যাবস",
    title: "সেমিকন্ডাক্টর বিপ্লব: জন্ম হলো ট্রানজিস্টরের!",
    body: (
      <>
        ভ্যাকুয়াম টিউবের বিশাল আকার ও তাপের সমস্যা সমাধান করতে ১৯৪৭ সালে বেল
        ল্যাবসে বিজ্ঞানীরা (জন বার্ডিন, ওয়াল্টার ব্র্যাটেইন ও উইলিয়াম শকলি)
        আবিষ্কার করেন <strong>ট্রানজিস্টর (Transistor)</strong>! এটি কোনো
        কাচের টিউব নয় — বরং <strong>সিলিকন বা জার্মেনিয়ামের</strong> মতো
        কঠিন <strong>অর্ধপরিবাহী (Semiconductor)</strong> দিয়ে তৈরি, যাতে কোনো
        গরম ফিলামেন্টই লাগে না!
      </>
    ),
    caption: "১৯৪৭: ভ্যাকুয়াম টিউবের কঠিন-অবস্থার (Solid-state) ছোট্ট বিকল্প = ট্রানজিস্টর ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "গঠন (NPN)",
    title: "তিনটি স্তর ও তিনটি প্রান্ত: Emitter, Base, Collector!",
    body: (
      <>
        একটি সাধারণ <strong>NPN ট্রানজিস্টরে</strong> দুটি n-টাইপ (অতিরিক্ত
        ইলেকট্রন) স্তরের মাঝখানে একটি খুব পাতলা p-টাইপ (হোল বা ইলেকট্রনের ঘাটতি)
        স্তর স্যান্ডউইচের মতো বসানো থাকে। এর তিনটি প্রান্ত হলো:{" "}
        <strong>এমিটার (Emitter, E)</strong>, পাতলা{" "}
        <strong>বেস (Base, B)</strong> এবং{" "}
        <strong>কালেক্টর (Collector, C)</strong>!
      </>
    ),
    caption: "NPN ট্রানজিস্টর: Emitter (E) — পাতলা Base (B) — Collector (C)।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "ডিজিটাল সুইচ (০ / ১)",
    title: "কম্পিউটারের ‘০’ এবং ‘১’ চলে এই ট্রানজিস্টর সুইচে!",
    body: (
      <>
        ট্রানজিস্টরের মাঝের <strong>বেস (B)</strong> প্রান্তটি একটি পানির
        ট্যাপের চাবির মতো কাজ করে! বেসে কোনো ভোল্টেজ না দিলে পুরো রাস্তা{" "}
        <strong>বন্ধ (OFF = ডিজিটাল 0)</strong> থাকে; আর বেসে সামান্য ভোল্টেজ
        (প্রায় <span className="font-mono text-[0.92em]">0.7 V</span>) দিলেই{" "}
        <strong>Collector → Emitter</strong> পথে বড় প্রবাহ মুহূর্তেই{" "}
        <strong>চালু (ON = ডিজিটাল 1)</strong> হয়ে যায়! কোনো যান্ত্রিক নড়াচড়া
        ছাড়াই এটি প্রতি সেকেন্ডে বিলিয়ন বার অন-অফ হতে পারে!
      </>
    ),
    caption: "Base = 0 ⇒ OFF (0) · Base = সামান্য ভোল্টেজ ⇒ ON (1) ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "অ্যামপ্লিফায়ার",
    title: "দুর্বল সিগন্যালকে বড় করে তোলার অসাধারণ ক্ষমতা!",
    body: (
      <>
        শুধু সুইচই নয়, ট্রানজিস্টর একটি দুর্দান্ত{" "}
        <strong>অ্যামপ্লিফায়ার (Amplifier)</strong>! একটি মাইক্রোফোনে তোমার
        কণ্ঠের খুব দুর্বল বৈদ্যুতিক সংকেত যদি <strong>বেসে (B)</strong> পাঠানো
        হয়, তবে সেটি কালেক্টরের (<strong>C</strong>) বড় প্রবাহকে ঠিক একই
        ছন্দে ওঠানামা করিয়ে দেয় — আর স্পিকারে সেই কণ্ঠস্বর বহুগুণ জোরালো হয়ে
        বেরিয়ে আসে!
      </>
    ),
    caption: "দুর্বল Base সংকেত ⇒ বড় Collector প্রবাহ (অ্যামপ্লিফিকেশন) ✓",
  },
];

export function TransistorScrollStory() {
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
      data-transistor-story="true"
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
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-sky-500 sm:text-[11px]">
                চিত্র · ট্রানজিস্টর (১৯৪৭) · {current.badge}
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
              viewBox="0 0 470 218"
              className="h-auto w-full"
              role="img"
              aria-label="NPN ট্রানজিস্টরের গঠন, ডিজিটাল সুইচ হিসেবে কাজ এবং অ্যামপ্লিফায়ার হিসেবে দুর্বল সিগন্যাল বড় করা"
            >
              {(activeStep === 0 || activeStep === 1) && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#bae6fd" fontSize="11.4" fontWeight="700">
                    {activeStep === 0
                      ? "ভ্যাকুয়াম টিউব ছেড়ে কঠিন সিলিকন ট্রানজিস্টর (১৯৪৭)"
                      : "NPN ট্রানজিস্টরের তিনটি স্তর (E, B, C)"}
                  </text>
                  {/* NPN sandwich */}
                  <rect x="108" y="64" width="96" height="90" rx="6" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2.4" />
                  <rect x="204" y="64" width="62" height="90" fill="#4c0519" stroke="#fb7185" strokeWidth="2.4" />
                  <rect x="266" y="64" width="96" height="90" rx="6" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2.4" />
                  <text x="156" y="114" textAnchor="middle" fill="#bae6fd" fontSize="16" fontWeight="800">N (E)</text>
                  <text x="235" y="114" textAnchor="middle" fill="#fecdd3" fontSize="15" fontWeight="800">P (B)</text>
                  <text x="314" y="114" textAnchor="middle" fill="#bae6fd" fontSize="16" fontWeight="800">N (C)</text>
                  {/* Terminals */}
                  <text x="156" y="178" textAnchor="middle" fill="#7dd3fc" fontSize="9.8" fontWeight="700">এমিটার</text>
                  <text x="235" y="178" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontWeight="700">বেস (পাতলা)</text>
                  <text x="314" y="178" textAnchor="middle" fill="#7dd3fc" fontSize="9.8" fontWeight="700">কালেক্টর</text>
                  <text x="235" y="202" textAnchor="middle" fill="#86efac" fontSize="9.4" fontWeight="700">
                    কোনো কাচের টিউব নেই · ঠান্ডা · অতি ক্ষুদ্র · দীর্ঘস্থায়ী ✓
                  </text>
                </g>
              )}

              {activeStep === 2 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#86efac" fontSize="11.2" fontWeight="700">
                    ইলেকট্রনিক সুইচ: কম্পিউটারের ‘০’ ও ‘১’!
                  </text>
                  <rect x="26" y="54" width="198" height="134" rx="12" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                  <text x="125" y="84" textAnchor="middle" fill="#fca5a5" fontSize="13" fontWeight="800">ডিজিটাল 0 (OFF)</text>
                  <text x="125" y="118" textAnchor="middle" fill="#cbd5e1" fontSize="10.2">বেস ভোল্টেজ = ০ V</text>
                  <text x="125" y="148" textAnchor="middle" fill="#94a3b8" fontSize="10">C → E প্রবাহ বন্ধ ✕</text>

                  <rect x="246" y="54" width="198" height="134" rx="12" fill="#064e3b" stroke="#34d399" strokeWidth="2.4" />
                  <text x="345" y="84" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="800">ডিজিটাল 1 (ON)</text>
                  <text x="345" y="118" textAnchor="middle" fill="#ecfdf5" fontSize="10.2">বেস ভোল্টেজ ≈ ০.৭ V</text>
                  <text x="345" y="148" textAnchor="middle" fill="#a7f3d0" fontSize="10">C → E বড় প্রবাহ চালু ✓</text>
                </g>
              )}

              {activeStep === 3 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#fde68a" fontSize="11.2" fontWeight="700">
                    অ্যামপ্লিফায়ার: দুর্বল সংকেত ⇒ বড় ও শক্তিশালী সংকেত!
                  </text>
                  {/* Small wave input */}
                  <path d="M 38 116 Q 54 100 70 116 T 102 116 T 134 116" fill="none" stroke="#38bdf8" strokeWidth="3" />
                  <text x="86" y="150" textAnchor="middle" fill="#7dd3fc" fontSize="9.8" fontWeight="700">দুর্বল সংকেত (Base)</text>

                  {/* Amplifier triangle */}
                  <polygon points="168,68 278,116 168,164" fill="#1e293b" stroke="#f59e0b" strokeWidth="3" />
                  <text x="206" y="121" textAnchor="middle" fill="#fde047" fontSize="10.4" fontWeight="800">NPN</text>

                  {/* Big wave output */}
                  <path d="M 304 116 Q 324 58 344 116 T 384 116 T 424 116" fill="none" stroke="#4ade80" strokeWidth="3.8" />
                  <text x="364" y="182" textAnchor="middle" fill="#86efac" fontSize="9.8" fontWeight="700">জোরালো আউটপুট (Collector)</text>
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
