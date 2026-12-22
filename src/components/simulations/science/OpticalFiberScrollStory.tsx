"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface FiberStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: FiberStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "গঠন",
    title: "অপটিক্যাল ফাইবারের তিনটি অংশ: কোর, ক্ল্যাডিং ও জ্যাকেট",
    body: (
      <>
        অপটিক্যাল ফাইবার হলো মানুষের চুলের মতো অত্যন্ত সরু ও নমনীয় কাচ
        (সিলিকা) বা প্লাস্টিকের তন্তু, যা মূলত তিনটি স্তর দিয়ে তৈরি। একদম
        কেন্দ্রে থাকে সবচেয়ে স্বচ্ছ অংশ <strong>কোর (Core)</strong>, যার
        প্রতিসরাঙ্ক বেশি (যেমন{" "}
        <span className="font-mono text-[0.92em]">n₁ ≈ 1.48</span>) — আলো এই
        অংশের ভেতর দিয়েই চলাচল করে। কোরের চারপাশে শক্তভাবে জড়ানো থাকে তুলনামূলক
        কম প্রতিসরাঙ্কের আরেকটি স্বচ্ছ স্তর <strong>ক্ল্যাডিং (Cladding)</strong>{" "}
        (যেমন <span className="font-mono text-[0.92em]">n₂ ≈ 1.46</span>), যা
        কোরের বাইরে একটি নির্দিষ্ট আলোকীয় সীমানা তৈরি করে (ফলে ফাইবারের গায়ে
        পানি, ধুলা বা অন্য ফাইবার লাগলেও আলোর চলাচলে সমস্যা হয় না)। আর সবার
        বাইরে থাকে প্লাস্টিকের সুরক্ষাকারী আবরণ বা <strong>জ্যাকেট (Jacket)</strong>,
        যা ভঙ্গুর তন্তুটিকে আঘাত, টান ও আর্দ্রতা থেকে রক্ষা করে।
      </>
    ),
    caption: "মূল শর্ত পূরণ: ভেতরে ঘন কোর (n₁ ≈ 1.48), বাইরে হালকা ক্ল্যাডিং (n₂ ≈ 1.46)।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "প্রবেশ ও প্রতিফলন",
    title: "প্রতিটি ধাক্কায় পূর্ণ অভ্যন্তরীণ প্রতিফলন (i > θc)!",
    body: (
      <>
        পূর্ণ অভ্যন্তরীণ প্রতিফলনের দুটি শর্তই অপটিক্যাল ফাইবারে নিখুঁতভাবে
        পূরণ হয়। প্রথমত, আলো <strong>ঘন কোর</strong> থেকে{" "}
        <strong>হালকা ক্ল্যাডিং</strong>-এর সীমানায় আঘাত করে (
        <span className="font-mono text-[0.92em]">n₁ &gt; n₂</span>)। যেমন{" "}
        <span className="font-mono text-[0.92em]">n₁ = 1.48</span> ও{" "}
        <span className="font-mono text-[0.92em]">n₂ = 1.46</span> হলে এই
        সীমানার সংকট কোণ দাঁড়ায়{" "}
        <span className="font-mono text-[0.92em]">
          θc = sin⁻¹(1.46/1.48) ≈ 80.6°
        </span>
        । দ্বিতীয়ত, এক প্রান্তে লেজার বা LED দিয়ে আলোকসংকেত এমন একটি সীমিত কোণে
        পাঠানো হয় যাতে কোরের ভেতরে সীমানায় পৌঁছানোর সময় আপতন কোণ{" "}
        <strong>
          সংকট কোণের চেয়ে বড় (
          <span className="font-mono text-[0.92em]">i &gt; θc</span>)
        </strong>{" "}
        থাকে। ফলে আলো ক্ল্যাডিংয়ে বের হতে না পেরে বারবার{" "}
        <strong>প্রতিফলনের সূত্র</strong> মেনে শতভাগ কোরের ভেতরেই প্রতিফলিত
        হয় এবং অত্যন্ত কম শক্তি হারিয়ে এক প্রান্ত থেকে অন্য প্রান্তে ছুটে চলে।
      </>
    ),
    caption: "n₁ > n₂ এবং i > θc (≈ 80.6°) হওয়ায় আলোকসংকেত কোরের ভেতরেই আটকে থাকে ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "বাঁকানো পথ",
    title: "ফাইবার বাঁকালেও আলো সহজে বেরিয়ে যায় না!",
    body: (
      <>
        সাধারণভাবে আলো সোজা পথে চলে বলে মনে হতে পারে যে তারটি বাঁকালেই আলো
        দেয়াল ভেদ করে বেরিয়ে যাবে। কিন্তু অপটিক্যাল ফাইবারকে আলতোভাবে বাঁকালে
        ভেতরের আলোর প্রতিফলন-পথে সামান্য পরিবর্তন এলেও কোর-ক্ল্যাডিং সীমানায়
        আপতন কোণ সাধারণত <strong>সংকট কোণের (θc) চেয়ে বড়ই</strong> থাকে। তাই
        আঁকাবাঁকা পথ ও ভবনের কোণা পেরিয়েও আলোকসংকেত পূর্ণ অভ্যন্তরীণ প্রতিফলনের
        মাধ্যমে অক্ষত অবস্থায় গন্তব্যে পৌঁছে যায়।{" "}
        <em>
          তবে কেবলটি অতিরিক্ত তীক্ষ্ণভাবে বা খুব ছোট ব্যাসার্ধে ভাঁজ করে ফেললে
          কিছু রশ্মির আপতন কোণ সংকট কোণের নিচে নেমে যায় (
          <span className="font-mono text-[0.92em]">i &lt; θc</span>) — তখন
          ওই আলো ক্ল্যাডিংয়ে প্রতিসরিত হয়ে বাইরে লিক হয়ে পড়ে এবং সিগন্যাল দুর্বল
          হয়ে যায় (একে বেন্ডিং লস বলে)।
        </em>
      </>
    ),
    caption: "হালকা বাঁকে i > θc বজায় থাকে → সিগন্যাল অক্ষত; খুব তীক্ষ্ণ ভাঁজে আলো লিক হয়।",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "বাস্তব ব্যবহার",
    title: "সমুদ্রতলের ইন্টারনেট কেবল থেকে মেডিকেল এন্ডোস্কোপি!",
    body: (
      <>
        যোগাযোগ ব্যবস্থায় প্রেরক প্রান্তে কম্পিউটারের বৈদ্যুতিক ডেটাকে (০ ও ১)
        অত্যন্ত দ্রুতগতির আলোকপালসে রূপান্তর করে ফাইবারের ভেতর পাঠানো হয়।
        কোরের মধ্যে আলোর বেগ থাকে প্রায়{" "}
        <span className="font-mono text-[0.92em]">
          v = c/n₁ ≈ 2.03 × 10⁸ m/s
        </span>
        , ফলে মুহূর্তেই হাজার কিলোমিটার দূরে তথ্য পৌঁছে যায় এবং গ্রাহক প্রান্তে
        রিসিভার সেই আলোকে আবার বৈদ্যুতিক ডেটায় ফিরিয়ে আনে। তামার তারের তুলনায়
        এতে শক্তির ক্ষয় অনেক কম এবং তড়িৎচুম্বকীয় বাধার (যেমন বজ্রপাত বা অন্য
        তারের সিগন্যাল) প্রভাব পড়ে না বলেই{" "}
        <strong>হাই-স্পিড ইন্টারনেট (FTTH ও সমুদ্রতলের সাবমেরিন কেবল)</strong>,
        বড় নেটওয়ার্ক ব্যাকবোন এবং চিকিৎসাবিজ্ঞানে শরীরের ভেতর না কেটে দেখার{" "}
        <strong>এন্ডোস্কোপি</strong> যন্ত্রে অপটিক্যাল ফাইবার অপরিহার্য।
      </>
    ),
    caption: "কোরের ভেতরে বেগ ≈ 2.03×10⁸ m/s — কম ক্ষয় ও বাধামুক্ত ডেটা পরিবহন ✓",
  },
];

const STRAIGHT_BOUNCE =
  "M 34 116 L 106 82 L 178 150 L 250 82 L 322 150 L 394 82 L 438 112";

const BENT_BOUNCE =
  "M 34 134 L 96 106 L 154 146 L 218 82 L 284 118 L 352 68 L 418 106 L 440 94";

export function OpticalFiberScrollStory() {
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
      const rayPath = root.querySelector<SVGPathElement>(".of-ray-path");
      const dots = root.querySelectorAll<SVGCircleElement>(".of-pulse-dot");
      if (!rayPath || !dots.length) return;

      const totalLen = rayPath.getTotalLength();
      const sim = { t: 0 };

      const render = () => {
        dots.forEach((dot, idx) => {
          const p = (sim.t * 0.4 + idx * 0.33) % 1;
          const pt = rayPath.getPointAtLength(totalLen * p);
          dot.setAttribute("cx", pt.x.toFixed(1));
          dot.setAttribute("cy", pt.y.toFixed(1));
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
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = STEPS[activeStep] ?? STEPS[0];
  const isBent = activeStep === 2;

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-optical-fiber-story="true"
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
                অ্যানিমেশন · অপটিক্যাল ফাইবার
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
              viewBox="0 0 470 232"
              className="h-auto w-full"
              role="img"
              aria-label="অপটিক্যাল ফাইবারের কোর ও ক্ল্যাডিংয়ের ভেতরে পূর্ণ অভ্যন্তরীণ প্রতিফলন"
            >
              <defs>
                <filter id="ofGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.5" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {!isBent ? (
                <g>
                  {/* Jacket */}
                  <rect x="40" y="42" width="390" height="148" rx="14" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
                  {/* Cladding */}
                  <rect x="40" y="60" width="390" height="112" fill="#0f766e" fillOpacity="0.48" />
                  {/* Core */}
                  <rect x="40" y="80" width="390" height="72" fill="#0284c7" fillOpacity="0.35" stroke="#7dd3fc" strokeWidth="1.2" />

                  {/* Labels */}
                  <text x="235" y="55" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="700">
                    সুরক্ষাকারী জ্যাকেট (Jacket)
                  </text>
                  <text x="235" y="74" textAnchor="middle" fill="#99f6e4" fontSize="9.8" fontWeight="700">
                    ক্ল্যাডিং (কম প্রতিসরাঙ্ক, n₂ ≈ 1.46)
                  </text>
                  <text x="235" y="166" textAnchor="middle" fill="#99f6e4" fontSize="9.5" fontWeight="600">
                    ক্ল্যাডিং (n₂ &lt; n₁)
                  </text>
                  <text x="235" y="121" textAnchor="middle" fill="#e0f2fe" fontSize="10.2" fontWeight="700" opacity={activeStep === 0 ? "1" : "0.28"}>
                    কোর (বেশি প্রতিসরাঙ্ক, n₁ ≈ 1.48)
                  </text>

                  {/* Bouncing light ray */}
                  <path
                    className="of-ray-path"
                    d={STRAIGHT_BOUNCE}
                    fill="none"
                    stroke="#fde047"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={activeStep === 0 ? "0.25" : "1"}
                  />

                  {/* Normal & TIR markers */}
                  {activeStep === 1 &&
                    [106, 250, 394].map((x) => (
                      <g key={x}>
                        <line x1={x} y1="68" x2={x} y2="104" stroke="#4ade80" strokeDasharray="3 3" strokeWidth="1.1" />
                        <text x={x} y="97" textAnchor="middle" fill="#bbf7d0" fontSize="8.2" fontWeight="700">
                          i &gt; θc
                        </text>
                      </g>
                    ))}

                  {activeStep === 3 && (
                    <g>
                      <rect x="6" y="96" width="32" height="40" rx="6" fill="#1e293b" stroke="#fde047" strokeWidth="1" />
                      <text x="22" y="114" textAnchor="middle" fill="#fef08a" fontSize="7.5" fontWeight="700">ডেটা</text>
                      <text x="22" y="125" textAnchor="middle" fill="#fef08a" fontSize="7.5" fontWeight="700">ইনপুট</text>
                      <rect x="432" y="96" width="32" height="40" rx="6" fill="#1e293b" stroke="#4ade80" strokeWidth="1" />
                      <text x="448" y="114" textAnchor="middle" fill="#bbf7d0" fontSize="7.5" fontWeight="700">ডেটা</text>
                      <text x="448" y="125" textAnchor="middle" fill="#bbf7d0" fontSize="7.5" fontWeight="700">আউটপুট</text>
                    </g>
                  )}

                  {[0, 1, 2].map((i) => (
                    <circle key={i} className="of-pulse-dot" r="4.2" fill="#fde047" filter="url(#ofGlow)" opacity={activeStep === 0 ? "0" : "1"} />
                  ))}

                  <text x="235" y="214" textAnchor="middle" fill="#cbd5e1" fontSize="10.2" fontWeight="600">
                    {activeStep === 3
                      ? "হাই-স্পিড ইন্টারনেট, সাবমেরিন কেবল ও এন্ডোস্কোপিতে ব্যবহৃত ✓"
                      : "প্রতিটি ধাক্কায় পূর্ণ অভ্যন্তরীণ প্রতিফলন — আলোর শক্তি প্রায় নষ্ট হয় না"}
                  </text>
                </g>
              ) : (
                /* Step 2: Gently bent fiber */
                <g>
                  <path
                    d="M 28 136 Q 160 156, 235 104 T 444 96"
                    fill="none"
                    stroke="#334155"
                    strokeWidth="92"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 28 136 Q 160 156, 235 104 T 444 96"
                    fill="none"
                    stroke="#0f766e"
                    strokeOpacity="0.65"
                    strokeWidth="70"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 28 136 Q 160 156, 235 104 T 444 96"
                    fill="none"
                    stroke="#0284c7"
                    strokeOpacity="0.48"
                    strokeWidth="48"
                    strokeLinecap="round"
                  />
                  <path
                    className="of-ray-path"
                    d={BENT_BOUNCE}
                    fill="none"
                    stroke="#fde047"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {[0, 1, 2].map((i) => (
                    <circle key={i} className="of-pulse-dot" r="4.2" fill="#fde047" filter="url(#ofGlow)" />
                  ))}
                  <text x="235" y="216" textAnchor="middle" fill="#bbf7d0" fontSize="10.5" fontWeight="700">
                    হালকা বাঁকা পথেও i &gt; θc বজায় থাকে → আলো ভেতরেই আটকে চলে ✓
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
