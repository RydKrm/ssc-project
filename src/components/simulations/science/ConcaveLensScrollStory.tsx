"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ConcaveStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: ConcaveStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "অপসারী ধর্ম",
    title: "কেন একে অপসারী লেন্স বলা হয়? (প্রিজমের ধারণা)",
    body: (
      <>
        অবতল লেন্সটিকে ছোট ছোট প্রিজমের সমষ্টি ভাবলে দেখা যায়, এর ওপরের ও নিচের
        প্রিজমগুলোর <strong>ভূমি থাকে বাইরের (প্রান্তের) দিকে</strong> এবং শীর্ষ
        থাকে মাঝের প্রধান অক্ষের দিকে। ফলে প্রধান অক্ষের সমান্তরাল রশ্মিগুলো
        প্রতিসরণের সময় প্রিজমের ভূমির দিকে অর্থাৎ{" "}
        <strong>প্রধান অক্ষ থেকে বাইরের দিকে ছড়িয়ে (অপসারী হয়ে)</strong> পড়ে।
      </>
    ),
    caption: "প্রিজমগুলোর ভূমি বাইরের দিকে → সমান্তরাল রশ্মি ছড়িয়ে পড়ে (অপসারী) ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "ফোকাস ও চিহ্ন",
    title: "অবাস্তব ফোকাস (F), ঋণাত্মক দূরত্ব (−f) ও ক্ষমতা (−D)",
    body: (
      <>
        বাইরের দিকে ছড়িয়ে যাওয়া রশ্মিগুলোকে পেছনে বাড়ালে প্রধান ফোকাস (
        <strong>F</strong>) থেকে বেরিয়ে আসছে বলে মনে হয় — তাই এর ফোকাসটি{" "}
        <strong>অবাস্তব (অসদ)</strong>। প্রচলিত চিহ্ন প্রথা অনুযায়ী এর ফোকাস
        দূরত্ব <strong>ঋণাত্মক (f &lt; 0)</strong> এবং ক্ষমতাও{" "}
        <strong>ঋণাত্মক (−D)</strong>। যেমন কারো চশমার পাওয়ার{" "}
        <span className="font-mono text-[0.92em]">−2.0 D</span> মানে তিনি{" "}
        <span className="font-mono text-[0.92em]">f = −0.5 m (−50 cm)</span>{" "}
        ফোকাস দূরত্বের অবতল লেন্স ব্যবহার করছেন।
      </>
    ),
    caption: "অবাস্তব ফোকাস (F) · −2.0 D ⇒ f = −0.5 m (−50 cm) ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "ব্যবহার",
    title: "অবতল লেন্সের বাস্তব ব্যবহার",
    body: (
      <>
        আলোকে ছড়িয়ে দেওয়ার এই গুণের কারণে{" "}
        <strong>হ্রস্বদৃষ্টি বা ক্ষীণদৃষ্টি (Myopia)</strong> ত্রুটি দূর করার
        চশমায় অবতল লেন্স সবচেয়ে বেশি ব্যবহৃত হয়। এ ছাড়া{" "}
        <strong>দরজার আই-হোল বা পিপহোলে</strong> (ছোট ছিদ্র দিয়ে বাইরের বড় এলাকা
        দেখতে), গ্যালিলিও দূরবীক্ষণ যন্ত্রে, লেজার রশ্মি ছড়িয়ে দেওয়ার যন্ত্রে
        (beam expander) এবং ক্যামেরার জটিল লেন্স সিস্টেমে আলোর বিচ্যুতি সংশোধনে
        এটি ব্যবহৃত হয়।
      </>
    ),
    caption: "হ্রস্বদৃষ্টির চশমায় অবতল লেন্স রশ্মিকে সামান্য ছড়িয়ে রেটিনায় ফোকাস করে ✓",
  },
];

const LX = 235;
const LY = 114;
const F_LEN = 64;

export function ConcaveLensScrollStory() {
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
      const dots = root.querySelectorAll<SVGCircleElement>(".cc-ray-dot");
      if (!dots.length || activeStep !== 0) return;

      const sim = { t: 0 };
      const ys = [72, 92, 136, 156];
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
            const xEnd = LX + 140;
            const yEnd = y0 + ((y0 - LY) / F_LEN) * (xEnd - LX);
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
      data-concave-lens-story="true"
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
                অ্যানিমেশন · অবতল লেন্স (অপসারী)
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
              aria-label="অবতল লেন্সের অপসারী ধর্ম, অবাস্তব ফোকাস ও ব্যবহার"
            >
              <defs>
                <filter id="ccGlow" x="-60%" y="-60%" width="220%" height="220%">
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
                    d={`M ${LX - 18} 40 L ${LX + 18} 40 Q ${LX - 2} ${LY} ${LX + 18} 188 L ${LX - 18} 188 Q ${LX + 2} ${LY} ${LX - 18} 40 Z`}
                    fill="#2dd4bf"
                    fillOpacity="0.28"
                    stroke="#5eead4"
                    strokeWidth="2.2"
                  />

                  <circle cx={LX} cy={LY} r="3.4" fill="#ffffff" />
                  <text x={LX - 10} y={LY + 14} fill="#e2e8f0" fontSize="9.5" fontWeight="700">O</text>

                  <circle cx={LX - F_LEN} cy={LY} r="3.4" fill="#c4b5fd" />
                  <text x={LX - F_LEN} y={LY + 16} textAnchor="middle" fill="#ddd6fe" fontSize="9.5" fontWeight="700">F</text>

                  {activeStep === 0 && (
                    <g>
                      <polygon points={`${LX - 12},46 ${LX + 12},46 ${LX},76`} fill="none" stroke="#fde047" strokeOpacity="0.45" strokeWidth="1" />
                      <polygon points={`${LX - 12},182 ${LX + 12},182 ${LX},152`} fill="none" stroke="#fde047" strokeOpacity="0.45" strokeWidth="1" />
                      {[72, 92, 136, 156].map((y0, i) => {
                        const xEnd = LX + 140;
                        const yEnd = y0 + ((y0 - LY) / F_LEN) * (xEnd - LX);
                        return (
                          <g key={i}>
                            <line x1="42" y1={y0} x2={LX} y2={y0} stroke="#fde047" strokeWidth="2.2" />
                            <line x1={LX} y1={y0} x2={xEnd} y2={yEnd} stroke="#5eead4" strokeWidth="2.2" />
                            <line x1={LX} y1={y0} x2={LX - F_LEN} y2={LY} stroke="#c4b5fd" strokeDasharray="3 3" strokeWidth="1.2" strokeOpacity="0.7" />
                            <circle className="cc-ray-dot" r="3.6" fill="#fde047" filter="url(#ccGlow)" />
                          </g>
                        );
                      })}
                      <text x="235" y="24" textAnchor="middle" fill="#99f6e4" fontSize="10.5" fontWeight="700">
                        রশ্মিগুলো F থেকে ছড়িয়ে পড়ছে বলে মনে হয় (অপসারী) ✓
                      </text>
                    </g>
                  )}

                  {activeStep === 1 && (
                    <g>
                      {[72, 156].map((y0, i) => (
                        <g key={i}>
                          <line x1="56" y1={y0} x2={LX} y2={y0} stroke="#fde047" strokeWidth="2" />
                          <line x1={LX} y1={y0} x2={LX + 120} y2={y0 + ((y0 - LY) / F_LEN) * 120} stroke="#5eead4" strokeWidth="2" />
                          <line x1={LX} y1={y0} x2={LX - F_LEN} y2={LY} stroke="#c4b5fd" strokeDasharray="4 3" strokeWidth="1.7" />
                        </g>
                      ))}
                      <circle cx={LX - F_LEN} cy={LY} r="6.5" fill="none" stroke="#c4b5fd" strokeWidth="1.8" />
                      <line x1={LX - F_LEN} y1="146" x2={LX} y2="146" stroke="#c4b5fd" strokeWidth="1.8" />
                      <text x={LX - F_LEN / 2} y="162" textAnchor="middle" fill="#ddd6fe" fontSize="9.8" fontWeight="700">f &lt; 0</text>
                      <text x="235" y="24" textAnchor="middle" fill="#ddd6fe" fontSize="10.3" fontWeight="700">
                        অবাস্তব ফোকাস (F) · −2.0 D ⇒ f = −0.5 m (−50 cm)
                      </text>
                    </g>
                  )}
                </g>
              ) : (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">
                    হ্রস্বদৃষ্টির চশমায় অবতল লেন্স (রেটিনায় ফোকাস!)
                  </text>
                  <path d="M 134 68 L 150 68 Q 141 114 150 160 L 134 160 Q 143 114 134 68 Z" fill="#2dd4bf" fillOpacity="0.45" stroke="#5eead4" strokeWidth="2" />
                  <text x="142" y="182" textAnchor="middle" fill="#5eead4" fontSize="9.5" fontWeight="700">অবতল লেন্স</text>
                  <circle cx="316" cy="114" r="56" fill="#0f172a" stroke="#cbd5e1" strokeWidth="2.2" />
                  <path d="M 268 82 Q 254 114 268 146" fill="#38bdf8" fillOpacity="0.25" stroke="#bae6fd" strokeWidth="1.5" />
                  <line x1="36" y1="96" x2="142" y2="96" stroke="#fde047" strokeWidth="2.2" />
                  <line x1="36" y1="132" x2="142" y2="132" stroke="#fde047" strokeWidth="2.2" />
                  <line x1="142" y1="96" x2="262" y2="84" stroke="#5eead4" strokeWidth="2.2" />
                  <line x1="142" y1="132" x2="262" y2="144" stroke="#5eead4" strokeWidth="2.2" />
                  <line x1="262" y1="84" x2="371" y2="114" stroke="#4ade80" strokeWidth="2.2" />
                  <line x1="262" y1="144" x2="371" y2="114" stroke="#4ade80" strokeWidth="2.2" />
                  <circle cx="371" cy="114" r="4.5" fill="#4ade80" />
                  <text x="384" y="118" fill="#bbf7d0" fontSize="9.8" fontWeight="700">রেটিনা ✓</text>
                  <text x="235" y="210" textAnchor="middle" fill="#cbd5e1" fontSize="9.8">
                    এছাড়া দরজার পিপহোল, গ্যালিলিও টেলিস্কোপ ও লেজার বিম এক্সপ্যান্ডারে ব্যবহৃত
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
