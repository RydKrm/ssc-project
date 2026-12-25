"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface RayStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: RayStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "আলফা (α) রশ্মি",
    title: "আলফা (α) রশ্মি: ভারী নিউক্লিয়াস যখন ৪ কণার গুচ্ছ ছুড়ে ফেলে!",
    body: (
      <>
        একটি নিউক্লিয়াস যখন অতিরিক্ত <strong>ভারী</strong> হয়ে যায় (সাধারণত{" "}
        <span className="font-mono text-[0.92em]">Z &gt; 82</span>, যেমন
        ইউরেনিয়াম-২৩৮), তখন সবল নিউক্লীয় বল তার পুরো আয়তন ধরে রাখতে পারে না।
        তাই আকার ও চার্জ দ্রুত কমাতে সেটি <strong>২টি প্রোটন ও ২টি নিউট্রনের</strong>{" "}
        অত্যন্ত স্থিতিশীল একটি গুচ্ছ (যা আসলে হিলিয়াম-৪ নিউক্লিয়াস,{" "}
        <span className="font-mono text-[0.92em]">⁴₂He</span>) ছুড়ে ফেলে! ফলে
        পরমাণুটির পারমাণবিক সংখ্যা <strong>২ কমে</strong> এবং ভরসংখ্যা{" "}
        <strong>৪ কমে</strong>।
      </>
    ),
    caption: "α কণা = ২ প্রোটন + ২ নিউট্রন (চার্জ +2, ভর 4) → ভারী নিউক্লিয়াস ছোট হয় ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "বিটা (β⁻) রশ্মি",
    title: "বিটা (β⁻) রশ্মি: নিউক্লিয়াসের ভেতরে নিউট্রন বদলে প্রোটন!",
    body: (
      <>
        নিউক্লিয়াসে যখন প্রোটনের তুলনায় <strong>নিউট্রন বেশি</strong> হয়ে
        যায় (যেমন কার্বন-১৪), তখন{" "}
        <strong>দুর্বল নিউক্লীয় বলের (Weak Nuclear Force)</strong> প্রভাবে
        একটি অতিরিক্ত নিউট্রন রূপান্তরিত হয় <strong>১টি প্রোটন + ১টি ইলেকট্রন (β⁻)
        + ১টি অ্যান্টিনিউট্রিনো (ν̄ₑ)</strong>-এ! প্রোটনটি ভেতরেই থেকে যায় আর
        উচ্চগতির ইলেকট্রনটি বাইরে ছিটকে আসে।{" "}
        <em>
          (সাবধান: বিটা কণাটি পরমাণুর বাইরের কক্ষপথ থেকে আসে না — এটি নিউক্লিয়াসের
          ভেতরেই তৈরি হয়!)
        </em>{" "}
        এতে ভরসংখ্যা (<strong>A</strong>) একই থাকে, তবে পারমাণবিক সংখ্যা{" "}
        <strong>১ বেড়ে</strong> যায়।
      </>
    ),
    caption: "n → p + e⁻ + ν̄ₑ · ভরসংখ্যা একই, প্রোটন সংখ্যা ১ বাড়ে (চার্জ −1) ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "গামা (γ) রশ্মি",
    title: "গামা (γ) রশ্মি: কোনো কণা নয় — অতি উচ্চ শক্তির আলোর তরঙ্গ!",
    body: (
      <>
        আলফা বা বিটা ক্ষয়ের পর নতুন তৈরি নিউক্লিয়াসটি প্রায়ই অতিরিক্ত শক্তি
        নিয়ে <strong>উত্তেজিত (Excited)</strong> অবস্থায় থাকে! পরমাণুর
        ইলেকট্রন যেমন ওপরের স্তর থেকে নিচে নেমে আলো ছাড়ে, ঠিক তেমনি উত্তেজিত
        নিউক্লিয়াসও স্থিতিশীল নিম্ন শক্তিস্তরে নামার সময় কোনো কণা নয় — বরং
        অতি উচ্চ শক্তির <strong>তড়িৎচুম্বকীয় তরঙ্গ (ফোটন)</strong> নির্গত করে!
        একেই বলে <strong>গামা (γ) রশ্মি</strong>। এতে ভর বা প্রোটন সংখ্যা
        একবিন্দুও বদলায় না!
      </>
    ),
    caption: "γ রশ্মি = চার্জহীন, ভরহীন ফোটন · Z ও A কোনোটিই বদলায় না ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "তড়িৎক্ষেত্রে বাঁকানো",
    title: "তড়িৎক্ষেত্র দিলে তিনটি রশ্মি তিন দিকে চলে যায়!",
    body: (
      <>
        চার্জ ও ভরের পার্থক্য দেখার সবচেয়ে সুন্দর পরীক্ষা! দুটি বিপরীত চার্জযুক্ত
        পাতের মাঝ দিয়ে রশ্মি তিনটি পাঠালে: ধনাত্মক ও ভারী <strong>α</strong>{" "}
        রশ্মি ঋণাত্মক (<strong>−</strong>) পাতের দিকে <strong>অল্প বাঁকে</strong>;
        ঋণাত্মক ও অতি হালকা <strong>β⁻</strong> রশ্মি ধনাত্মক (<strong>+</strong>)
        পাতের দিকে <strong>অনেক বেশি বাঁকে</strong>; আর চার্জহীন{" "}
        <strong>γ</strong> রশ্মি একদম <strong>সোজা</strong> বেরিয়ে যায়!
      </>
    ),
    caption: "α (+, ভারী) ⇒ − পাতের দিকে অল্প বাঁকে · β (−, হালকা) ⇒ + দিকে বেশি · γ ⇒ সোজা ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "ভেদনক্ষমতা",
    title: "কোন রশ্মি কতদূর ভেদ করতে পারে? (কাগজ বনাম অ্যালুমিনিয়াম বনাম সিসা)",
    body: (
      <>
        <strong>আলফা (α)</strong> কণা বেশ বড় ও ভারী বলে পথে সহজেই পরমাণুর সাথে
        ধাক্কা খেয়ে শক্তি হারায় — তাই এক টুকরো সাধারণ <strong>কাগজ</strong> বা
        ত্বকই একে থামিয়ে দেয় (তবে আয়নায়ন ক্ষমতা সবচেয়ে বেশি!)।{" "}
        <strong>বিটা (β)</strong> রশ্মি কাগজ ভেদ করলেও কয়েক মিলিমিটার{" "}
        <strong>অ্যালুমিনিয়াম পাত</strong> একে আটকে দেয়। আর{" "}
        <strong>গামা (γ)</strong> রশ্মি ভরহীন ও চার্জহীন বলে সবচেয়ে বেশি ভেদ
        করে — একে থামাতে মোটা <strong>সিসার (Lead) পাত</strong> বা পুরু
        কংক্রিটের দেয়াল লাগে!
      </>
    ),
    caption: "ভেদনক্ষমতা: γ ≫ β > α · আয়নায়ন ক্ষমতা: α > β > γ ✓",
  },
];

export function AlphaBetaGammaScrollStory() {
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

      const emit = root.querySelector<SVGElement>(".abg-emit");
      if (emit && activeStep <= 2) {
        tlRef.current = gsap.timeline({ repeat: -1 }).fromTo(
          emit,
          { x: 0, opacity: 1 },
          { x: 186, opacity: 0.2, duration: 1.5, ease: "power1.out" }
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
      data-alpha-beta-gamma-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-rose-500 sm:text-[11px]">
                GSAP অ্যানিমেশন · α, β ও γ রশ্মি · {current.badge}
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
              aria-label="আলফা, বিটা ও গামা ক্ষয়ের প্রক্রিয়া, তড়িৎক্ষেত্রে বাঁকানো এবং কাগজ, অ্যালুমিনিয়াম ও সিসার ভেদনক্ষমতা"
            >
              {/* Step 0: Alpha Decay */}
              {activeStep === 0 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#fde68a" fontSize="11.2" fontWeight="700">
                    আলফা (α) ক্ষয়: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He (α)
                  </text>
                  <circle cx="136" cy="116" r="46" fill="#450a0a" stroke="#fb7185" strokeWidth="2.6" />
                  <text x="136" y="114" textAnchor="middle" fill="#fecdd3" fontSize="13" fontWeight="800">²³⁸U</text>
                  <text x="136" y="132" textAnchor="middle" fill="#fda4af" fontSize="9.4">Z = 92</text>
                  <g className="abg-emit">
                    <circle cx="198" cy="108" r="9" fill="#e11d48" />
                    <circle cx="212" cy="108" r="9" fill="#64748b" />
                    <circle cx="198" cy="122" r="9" fill="#64748b" />
                    <circle cx="212" cy="122" r="9" fill="#e11d48" />
                    <text x="205" y="92" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="800">α (⁴₂He)</text>
                  </g>
                  <text x="235" y="192" textAnchor="middle" fill="#cbd5e1" fontSize="9.8">
                    ২টি প্রোটন + ২টি নিউট্রনের স্থিতিশীল গুচ্ছ বাইরে বেরিয়ে যায় ✓
                  </text>
                </g>
              )}

              {/* Step 1: Beta Decay */}
              {activeStep === 1 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#7dd3fc" fontSize="11.2" fontWeight="700">
                    বিটা (β⁻) ক্ষয়: n → p⁺ + e⁻ (β⁻) + ν̄ₑ
                  </text>
                  <circle cx="136" cy="116" r="44" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.6" />
                  <text x="136" y="114" textAnchor="middle" fill="#bae6fd" fontSize="13" fontWeight="800">¹⁴C</text>
                  <text x="136" y="132" textAnchor="middle" fill="#7dd3fc" fontSize="9.4">6p, 8n → 7p, 7n</text>
                  <g className="abg-emit">
                    <circle cx="204" cy="116" r="10" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.5" />
                    <text x="204" y="120" textAnchor="middle" fill="#082f49" fontSize="10" fontWeight="800">β⁻</text>
                  </g>
                  <text x="235" y="192" textAnchor="middle" fill="#bae6fd" fontSize="9.8">
                    ¹⁴₆C → ¹⁴₇N + e⁻ + ν̄ₑ (ইলেকট্রনটি নিউক্লিয়াসেই তৈরি হয়!)
                  </text>
                </g>
              )}

              {/* Step 2: Gamma Decay */}
              {activeStep === 2 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#a7f3d0" fontSize="11.2" fontWeight="700">
                    গামা (γ) ক্ষয়: উত্তেজিত নিউক্লিয়াস থেকে অতি উচ্চ শক্তির ফোটন!
                  </text>
                  <circle cx="136" cy="116" r="44" fill="#064e3b" stroke="#4ade80" strokeWidth="2.6" />
                  <text x="136" y="114" textAnchor="middle" fill="#a7f3d0" fontSize="13" fontWeight="800">X*</text>
                  <text x="136" y="132" textAnchor="middle" fill="#6ee7b7" fontSize="9">উত্তেজিত → স্থিতিশীল</text>
                  <g className="abg-emit">
                    <path
                      d="M 190 116 Q 200 100 210 116 T 230 116 T 250 116"
                      fill="none"
                      stroke="#4ade80"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    <text x="220" y="96" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="800">γ ফোটন</text>
                  </g>
                  <text x="235" y="192" textAnchor="middle" fill="#86efac" fontSize="9.8">
                    কোনো কণা নয়, তাই Z ও A অপরিবর্তিত থাকে ✓
                  </text>
                </g>
              )}

              {/* Step 3: Deflection in electric field */}
              {activeStep === 3 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#fde68a" fontSize="11.2" fontWeight="700">
                    তড়িৎক্ষেত্রে রশ্মিগুলোর বাঁকানো (চার্জ ও ভরের পরীক্ষা)
                  </text>
                  {/* Source box */}
                  <rect x="28" y="98" width="54" height="36" rx="6" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
                  <text x="55" y="120" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700">উৎস</text>
                  {/* + plate top, - plate bottom */}
                  <rect x="134" y="44" width="180" height="14" rx="3" fill="#e11d48" />
                  <text x="224" y="54" textAnchor="middle" fill="#fff" fontSize="9.2" fontWeight="800">+ + + + পাত</text>
                  <rect x="134" y="174" width="180" height="14" rx="3" fill="#2563eb" />
                  <text x="224" y="184" textAnchor="middle" fill="#fff" fontSize="9.2" fontWeight="800">− − − − পাত</text>
                  {/* Beta (bends strongly toward +) */}
                  <path d="M 82 116 Q 210 116 320 64" fill="none" stroke="#38bdf8" strokeWidth="3.2" />
                  <text x="358" y="68" fill="#7dd3fc" fontSize="10.2" fontWeight="800">β⁻ (বেশি বাঁকে)</text>
                  {/* Gamma (straight) */}
                  <line x1="82" y1="116" x2="340" y2="116" stroke="#4ade80" strokeWidth="3.2" />
                  <text x="372" y="120" fill="#86efac" fontSize="10.2" fontWeight="800">γ (সোজা)</text>
                  {/* Alpha (bends slightly toward -) */}
                  <path d="M 82 116 Q 230 116 320 154" fill="none" stroke="#fde047" strokeWidth="3.2" />
                  <text x="362" y="158" fill="#fde047" fontSize="10.2" fontWeight="800">α (অল্প বাঁকে)</text>
                </g>
              )}

              {/* Step 4: Penetration power */}
              {activeStep === 4 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#bae6fd" fontSize="11.2" fontWeight="700">
                    ভেদনক্ষমতার তুলনা: কাগজ → অ্যালুমিনিয়াম → সিসা (Lead)
                  </text>
                  {/* Barriers */}
                  <rect x="164" y="48" width="14" height="138" fill="#e2e8f0" rx="2" />
                  <text x="171" y="202" textAnchor="middle" fill="#e2e8f0" fontSize="9">কাগজ</text>

                  <rect x="262" y="48" width="22" height="138" fill="#64748b" rx="2" />
                  <text x="273" y="202" textAnchor="middle" fill="#cbd5e1" fontSize="8.6">অ্যালুমিনিয়াম</text>

                  <rect x="364" y="48" width="38" height="138" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" rx="2" />
                  <text x="383" y="202" textAnchor="middle" fill="#94a3b8" fontSize="9">সিসা (Lead)</text>

                  {/* Alpha stopped by paper */}
                  <line x1="48" y1="78" x2="164" y2="78" stroke="#fde047" strokeWidth="4" />
                  <text x="72" y="69" fill="#fde047" fontSize="11" fontWeight="800">α রশ্মি</text>

                  {/* Beta stopped by aluminum */}
                  <line x1="48" y1="118" x2="262" y2="118" stroke="#38bdf8" strokeWidth="3.5" />
                  <text x="72" y="109" fill="#7dd3fc" fontSize="11" fontWeight="800">β রশ্মি</text>

                  {/* Gamma attenuated by thick lead */}
                  <line x1="48" y1="158" x2="386" y2="158" stroke="#4ade80" strokeWidth="3.2" strokeDasharray="8 4" />
                  <text x="72" y="149" fill="#86efac" fontSize="11" fontWeight="800">γ রশ্মি</text>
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
