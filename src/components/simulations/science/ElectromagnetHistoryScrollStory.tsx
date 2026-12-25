"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface HistStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: HistStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "১৮২০ · অয়েরস্টেড",
    title: "প্রথম সূত্রপাত: সোজা তারের সামান্য চৌম্বক প্রভাব",
    body: (
      <>
        ১৮২০ সালে বিজ্ঞানী <strong>হ্যান্স ক্রিশ্চিয়ান অয়েরস্টেড</strong> প্রথম
        দেখান যে তামার তারের ভেতর দিয়ে বিদ্যুৎ গেলে তার নিচে রাখা কম্পাসের
        কাঁটা ঘুরে যায়। তবে একটি সাধারণ সোজা তারের তৈরি চৌম্বক ক্ষেত্র ছিল
        অত্যন্ত দুর্বল — সেটি একটি ছোট্ট লোহার পেরেকও ভালো করে তুলতে পারত না!
      </>
    ),
    caption: "১৮২০ (অয়েরস্টেড): বিদ্যুৎ থেকে চুম্বক ক্ষেত্র তৈরি হয়, তবে সোজা তারে তা খুব দুর্বল।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "১৮২০ · অ্যাম্পিয়ার",
    title: "তারকে কুণ্ডলী করলে শক্তি বহুগুণ বেড়ে যায়!",
    body: (
      <>
        অয়েরস্টেডের আবিষ্কারের কয়েক সপ্তাহের মধ্যেই ফরাসি বিজ্ঞানী{" "}
        <strong>আঁদ্রে-মারি অ্যাম্পিয়ার</strong> আরও একটি দারুণ বিষয় দেখান:
        তারটিকে সোজা না রেখে স্প্রিংয়ের মতো <strong>পাকিয়ে কুণ্ডলী (Coil)</strong>{" "}
        বানিয়ে দিলে প্রতিটি পাকের ক্ষেত্র একসাথে যোগ হয়ে আগের চেয়ে অনেক বেশি
        শক্তিশালী চৌম্বক ক্ষেত্র তৈরি করে!
      </>
    ),
    caption: "১৮২০ (অ্যাম্পিয়ার): তারকে কুণ্ডলী আকারে পেঁচিয়ে চৌম্বক শক্তি বাড়ানো সম্ভব হলো।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "১৮২৪ · উইলিয়াম স্টারজন",
    title: "প্রথম কার্যকর তাড়িতচুম্বক: ২০০ গ্রাম ওজনে ৪ কেজি লোহা!",
    body: (
      <>
        ১৮২৪ সালে ইংল্যান্ডের বিজ্ঞানী <strong>উইলিয়াম স্টারজন</strong> প্রথম
        বাস্তবিক <strong>তাড়িতচুম্বক (Electromagnet)</strong> উদ্ভাবন করেন।
        তিনি ঘোড়ার খুরের মতো বাঁকানো বার্নিশ করা একটি{" "}
        <strong>নরম লোহার টুকরোয়</strong> মাত্র <strong>১৮ পাক</strong> খোলা
        তামার তার পেঁচিয়েছিলেন। মাত্র <strong>২০০ গ্রাম</strong> ওজনের সেই
        ছোট্ট যন্ত্রটি বিদ্যুৎ চালু করলেই প্রায় <strong>৪ কেজি</strong> লোহা
        তুলে নিতে পারত — আর বিদ্যুৎ বন্ধ করলেই লোহাটি ঝুপ করে পড়ে যেত!
      </>
    ),
    caption: "১৮২৪ (স্টারজন): নরম লোহা + ১৮ পাক তার = প্রথম বাস্তব তাড়িতচুম্বক ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "১৮৩০ · জোসেফ হেনরি",
    title: "অন্তরক তার ও শত শত পাক: জন্ম হলো আধুনিক সুপার-ম্যাগনেটের!",
    body: (
      <>
        স্টারজনের খোলা তারগুলো একে অপরকে ছুঁয়ে শর্ট সার্কিট হতে পারে বলে বেশি
        পাক দেওয়া যেত না। আমেরিকান বিজ্ঞানী <strong>জোসেফ হেনরি</strong> তারের
        ওপর <strong>সিল্কের অন্তরক আবরণ</strong> দিয়ে একের পর এক শত শত ঘন পাক
        পেঁচাতে সক্ষম হন! এর ফলে তাঁর তাড়িতচুম্বক কয়েক শত কেজি লোহা অনায়াসে
        তুলে নিতে পারত — আর সেখান থেকেই শুরু হয় আজকের{" "}
        <strong>টেলিগ্রাফ, কলিং বেল, ক্রেন ও MRI মেশিনের</strong> যুগ!
      </>
    ),
    caption: "অন্তরক তার + শত শত পাক ⇒ বিশাল শক্তির আধুনিক তাড়িতচুম্বক ✓",
  },
];

export function ElectromagnetHistoryScrollStory() {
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

      const glow = root.querySelector<SVGElement>(".emh-glow");
      if (glow) {
        tlRef.current = gsap.timeline({ repeat: -1, yoyo: true }).fromTo(
          glow,
          { opacity: 0.45 },
          { opacity: 1, duration: 0.8, ease: "sine.inOut" }
        );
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
      data-electromagnet-history-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-amber-500 sm:text-[11px]">
                GSAP অ্যানিমেশন · আবিষ্কারের ইতিহাস · {current.badge}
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
              aria-label="তাড়িতচুম্বক আবিষ্কারের চারটি ঐতিহাসিক ধাপ: অয়েরস্টেড, অ্যাম্পিয়ার, স্টারজন এবং জোসেফ হেনরি"
            >
              {/* Timeline bar */}
              <line x1="56" y1="186" x2="414" y2="186" stroke="#334155" strokeWidth="3" />
              {[
                { x: 64, yr: "১৮২০", lbl: "অয়েরস্টেড" },
                { x: 178, yr: "১৮২০", lbl: "অ্যাম্পিয়ার" },
                { x: 292, yr: "১৮২৪", lbl: "স্টারজন" },
                { x: 406, yr: "১৮৩০", lbl: "হেনরি" },
              ].map((pt, i) => (
                <g key={i}>
                  <circle
                    cx={pt.x}
                    cy="186"
                    r={activeStep === i ? 8 : 5}
                    fill={activeStep >= i ? "#f59e0b" : "#475569"}
                  />
                  <text x={pt.x} y="206" textAnchor="middle" fill={activeStep === i ? "#fde047" : "#94a3b8"} fontSize="8.8" fontWeight="700">
                    {pt.yr} · {pt.lbl}
                  </text>
                </g>
              ))}

              {/* Scene visuals */}
              {activeStep === 0 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#cbd5e1" fontSize="11.2" fontWeight="700">
                    ১৮২০: একটি সোজা তারে খুব দুর্বল চৌম্বক ক্ষেত্র
                  </text>
                  <line x1="88" y1="96" x2="382" y2="96" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" />
                  <circle cx="235" cy="96" r="28" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="6 5" className="emh-glow" />
                  <text x="235" y="148" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">
                    শক্তি: ★☆☆☆☆ (কম্পাস ঘোরে, লোহা তুলতে পারে না)
                  </text>
                </g>
              )}

              {activeStep === 1 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#bae6fd" fontSize="11.2" fontWeight="700">
                    ১৮২০: তার কুণ্ডলী করলে ক্ষেত্রগুলো একসাথে যোগ হয়!
                  </text>
                  {[150, 184, 218, 252, 286, 320].map((cx, i) => (
                    <ellipse key={i} cx={cx} cy="98" rx="13" ry="30" fill="none" stroke="#f59e0b" strokeWidth="3.8" />
                  ))}
                  <line x1="120" y1="98" x2="350" y2="98" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="8 5" className="emh-glow" />
                  <text x="235" y="152" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">
                    শক্তি: ★★☆☆☆ (ক্ষেত্র অনেক বেশি সুসংগঠিত!)
                  </text>
                </g>
              )}

              {activeStep === 2 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#fde68a" fontSize="11.2" fontWeight="700">
                    ১৮২৪ (স্টারজন): নরম লোহা + ১৮ পাক → প্রথম তাড়িতচুম্বক!
                  </text>
                  {/* Horseshoe iron core */}
                  <path
                    d="M 184 128 L 184 82 A 51 42 0 0 1 286 82 L 286 128"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  {/* Copper turns on legs */}
                  {[92, 106, 120].map((cy) => (
                    <g key={cy}>
                      <line x1="168" y1={cy} x2="200" y2={cy} stroke="#f59e0b" strokeWidth="4" />
                      <line x1="270" y1={cy} x2="302" y2={cy} stroke="#f59e0b" strokeWidth="4" />
                    </g>
                  ))}
                  {/* Lifted iron bar */}
                  <rect x="172" y="140" width="126" height="16" rx="4" fill="#334155" stroke="#4ade80" strokeWidth="2" className="emh-glow" />
                  <text x="235" y="152" textAnchor="middle" fill="#86efac" fontSize="9.2" fontWeight="800">৪ কেজি লোহা উত্তোলন!</text>
                  <text x="366" y="106" textAnchor="middle" fill="#fde68a" fontSize="9.6" fontWeight="700">ওজন: ২০০ গ্রাম</text>
                </g>
              )}

              {activeStep === 3 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#86efac" fontSize="11.2" fontWeight="700">
                    ১৮৩০ (জোসেফ হেনরি): সিল্ক-অন্তরক তার + শত শত পাক!
                  </text>
                  <rect x="130" y="72" width="210" height="44" rx="8" fill="#334155" stroke="#4ade80" strokeWidth="2.4" className="emh-glow" />
                  {Array.from({ length: 16 }).map((_, i) => (
                    <line
                      key={i}
                      x1={142 + i * 12}
                      y1="64"
                      x2={142 + i * 12}
                      y2="124"
                      stroke="#f59e0b"
                      strokeWidth="3.2"
                    />
                  ))}
                  <text x="235" y="152" textAnchor="middle" fill="#6ee7b7" fontSize="10.4" fontWeight="800">
                    শক্তি: ★★★★★ (শত শত কেজি লোহা তোলার ক্ষমতা!)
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
