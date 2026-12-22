"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ElectroscopeStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: ElectroscopeStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "গঠন ও পরিচিতি",
    title: "স্বর্ণপাত তড়িৎবীক্ষণ যন্ত্রের গঠন (Gold-leaf Electroscope)",
    body: (
      <>
        কোনো বস্তুতে <strong>চার্জ আছে কি না</strong> এবং থাকলে সেটি{" "}
        <strong>ধনাত্মক না ঋণাত্মক</strong> — তা নির্ণয় করার সহজ যন্ত্রটিই হলো{" "}
        <strong>তড়িৎবীক্ষণ যন্ত্র (Electroscope)</strong>। এর একদম ওপরে থাকে
        একটি <strong>ধাতব চাকতি (বা গোলক)</strong>, যা একটি{" "}
        <strong>অন্তরক ছিপির (কর্ক বা রবার)</strong> ভেতর দিয়ে কাচের পাত্রের
        ভেতরে নামানো <strong>ধাতব দণ্ডের</strong> সাথে যুক্ত থাকে। দণ্ডের নিচের
        প্রান্তে পাশাপাশি ঝুলানো থাকে অত্যন্ত পাতলা ও হালকা{" "}
        <strong>দুটি সোনার পাত</strong> (Gold Leaves)। কাচের পাত্রটি পাত
        দুটিকে বাতাসের ঝাপটা ও আর্দ্রতা থেকে রক্ষা করে। সাধারণ নিরপেক্ষ অবস্থায়
        পাত দুটি প্রায় গায়ে গায়ে লেগে থাকে।
      </>
    ),
    caption: "নিরপেক্ষ অবস্থা: সোনার পাত দুটিতে কোনো চার্জ নেই → কাছাকাছি ঝুলে আছে।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "চার্জের অস্তিত্ব",
    title: "আহিত বস্তু কাছে আনলেই পাত দুটি ফাঁক হয়ে যায়!",
    body: (
      <>
        এবার একটি <strong>ঋণাত্মক (−) চার্জযুক্ত রড</strong> ধাতব চাকতির কাছে
        আনো। আবেশের ফলে চাকতির মুক্ত ইলেকট্রনগুলো (<strong>−</strong>)
        বিকর্ষিত হয়ে ধাতব দণ্ড বেয়ে নিচের <strong>দুটি সোনার পাতেই</strong>{" "}
        নেমে যায়। ফলে পাত দুটিই <strong>একই জাতীয় (−) চার্জ</strong> পায় — আর
        আমরা জানি সমধর্মী চার্জ পরস্পরকে <strong>বিকর্ষণ</strong> করে! এই
        বিকর্ষণের কারণেই পাত দুটি <strong>ফাঁক হয়ে যায়</strong>। বস্তুতে চার্জ
        যত বেশি হবে, পাত দুটির ফাঁকও তত বেশি হবে!
      </>
    ),
    caption: "দুটি সোনার পাতেই একই চার্জ (−) ⇒ বিকর্ষণের কারণে পাত দুটি ফাঁক হয়ে যায় ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "একই জাতীয় চার্জ",
    title: "চার্জের প্রকৃতি নির্ণয়: ফাঁক বেড়ে গেলে একই চার্জ!",
    body: (
      <>
        কোনো অজানা বস্তুতে ঠিক <strong>কোন চার্জ</strong> আছে তা জানতে হলে
        তড়িৎবীক্ষণ যন্ত্রটিকে আগে থেকেই একটি <strong>জানা চার্জে</strong> (যেমন
        এখানে <strong>ধনাত্মক `+` চার্জে</strong>) আহিত করে রাখতে হয় — ফলে
        পাত দুটি আগে থেকেই কিছুটা ফাঁক হয়ে থাকে। এবার অজানা একটি বস্তু চাকতির
        কাছে আনলে যদি দেখা যায় পাত দুটি <strong>আগের চেয়ে আরও বেশি ফাঁক</strong>{" "}
        হয়ে গেছে, তবে নিশ্চিতভাবে বোঝা যায় বস্তুটিতে যন্ত্রের{" "}
        <strong>একই জাতীয় চার্জ (+)</strong> আছে! (কারণ ধনাত্মক বস্তুটি নিচের
        পাত থেকে আরও কিছু ইলেকট্রন ওপরে চাকতিতে টেনে আনে, ফলে পাতে `+` চার্জ
        বেড়ে গিয়ে বিকর্ষণ আরও বেড়ে যায়।)
      </>
    ),
    caption: "জানা (+) যন্ত্রে (+) বস্তু আনলে → পাতে (+) চার্জ বাড়ে → ফাঁক আরও বেড়ে যায় ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "বিপরীত চার্জ",
    title: "ফাঁক কমে এলে বুঝতে হবে বস্তুটিতে বিপরীত চার্জ আছে!",
    body: (
      <>
        এবার ওই আগে থেকে <strong>ধনাত্মক (+)</strong> চার্জে আহিত যন্ত্রটির
        চাকতির কাছে যদি একটি <strong>ঋণাত্মক (−)</strong> বস্তু আনা হয়, তবে
        চাকতির মুক্ত ইলেকট্রনগুলো বিকর্ষিত হয়ে নিচের সোনার পাতে নেমে আসে। এতে
        পাতের ধনাত্মক চার্জ কিছুটা <strong>প্রশমিত</strong> হয়ে যায় এবং
        বিকর্ষণ কমে যাওয়ায় পাত দুটির <strong>ফাঁক কমে আসে</strong> (কাছে চলে
        আসে)। এভাবেই নিচের বাটনে ক্লিক করে নিজেই পরীক্ষা করে নাও কখন ফাঁক বাড়ে আর
        কখন কমে!
      </>
    ),
    caption: "জানা (+) যন্ত্রে (−) বস্তু আনলে → পাতে (+) চার্জ কমে → ফাঁক কমে আসে ✓",
  },
];

// Pivot of the two gold leaves inside the glass jar
const PX = 235;
const PY = 134;
const LEAF_LEN = 46;

function leafCoords(spreadDeg: number) {
  const rad = (spreadDeg * Math.PI) / 180;
  return {
    lx: PX - LEAF_LEN * Math.sin(rad),
    ly: PY + LEAF_LEN * Math.cos(rad),
    rx: PX + LEAF_LEN * Math.sin(rad),
    ry: PY + LEAF_LEN * Math.cos(rad),
  };
}

export function ElectroscopeScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [testSign, setTestSign] = useState<"pos" | "neg">("pos");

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

      setActiveStep((prev) => {
        if (prev !== closestIdx) {
          if (closestIdx === 2) setTestSign("pos");
          if (closestIdx === 3) setTestSign("neg");
          return closestIdx;
        }
        return prev;
      });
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

  // Determine exact spread angle of the two gold leaves
  const targetSpread =
    activeStep === 0
      ? 5
      : activeStep === 1
        ? 30
        : testSign === "pos"
          ? 42
          : 12;

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const root = stageRef.current;
      if (!root) return;
      const leftLeaf = root.querySelector<SVGLineElement>(".el-leaf-l");
      const rightLeaf = root.querySelector<SVGLineElement>(".el-leaf-r");
      if (!leftLeaf || !rightLeaf) return;

      const state = { deg: Number(leftLeaf.dataset.deg ?? 5) };
      tlRef.current = gsap.timeline().to(state, {
        deg: targetSpread,
        duration: 0.7,
        ease: "power2.out",
        onUpdate: () => {
          const c = leafCoords(state.deg);
          leftLeaf.setAttribute("x2", c.lx.toFixed(1));
          leftLeaf.setAttribute("y2", c.ly.toFixed(1));
          rightLeaf.setAttribute("x2", c.rx.toFixed(1));
          rightLeaf.setAttribute("y2", c.ry.toFixed(1));
          leftLeaf.dataset.deg = String(state.deg);
        },
      });
    },
    { scope: stageRef, dependencies: [targetSpread, activeStep], revertOnUpdate: false }
  );

  const current = STEPS[activeStep] ?? STEPS[0];
  const initC = leafCoords(5);
  const showTestRod = activeStep >= 1;
  const rodIsNeg = activeStep === 1 || (activeStep >= 2 && testSign === "neg");

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    if (idx === 2) setTestSign("pos");
    if (idx === 3) setTestSign("neg");
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-electroscope-story="true"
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
                অ্যানিমেশন · স্বর্ণপাত তড়িৎবীক্ষণ যন্ত্র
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

          {/* Interactive rod sign buttons on Steps 2 & 3 */}
          {activeStep >= 2 && (
            <div className="mb-2 flex items-center justify-between gap-2 rounded-xl border border-border bg-surface-muted/50 px-2.5 py-1.5 sm:mb-3 sm:px-3">
              <span className="text-[10px] font-semibold text-muted sm:text-[11px]">
                যন্ত্র: <strong className="text-rose-400">ধনাত্মক (+)</strong>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTestSign("pos")}
                  className={cn(
                    "cursor-pointer rounded-md px-2 py-0.5 text-[10.5px] font-semibold transition-colors",
                    testSign === "pos"
                      ? "bg-rose-500 text-white"
                      : "bg-surface text-muted hover:text-foreground"
                  )}
                >
                  + বস্তু আনো
                </button>
                <button
                  type="button"
                  onClick={() => setTestSign("neg")}
                  className={cn(
                    "cursor-pointer rounded-md px-2 py-0.5 text-[10.5px] font-semibold transition-colors",
                    testSign === "neg"
                      ? "bg-purple-600 text-white"
                      : "bg-surface text-muted hover:text-foreground"
                  )}
                >
                  − বস্তু আনো
                </button>
              </div>
            </div>
          )}

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 232"
              className="h-auto w-full"
              role="img"
              aria-label="স্বর্ণপাত তড়িৎবীক্ষণ যন্ত্রের গঠন এবং চার্জের অস্তিত্ব ও প্রকৃতি নির্ণয়"
            >
              {/* Glass jar */}
              <rect
                x="170"
                y="94"
                width="130"
                height="112"
                rx="14"
                fill="#0c2238"
                fillOpacity="0.48"
                stroke="#7dd3fc"
                strokeOpacity="0.6"
                strokeWidth="2"
              />
              {/* Jar base */}
              <rect x="156" y="204" width="158" height="10" rx="4" fill="#475569" />

              {/* Insulating cork stopper */}
              <rect x="216" y="84" width="38" height="18" rx="4" fill="#92400e" stroke="#f59e0b" strokeWidth="1" />

              {/* Metal rod going down */}
              <line x1={PX} y1="68" x2={PX} y2={PY} stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />

              {/* Top metal disc / knob */}
              <rect x="200" y="58" width="70" height="12" rx="6" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="1.4" />

              {/* Gold leaves (animated via GSAP) */}
              <line
                className="el-leaf-l"
                data-deg="5"
                x1={PX}
                y1={PY}
                x2={initC.lx}
                y2={initC.ly}
                stroke="#facc15"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <line
                className="el-leaf-r"
                data-deg="5"
                x1={PX}
                y1={PY}
                x2={initC.rx}
                y2={initC.ry}
                stroke="#facc15"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <circle cx={PX} cy={PY} r="4.5" fill="#e2e8f0" />

              {/* Charges shown on disc & leaves */}
              {activeStep === 1 && (
                <g fontSize="13" fontWeight="800" textAnchor="middle">
                  <text x="215" y="53" fill="#fda4af">+</text>
                  <text x="235" y="53" fill="#fda4af">+</text>
                  <text x="255" y="53" fill="#fda4af">+</text>
                  <text x="200" y="168" fill="#7dd3fc">−</text>
                  <text x="270" y="168" fill="#7dd3fc">−</text>
                </g>
              )}

              {activeStep >= 2 && (
                <g fontSize="13" fontWeight="800" textAnchor="middle">
                  <text x="214" y="53" fill={testSign === "pos" ? "#7dd3fc" : "#fda4af"}>
                    {testSign === "pos" ? "−" : "+"}
                  </text>
                  <text x="256" y="53" fill={testSign === "pos" ? "#7dd3fc" : "#fda4af"}>
                    {testSign === "pos" ? "−" : "+"}
                  </text>
                  <text x={testSign === "pos" ? 190 : 210} y="166" fill="#fda4af">
                    {testSign === "pos" ? "+ +" : "+"}
                  </text>
                  <text x={testSign === "pos" ? 280 : 260} y="166" fill="#fda4af">
                    {testSign === "pos" ? "+ +" : "+"}
                  </text>
                </g>
              )}

              {/* Approaching charged rod on Steps 1, 2, 3 */}
              {showTestRod && (
                <g>
                  <rect
                    x="185"
                    y="16"
                    width="100"
                    height="24"
                    rx="7"
                    fill={rodIsNeg ? "#3b0764" : "#881337"}
                    stroke={rodIsNeg ? "#c084fc" : "#fb7185"}
                    strokeWidth="1.8"
                  />
                  <text
                    x="235"
                    y="33"
                    textAnchor="middle"
                    fill={rodIsNeg ? "#e9d5ff" : "#ffe4e6"}
                    fontSize="13"
                    fontWeight="800"
                  >
                    {rodIsNeg ? "−  −  −  −" : "+  +  +  +"}
                  </text>
                  <text x="92" y="32" textAnchor="middle" fill={rodIsNeg ? "#ddd6fe" : "#fecdd3"} fontSize="9.8" fontWeight="700">
                    {rodIsNeg ? "ঋণাত্মক বস্তু (−) →" : "ধনাত্মক বস্তু (+) →"}
                  </text>
                </g>
              )}

              {/* Component labels on Step 0 */}
              {activeStep === 0 && (
                <g fontSize="9.5" fontWeight="600">
                  <text x="160" y="66" textAnchor="end" fill="#e2e8f0">ধাতব চাকতি →</text>
                  <text x="160" y="96" textAnchor="end" fill="#fcd34d">অন্তরক ছিপি →</text>
                  <text x="312" y="114" fill="#cbd5e1">← ধাতব দণ্ড</text>
                  <text x="312" y="158" fill="#fde047">← সোনার পাত</text>
                  <text x="312" y="190" fill="#7dd3fc">← কাচের পাত্র</text>
                </g>
              )}

              {/* Live status indicator on right side for Steps 1-3 */}
              {activeStep >= 1 && (
                <g>
                  <rect x="316" y="120" width="140" height="46" rx="9" fill="#0f172a" stroke="#475569" />
                  <text
                    x="386"
                    y="139"
                    textAnchor="middle"
                    fill={activeStep === 2 || (activeStep === 3 && testSign === "pos") ? "#bbf7d0" : activeStep === 1 ? "#fde047" : "#e9d5ff"}
                    fontSize="10"
                    fontWeight="700"
                  >
                    {activeStep === 1
                      ? "পাত দুটি ফাঁক হলো!"
                      : testSign === "pos"
                        ? "ফাঁক আরও বেড়েছে!"
                        : "ফাঁক কমে এসেছে!"}
                  </text>
                  <text x="386" y="155" textAnchor="middle" fill="#cbd5e1" fontSize="9">
                    {activeStep === 1
                      ? "বস্তুটিতে চার্জ আছে ✓"
                      : testSign === "pos"
                        ? "একই জাতীয় (+) চার্জ ✓"
                        : "বিপরীত (−) চার্জ ✓"}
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
