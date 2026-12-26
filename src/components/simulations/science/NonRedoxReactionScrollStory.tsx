"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface StoryStep {
  id: number;
  tag: string;
  title: string;
  body: string;
  stageCaption: string;
}

const STEPS: StoryStep[] = [
  {
    id: 0,
    tag: "ধাপ ১ · দুই জোড়া আয়ন",
    title: "শুরুতে NaOH এবং HCl — সবার চার্জ আগেই তৈরি আছে!",
    body: "পানিতে মেশানোর পর NaOH ভেঙে থাকে Na⁺ (+1) ও OH⁻ (−1) আয়নে, আর HCl ভেঙে থাকে H⁺ (+1) ও Cl⁻ (−1) আয়নে। লক্ষ করো: বিক্রিয়ার আগেই সবার মাথায় নিজস্ব চার্জ লেখা আছে!",
    stageCaption: "শুরুতে: Na⁺ (+1) + OH⁻ (−1) এবং H⁺ (+1) + Cl⁻ (−1)।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · কোনো e⁻ ওড়ে না!",
    title: "দুটিকে মেশালে তারা কাছে আসে — কিন্তু কোনো ইলেকট্রন হাতবদল হয় না!",
    body: "আগের রেডক্স বিক্রিয়ার সাথে এখানেই আসল পার্থক্য! এখানে Na⁺, OH⁻, H⁺ বা Cl⁻ — কেউই কাউকে একটা ইলেকট্রনও (e⁻) দিচ্ছে না, কারো কাছ থেকে নিচ্ছেও না! শুধু পাশাপাশি দাঁড়িয়ে আছে।",
    stageCaption: "ইলেকট্রন স্থানান্তর = শূন্য (0)! এখানে শুধুই আয়নগুলোর কাছাকাছি আসা।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · শুধু সঙ্গী বদল!",
    title: "OH⁻ আর Cl⁻ কেবল নিজেদের জায়গা (সঙ্গী) বদল করে নেয়!",
    body: "একেবারে নাচের সঙ্গী বদলানোর মতো! Cl⁻ চলে আসে Na⁺-এর পাশে (তৈরি হয় খাদ্যলবণ NaCl), আর OH⁻ চলে যায় H⁺-এর পাশে (তৈরি হয় পানি H₂O)। কোনো পরমাণুর ভেতরের ইলেকট্রন সংখ্যা এক চুলও বদলায়নি!",
    stageCaption: "সঙ্গী অদল-বদল: Na⁺ + Cl⁻ → NaCl এবং H⁺ + OH⁻ → H₂O।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · জারণ সংখ্যা অপরিবর্তিত!",
    title: "তাই এটি নন-রেডক্স বিক্রিয়া (Non-Redox Reaction)!",
    body: "বিক্রিয়ার আগে ও পরে মিলিয়ে দেখো: Na (+1 → +1), Cl (−1 → −1), H (+1 → +1), O (−2 → −2) — কারো জারণ সংখ্যাই বাড়েনি বা কমেনি! তাই কোনো ইলেকট্রন লেনদেন ছাড়া ঘটে যাওয়া এই প্রশমন বিক্রিয়া হলো নন-রেডক্স বিক্রিয়া।",
    stageCaption: "প্রতিটি মৌলের জারণ সংখ্যা অপরিবর্তিত ⇒ নন-রেডক্স বিক্রিয়া নিশ্চিত!",
  },
];

export function NonRedoxReactionScrollStory() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updateActive = () => {
      rafId = null;
      const isDesktop = window.innerWidth >= 768;
      const focalY = window.innerHeight * (isDesktop ? 0.46 : 0.68);
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const dist = Math.abs(centerY - focalY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveStep(closestIdx);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useGSAP(
    () => {
      const oh = ".nr-s-oh";
      const cl = ".nr-s-cl";
      const noE = ".nr-s-no-e";
      const verdict = ".nr-s-verdict";

      if (activeStep === 0) {
        gsap.set([oh, cl], { y: 0 });
        gsap.set(noE, { opacity: 0 });
        gsap.set(verdict, { opacity: 0 });
      } else if (activeStep === 1) {
        gsap.set([oh, cl], { y: 0 });
        gsap.fromTo(noE, { opacity: 0 }, { opacity: 1, duration: 0.45 });
        gsap.set(verdict, { opacity: 0 });
      } else if (activeStep === 2) {
        gsap.to(oh, { y: 66, duration: 0.72, ease: "power2.inOut" });
        gsap.to(cl, { y: -66, duration: 0.72, ease: "power2.inOut" });
        gsap.set(noE, { opacity: 0.45 });
        gsap.set(verdict, { opacity: 0 });
      } else {
        gsap.set(oh, { y: 66 });
        gsap.set(cl, { y: -66 });
        gsap.set(noE, { opacity: 0 });
        gsap.fromTo(verdict, { opacity: 0 }, { opacity: 1, duration: 0.5 });
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];
  const swapped = activeStep >= 2;

  return (
    <div className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8">
      {/* Left column: scrolling step cards */}
      <div className="order-2 space-y-4 md:order-1 md:space-y-12 md:py-6">
        {STEPS.map((item, idx) => {
          const isActive = idx === activeStep;
          const isPassed = idx < activeStep;
          return (
            <button
              key={item.id}
              type="button"
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              onClick={() => {
                setActiveStep(idx);
                stepRefs.current[idx]?.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                });
              }}
              className={cn(
                "block w-full cursor-pointer rounded-2xl border border-l-4 p-4 text-left transition-all duration-200 sm:p-5",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-border-strong"
              )}
            >
              <div className="mb-2 flex items-center gap-2.5">
                <span
                  className={cn(
                    "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition-colors",
                    isActive
                      ? "bg-accent text-white"
                      : isPassed
                        ? "bg-accent/15 text-accent"
                        : "bg-surface-muted text-muted"
                  )}
                >
                  {toBanglaDigits(idx + 1)}
                </span>
                <span
                  className={cn(
                    "text-[11px] font-bold transition-colors",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {item.tag}
                </span>
              </div>

              <div className="text-[15px] font-bold leading-snug text-foreground sm:text-base">
                {item.title}
              </div>

              <div
                className={cn(
                  "mt-1.5 text-[13.5px] leading-relaxed sm:text-sm",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {item.body}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right column: sticky GSAP stage */}
      <div ref={stageRef} className="order-1 story-stage-sticky md:order-2">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-sm sm:p-4 md:p-5">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wide text-accent">
                GSAP অ্যানিমেশন · নন-রেডক্স বিক্রিয়া · ধাপ {toBanglaDigits(activeStep + 1)} / ৪
              </div>
              <div className="mt-0.5 text-xs font-bold text-foreground sm:text-sm">
                {step.title}
              </div>
            </div>

            <div className="flex items-center gap-1">
              {STEPS.map((dot, idx) => (
                <button
                  key={dot.id}
                  type="button"
                  aria-label={`ধাপ ${toBanglaDigits(idx + 1)}`}
                  onClick={() => {
                    setActiveStep(idx);
                    stepRefs.current[idx]?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    });
                  }}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all",
                    idx === activeStep
                      ? "w-5 bg-accent"
                      : idx < activeStep
                        ? "w-2 bg-accent/45"
                        : "w-2 bg-border-strong"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg
              viewBox="0 0 470 220"
              className="mx-auto block w-full max-h-[210px] sm:max-h-none"
              role="img"
              aria-label={`নন-রেডক্স বিক্রিয়ার স্ক্রল অ্যানিমেশন ধাপ ${toBanglaDigits(activeStep + 1)}`}
            >
              <text x={235} y={22} textAnchor="middle" fontSize="11" fontWeight="800" fill={swapped ? "#5eead4" : "#e2e8f0"}>
                {activeStep === 0
                  ? "NaOH + HCl → আগে থেকে সবাই আয়ন অবস্থায় আছে"
                  : activeStep === 1
                    ? "কাছাকাছি এসেছে — কিন্তু কোনো ইলেকট্রন (e⁻) স্থানান্তর নেই!"
                    : activeStep === 2
                      ? "সঙ্গী বদল: Na⁺ পেল Cl⁻ (NaCl) · H⁺ পেল OH⁻ (H₂O)"
                      : "জারণ সংখ্যা বদলায়নি ⇒ নন-রেডক্স বিক্রিয়া!"}
              </text>

              {/* Pair frames */}
              <rect x={118} y={40} width={234} height={54} rx={14} fill="rgba(20,184,166,0.08)" stroke="rgba(45,212,191,0.4)" strokeWidth={1.3} strokeDasharray="4 3" />
              <rect x={118} y={106} width={234} height={54} rx={14} fill="rgba(99,102,241,0.08)" stroke="rgba(129,140,248,0.4)" strokeWidth={1.3} strokeDasharray="4 3" />

              {/* Left fixed ions */}
              <circle cx={166} cy={67} r={20} fill="#38bdf8" stroke="#e0f2fe" strokeWidth={1.6} />
              <text x={166} y={72} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#082f49">
                Na⁺
              </text>
              <text x={108} y={71} textAnchor="end" fontSize="9.8" fontWeight="800" fill="#7dd3fc">
                {activeStep === 3 ? "+1 → +1 ✓" : "Na = +1"}
              </text>

              <circle cx={166} cy={133} r={20} fill="#a78bfa" stroke="#ede9fe" strokeWidth={1.6} />
              <text x={166} y={138} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#2e1065">
                H⁺
              </text>
              <text x={108} y={137} textAnchor="end" fontSize="9.8" fontWeight="800" fill="#c4b5fd">
                {activeStep === 3 ? "+1 → +1 ✓" : "H = +1"}
              </text>

              {/* Moving partners */}
              <g className="nr-s-oh">
                <circle cx={302} cy={67} r={20} fill="#fbbf24" stroke="#fef3c7" strokeWidth={1.6} />
                <text x={302} y={72} textAnchor="middle" fontSize="11" fontWeight="800" fill="#451a03">
                  OH⁻
                </text>
              </g>

              <g className="nr-s-cl">
                <circle cx={302} cy={133} r={20} fill="#fb7185" stroke="#fff1f2" strokeWidth={1.6} />
                <text x={302} y={138} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#4c0519">
                  Cl⁻
                </text>
              </g>

              {/* Right labels */}
              <text x={364} y={71} textAnchor="start" fontSize="9.8" fontWeight="800" fill={swapped ? "#fda4af" : "#fde68a"}>
                {swapped ? (activeStep === 3 ? "Cl: −1→−1 ✓" : "NaCl তৈরি!") : "OH⁻ (−1)"}
              </text>
              <text x={364} y={137} textAnchor="start" fontSize="9.8" fontWeight="800" fill={swapped ? "#fde68a" : "#fda4af"}>
                {swapped ? (activeStep === 3 ? "O: −2→−2 ✓" : "H₂O তৈরি!") : "Cl⁻ (−1)"}
              </text>

              {/* Crossed-out electron transfer indicator in Step 2 */}
              <g className="nr-s-no-e" style={{ opacity: 0 }}>
                <line x1={194} y1={100} x2={276} y2={100} stroke="#64748b" strokeWidth={2} strokeDasharray="4 3" />
                <circle cx={235} cy={100} r={14} fill="#450a0a" stroke="#fb7185" strokeWidth={1.8} />
                <text x={235} y={104} textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#fda4af">
                  e⁻ ✕
                </text>
              </g>

              {/* Bottom bar */}
              <g className="nr-s-verdict" style={{ opacity: 0 }}>
                <rect x={28} y={173} width={414} height={32} rx={9} fill="rgba(16,185,129,0.16)" stroke="#34d399" strokeWidth={1.4} />
                <text x={235} y={193} textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#6ee7b7">
                  Na: +1→+1 · H: +1→+1 · O: −2→−2 · Cl: −1→−1 ⇒ নন-রেডক্স বিক্রিয়া ✓
                </text>
              </g>

              {activeStep < 3 && (
                <text x={235} y={193} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#94a3b8">
                  {activeStep === 0
                    ? "নিচে স্ক্রল করে দেখো — কোনো ইলেকট্রন উড়ে যায় কিনা!"
                    : activeStep === 1
                      ? "দেখছ? e⁻ বিনিময় পুরোপুরি বন্ধ (✕)!"
                      : "শুধু সঙ্গী বদলেছে — কারো চার্জ বদলায়নি!"}
                </text>
              )}
            </svg>
          </div>

          <div className="mt-2.5 hidden rounded-lg bg-surface-muted/60 px-3 py-2 text-xs text-muted sm:block">
            {step.stageCaption}
          </div>
        </div>
      </div>
    </div>
  );
}
