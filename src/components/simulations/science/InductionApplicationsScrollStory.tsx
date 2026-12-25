"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface AppStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: AppStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "জেনারেটর",
    title: "বিদ্যুৎকেন্দ্রের জেনারেটর: ঘূর্ণন থেকে সারা দেশের বিদ্যুৎ!",
    body: (
      <>
        পানি, বাতাস, বাষ্প বা গ্যাস দিয়ে টারবাইন ঘোরানো হয় — আর সেই টারবাইন
        চুম্বকের ভেতর একটি বিশাল তামার কুণ্ডলীকে ঘোরায়! কুণ্ডলী ঘোরার ফলে
        প্রতি মুহূর্তেই তার ভেতরের চৌম্বক ফ্লাক্স বদলে যায় এবং ফ্যারাডের সূত্রে
        <strong> বিপুল পরিমাণ বিদ্যুৎ</strong> তৈরি হয়। আজ আমাদের ঘরের প্রতিটি
        লাইট-ফ্যান এই একটি আবিষ্কারেরই ফসল!
      </>
    ),
    caption: "জেনারেটর: যান্ত্রিক ঘূর্ণন ⇒ চৌম্বক ফ্লাক্স পরিবর্তন ⇒ বিদ্যুৎ শক্তি ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "ট্রান্সফরমার",
    title: "ট্রান্সফরমার: কোনো তারের ছোঁয়া ছাড়াই ভোল্টেজ বাড়ায় বা কমায়!",
    body: (
      <>
        একটি নরম লোহার ফ্রেমের এক পাশে <strong>মুখ্য কুণ্ডলী</strong> এবং অন্য
        পাশে <strong>গৌণ কুণ্ডলী</strong> থাকে। মুখ্য কুণ্ডলীতে{" "}
        <strong>এসি (পরিবর্তী) প্রবাহ</strong> দিলে লোহার ভেতরের চৌম্বক ক্ষেত্র
        বারবার বদলায় — আর কোনো বৈদ্যুতিক সংযোগ ছাড়াই গৌণ কুণ্ডলীতে নতুন ভোল্টেজ
        আবিষ্ট হয়! পাকসংখ্যা কম-বেশি করেই আমরা ভোল্টেজ স্টেপ-আপ বা স্টেপ-ডাউন
        করি!
      </>
    ),
    caption: "AC প্রবাহ ⇒ পরিবর্তনশীল চৌম্বক ক্ষেত্র ⇒ গৌণ কুণ্ডলীতে আবিষ্ট ভোল্টেজ ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "আধুনিক ব্যবহার",
    title: "ইনডাকশন চুলা, ওয়্যারলেস চার্জার ও মাইক্রোফোন!",
    body: (
      <>
        আজকালকার <strong>ইনডাকশন চুলা</strong> কাচটিকে গরম না করেই সরাসরি
        লোহার হাঁড়ির তলায় পরিবর্তনশীল চৌম্বক ক্ষেত্র দিয়ে ক্ষুদ্র প্রবাহ
        (Eddy current) তৈরি করে রান্না করে! ঠিক তেমনি ফোনের{" "}
        <strong>ওয়্যারলেস চার্জার</strong> কোনো কেবল ছাড়াই আবেশের মাধ্যমে
        ব্যাটারিতে চার্জ পাঠায়, আর <strong>মাইক্রোফোন</strong> শব্দের কম্পনকে
        বৈদ্যুতিক সংকেতে রূপান্তর করে!
      </>
    ),
    caption: "ইনডাকশন চুলা, ওয়্যারলেস চার্জিং, মাইক্রোফোন — সবই ফ্যারাডের আবেশ!",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "মোটর বনাম জেনারেটর",
    title: "এক নজরে পার্থক্য: ডিসি মোটর বনাম জেনারেটর!",
    body: (
      <>
        মোটর আর জেনারেটর হলো ঠিক একে অপরের <strong>উল্টো</strong>!{" "}
        <strong>মোটরে</strong> আমরা বিদ্যুৎ শক্তি দিই এবং সেটি ঘুরে{" "}
        <strong>যান্ত্রিক শক্তি</strong> তৈরি করে (ফ্লেমিংয়ের বাম হস্ত নিয়ম)।
        অন্যদিকে <strong>জেনারেটরে</strong> আমরা যান্ত্রিক শক্তি দিয়ে ঘোরাই
        এবং সেটি তৈরি করে <strong>বিদ্যুৎ শক্তি</strong> (ফ্যারাডের আবেশ সূত্র ও
        ফ্লেমিংয়ের ডান হস্ত নিয়ম)!
      </>
    ),
    caption: "মোটর: বিদ্যুৎ ⇒ গতি · জেনারেটর: গতি ⇒ বিদ্যুৎ ✓",
  },
];

export function InductionApplicationsScrollStory() {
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
      data-induction-applications-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-emerald-500 sm:text-[11px]">
                চিত্র · বাস্তব ব্যবহার · {current.badge}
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
              aria-label="তড়িৎ চুম্বকীয় আবেশের বাস্তব ব্যবহার: জেনারেটর, ট্রান্সফরমার, ইনডাকশন চুলা এবং মোটরের সাথে তুলনা"
            >
              {activeStep === 0 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#a7f3d0" fontSize="11.4" fontWeight="700">
                    জেনারেটর: ঘূর্ণন → ফ্লাক্স পরিবর্তন → বিদ্যুৎ!
                  </text>
                  <rect x="44" y="72" width="110" height="74" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.2" />
                  <text x="99" y="106" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="800">টারবাইন ঘূর্ণন</text>
                  <text x="99" y="126" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">পানি / বাষ্প / বাতাস</text>

                  <text x="180" y="114" textAnchor="middle" fill="#38bdf8" fontSize="20" fontWeight="800">→</text>

                  <rect x="206" y="72" width="102" height="74" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.2" />
                  <text x="257" y="106" textAnchor="middle" fill="#7dd3fc" fontSize="10.6" fontWeight="800">কুণ্ডলী + চুম্বক</text>
                  <text x="257" y="126" textAnchor="middle" fill="#bae6fd" fontSize="9">ΔΦ / Δt</text>

                  <text x="334" y="114" textAnchor="middle" fill="#4ade80" fontSize="20" fontWeight="800">→</text>

                  <rect x="360" y="72" width="84" height="74" rx="10" fill="#064e3b" stroke="#4ade80" strokeWidth="2.2" />
                  <text x="402" y="106" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="800">বিদ্যুৎ!</text>
                  <text x="402" y="126" textAnchor="middle" fill="#6ee7b7" fontSize="9">সারা দেশে গ্রিড</text>
                </g>
              )}

              {activeStep === 1 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#fde68a" fontSize="11.4" fontWeight="700">
                    ট্রান্সফরমার: কোনো তারের ছোঁয়া ছাড়াই ভোল্টেজ বদল!
                  </text>
                  {/* Iron frame */}
                  <rect x="112" y="64" width="246" height="106" rx="10" fill="none" stroke="#64748b" strokeWidth="18" />
                  {/* Primary coil left */}
                  {[80, 100, 120, 140].map((cy) => (
                    <line key={cy} x1="94" y1={cy} x2="130" y2={cy} stroke="#f59e0b" strokeWidth="5" />
                  ))}
                  {/* Secondary coil right */}
                  {[74, 90, 106, 122, 138, 154].map((cy) => (
                    <line key={cy} x1="340" y1={cy} x2="376" y2={cy} stroke="#38bdf8" strokeWidth="4.2" />
                  ))}
                  <text x="64" y="114" textAnchor="middle" fill="#fde047" fontSize="9.8" fontWeight="700">মুখ্য</text>
                  <text x="64" y="128" textAnchor="middle" fill="#fde68a" fontSize="8.8">(AC ইন)</text>
                  <text x="408" y="114" textAnchor="middle" fill="#7dd3fc" fontSize="9.8" fontWeight="700">গৌণ</text>
                  <text x="408" y="128" textAnchor="middle" fill="#bae6fd" fontSize="8.8">(আবিষ্ট V)</text>
                  <text x="235" y="120" textAnchor="middle" fill="#a7f3d0" fontSize="9.8" fontWeight="700">পরিবর্তনশীল Φ →</text>
                </g>
              )}

              {activeStep === 2 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#bae6fd" fontSize="11.4" fontWeight="700">
                    আমাদের দৈনন্দিন জীবনে তড়িৎ চুম্বকীয় আবেশ!
                  </text>
                  {[
                    { x: 32, title: "ইনডাকশন চুলা", sub: "হাঁড়ির তলায় তাপ", clr: "#f59e0b" },
                    { x: 174, title: "ওয়্যারলেস চার্জার", sub: "তার ছাড়া চার্জ", clr: "#38bdf8" },
                    { x: 316, title: "মাইক্রোফোন", sub: "শব্দ → বিদ্যুৎ", clr: "#34d399" },
                  ].map((c) => (
                    <g key={c.title}>
                      <rect x={c.x} y="66" width="122" height="106" rx="12" fill="#1e293b" stroke={c.clr} strokeWidth="2.2" />
                      <text x={c.x + 61} y="114" textAnchor="middle" fill={c.clr} fontSize="10.8" fontWeight="800">
                        {c.title}
                      </text>
                      <text x={c.x + 61} y="138" textAnchor="middle" fill="#cbd5e1" fontSize="9.4">
                        {c.sub}
                      </text>
                    </g>
                  ))}
                </g>
              )}

              {activeStep === 3 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#fde68a" fontSize="11.4" fontWeight="700">
                    মোটর বনাম জেনারেটর: ঠিক একে অপরের উল্টো!
                  </text>
                  <rect x="26" y="60" width="198" height="122" rx="12" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.2" />
                  <text x="125" y="90" textAnchor="middle" fill="#7dd3fc" fontSize="12.2" fontWeight="800">মোটর (Motor)</text>
                  <text x="125" y="122" textAnchor="middle" fill="#e2e8f0" fontSize="10.8" fontWeight="700">বিদ্যুৎ ⇒ গতি</text>
                  <text x="125" y="150" textAnchor="middle" fill="#94a3b8" fontSize="9.4">ফ্লেমিং বাম হস্ত নিয়ম</text>

                  <rect x="246" y="60" width="198" height="122" rx="12" fill="#064e3b" stroke="#34d399" strokeWidth="2.2" />
                  <text x="345" y="90" textAnchor="middle" fill="#6ee7b7" fontSize="12.2" fontWeight="800">জেনারেটর (Generator)</text>
                  <text x="345" y="122" textAnchor="middle" fill="#ecfdf5" fontSize="10.8" fontWeight="700">গতি ⇒ বিদ্যুৎ</text>
                  <text x="345" y="150" textAnchor="middle" fill="#a7f3d0" fontSize="9.4">ফ্যারাডের আবেশ সূত্র</text>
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
