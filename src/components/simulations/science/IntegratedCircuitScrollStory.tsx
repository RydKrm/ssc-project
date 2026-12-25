"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface IcStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: IcStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "নতুন সমস্যা",
    title: "হাজার হাজার আলাদা ট্রানজিস্টর তার দিয়ে জোড়া প্রায় অসম্ভব!",
    body: (
      <>
        ট্রানজিস্টর দারুণ ছোট হলেও একটি জটিল কম্পিউটার বানাতে যখন{" "}
        <strong>লক্ষ লক্ষ ট্রানজিস্টর, রোধ ও ধারক</strong> হাতে তার দিয়ে
        ঝালাই করে জোড়া দিতে হলো, তখন দেখা দিল এক ভয়াবহ জটিলতা — তারের জট,
        আলগা সংযোগ ও বিশাল খরচ! প্রকৌশলীরা এর নাম দিয়েছিলেন{" "}
        <strong>&ldquo;Tyranny of Numbers&rdquo;</strong>।
      </>
    ),
    caption: "আলাদা আলাদা যন্ত্রাংশ তার দিয়ে জোড়া = জট, ত্রুটি ও বিশাল আকার!",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "১৯৫৮–৫৯ · IC আবিষ্কার!",
    title: "ইন্টিগ্রেটেড সার্কিট (IC): একটি চিপের মধ্যেই পুরো সার্কিট!",
    body: (
      <>
        ১৯৫৮–৫৯ সালে বিজ্ঞানী <strong>জ্যাক কিলবি</strong> ও{" "}
        <strong>রবার্ট নয়েস</strong> যুগান্তকারী সমাধানটি বের করলেন: আলাদা
        যন্ত্রাংশ বানিয়ে তার দিয়ে না জুড়ে, একটি একক{" "}
        <strong>সিলিকন ওয়েফার বা চিপের</strong> ওপরই ফোটোলিথোগ্রাফি পদ্ধতিতে
        ট্রানজিস্টর, রোধ ও ধারকগুলোকে <strong>একসাথে খোদাই করে</strong> বানিয়ে
        ফেলো! একেই বলে <strong>ইন্টিগ্রেটেড সার্কিট (Integrated Circuit বা IC / মাইক্রোচিপ)</strong>!
      </>
    ),
    caption: "একটি আঙুলের নখের সমান সিলিকন চিপেই পুরো সার্কিট তৈরি ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "মুরের সূত্র ও VLSI",
    title: "কয়েকটি থেকে কোটি কোটি ও বিলিয়ন ট্রানজিস্টর!",
    body: (
      <>
        শুরুর দিকের IC-তে মাত্র কয়েকটি ট্রানজিস্টর ছিল (SSI)। এরপর প্রযুক্তি
        এগোতে এগোতে এলো MSI, LSI এবং <strong>VLSI (Very Large Scale Integration)</strong>!
        আজকের একটি আধুনিক স্মার্টফোন বা কম্পিউটারের প্রসেসরে আঙুলের নখের চেয়েও
        ছোট জায়গায় বসানো থাকে <strong>বিলিয়ন বিলিয়ন (শত কোটি!)</strong>{" "}
        ট্রানজিস্টর — প্রতিটির আকার মাত্র কয়েক ন্যানোমিটার!
      </>
    ),
    caption: "SSI (কয়েকটি) → MSI → LSI → VLSI (বিলিয়ন বিলিয়ন ট্রানজিস্টর!) ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "যাত্রার সারসংক্ষেপ",
    title: "ঘর-সমান কম্পিউটার থেকে পকেটের স্মার্টফোন!",
    body: (
      <>
        মাত্র ৮০ বছরের মধ্যেই ইলেকট্রনিকসের তিন প্রজন্ম পুরো পৃথিবীটাকে বদলে
        দিয়েছে: <strong>ভ্যাকুয়াম টিউব</strong> (১৯৪০: ঘর-সমান ENIAC) →{" "}
        <strong>ট্রানজিস্টর</strong> (১৯৫০: ছোট রেডিও ও মেইনফ্রেম) →{" "}
        <strong>ইন্টিগ্রেটেড সার্কিট / মাইক্রোচিপ</strong> (আজ: স্মার্টফোন,
        ল্যাপটপ, উপগ্রহ ও AI)!
      </>
    ),
    caption: "ভ্যাকুয়াম টিউব → ট্রানজিস্টর → ইন্টিগ্রেটেড সার্কিট (IC) ✓",
  },
];

export function IntegratedCircuitScrollStory() {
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
      data-integrated-circuit-story="true"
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
                চিত্র · ইন্টিগ্রেটেড সার্কিট (IC) · {current.badge}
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
              aria-label="ইন্টিগ্রেটেড সার্কিট চিপ এবং ভ্যাকুয়াম টিউব থেকে ট্রানজিস্টর ও IC-তে ইলেকট্রনিকসের ক্রমবিকাশ"
            >
              {activeStep === 0 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#fca5a5" fontSize="11.2" fontWeight="700">
                    তার দিয়ে হাজার হাজার ট্রানজিস্টর জোড়ার জটিলতা!
                  </text>
                  {[
                    [100, 82], [180, 128], [260, 78], [340, 134], [140, 152], [300, 108],
                  ].map(([cx, cy], i) => (
                    <circle key={i} cx={cx} cy={cy} r="14" fill="#334155" stroke="#fb7185" strokeWidth="2" />
                  ))}
                  <path d="M 100 82 L 180 128 L 260 78 L 340 134 M 140 152 L 180 128 L 300 108 L 260 78 M 100 82 L 140 152" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="5 3" />
                  <text x="235" y="192" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontWeight="700">
                    অসংখ্য তার = জট, ত্রুটি ও বিশাল আকার!
                  </text>
                </g>
              )}

              {(activeStep === 1 || activeStep === 2) && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#a7f3d0" fontSize="11.2" fontWeight="700">
                    {activeStep === 1
                      ? "IC চিপ: একটি সিলিকন টুকরোতেই সব যন্ত্রাংশ!"
                      : "VLSI: নখের সমান চিপে বিলিয়ন বিলিয়ন ট্রানজিস্টর!"}
                  </text>
                  {/* Chip pins */}
                  {[174, 198, 222, 246, 270, 294].map((px) => (
                    <g key={px}>
                      <rect x={px} y="56" width="8" height="16" fill="#cbd5e1" rx="1" />
                      <rect x={px} y="150" width="8" height="16" fill="#cbd5e1" rx="1" />
                    </g>
                  ))}
                  {/* IC Body */}
                  <rect x="150" y="72" width="170" height="78" rx="10" fill="#0f172a" stroke="#34d399" strokeWidth="2.8" />
                  {/* Inner silicon die */}
                  <rect x="180" y="88" width="110" height="46" rx="5" fill="#064e3b" stroke="#6ee7b7" strokeWidth="1.8" />
                  <text x="235" y="114" textAnchor="middle" fill="#ecfdf5" fontSize="10.2" fontWeight="800">
                    {activeStep === 1 ? "সিলিকন IC চিপ" : "১০০০+ কোটি ট্রানজিস্টর!"}
                  </text>
                  <text x="235" y="192" textAnchor="middle" fill="#86efac" fontSize="9.8" fontWeight="700">
                    {activeStep === 1
                      ? "১৯৫৮–৫৯ (জ্যাক কিলবি ও রবার্ট নয়েস) ✓"
                      : "অবিশ্বাস্য গতি + অতি কম বিদ্যুৎ খরচ ✓"}
                  </text>
                </g>
              )}

              {activeStep === 3 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#fde68a" fontSize="11.4" fontWeight="700">
                    ইলেকট্রনিকসের তিন যুগ: বিশাল থেকে অতিক্ষুদ্র!
                  </text>
                  {[
                    { x: 26, title: "ভ্যাকুয়াম টিউব", yr: "১৯৪০-এর দশক", sub: "ঘর-সমান কম্পিউটার", clr: "#fb7185" },
                    { x: 174, title: "ট্রানজিস্টর", yr: "১৯৪৭+", sub: "ছোট, ঠান্ডা, টেকসই", clr: "#38bdf8" },
                    { x: 322, title: "মাইক্রোচিপ (IC)", yr: "১৯৫৯–আজ", sub: "পকেটের স্মার্টফোন!", clr: "#34d399" },
                  ].map((c) => (
                    <g key={c.title}>
                      <rect x={c.x} y="56" width="122" height="128" rx="12" fill="#1e293b" stroke={c.clr} strokeWidth="2.4" />
                      <text x={c.x + 61} y="96" textAnchor="middle" fill={c.clr} fontSize="10.8" fontWeight="800">
                        {c.title}
                      </text>
                      <text x={c.x + 61} y="124" textAnchor="middle" fill="#fde68a" fontSize="9.4" fontWeight="700">
                        {c.yr}
                      </text>
                      <text x={c.x + 61} y="152" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
                        {c.sub}
                      </text>
                    </g>
                  ))}
                  <text x="161" y="122" textAnchor="middle" fill="#94a3b8" fontSize="16" fontWeight="800">→</text>
                  <text x="309" y="122" textAnchor="middle" fill="#94a3b8" fontSize="16" fontWeight="800">→</text>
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
