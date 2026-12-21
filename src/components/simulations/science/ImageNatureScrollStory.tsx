"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface NatureStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const NATURE_STEPS: NatureStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "অবস্থান · সোজা",
    title: "সোজা প্রতিবিম্ব (Erect / Upright) কাকে বলে?",
    body: (
      <div className="space-y-1.5">
        <div>
          আয়নার সামনে একটি মানুষ দাঁড়ালে তার <strong>মাথা ওপরে</strong> এবং{" "}
          <strong>পা নিচে</strong> (প্রধান অক্ষের ওপর) থাকে। প্রতিবিম্বটিও যদি
          ঠিক একইভাবে <strong>মাথা ওপরে ও পা নিচে</strong> রেখে তৈরি হয়, তবে
          তাকে <strong>সোজা প্রতিবিম্ব</strong> বলে!
        </div>
        <div className="text-xs opacity-90">
          <strong>সহজ চেনার উপায়:</strong> বস্তু ও প্রতিবিম্ব উভয়ই প্রধান অক্ষের{" "}
          <strong>একই পাশে (ওপরে)</strong> থাকে। <em>উদাহরণ:</em> ঘরের সমতল
          আয়না ও গাড়ির সাইড মিররে দেখা মানুষ বা গাড়ি সবসময় সোজা থাকে।
        </div>
      </div>
    ),
    caption: "মানুষটির মাথা ওপরে ও পা নিচে, প্রতিবিম্বেরও মাথা ওপরে ও পা নিচে → সোজা প্রতিবিম্ব ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "অবস্থান · উল্টা",
    title: "উল্টা প্রতিবিম্ব (Inverted) কাকে বলে?",
    body: (
      <div className="space-y-1.5">
        <div>
          আসল মানুষটি প্রধান অক্ষের <strong>ওপরে সোজা হয়ে</strong> দাঁড়িয়ে আছে —
          কিন্তু তার প্রতিবিম্বটির <strong>মাথা ঘুরে নিচে</strong> নেমে গেছে আর{" "}
          <strong>পা ওপরে</strong> (অক্ষ বরাবর) আটকে আছে! একেই বলে{" "}
          <strong>উল্টা প্রতিবিম্ব</strong>।
        </div>
        <div className="text-xs opacity-90">
          <strong>সহজ চেনার উপায়:</strong> বস্তু ও প্রতিবিম্ব প্রধান অক্ষের{" "}
          <strong>বিপরীত পাশে</strong> তৈরি হয়। <em>উদাহরণ:</em> চকচকে{" "}
          <strong>স্টিলের চামচের ভেতরের পিঠে</strong> (অবতল দর্পণে) কিছুটা দূর
          থেকে তাকালে নিজের মুখ উল্টো দেখা যায়!
        </div>
      </div>
    ),
    caption: "আসল মানুষ ওপরে (মাথা ↑), কিন্তু প্রতিবিম্ব নিচে (মাথা ↓) → উল্টা প্রতিবিম্ব!",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "আকার · খর্বাকার (ছোট)",
    title: "খর্বাকার বা খর্বিত প্রতিবিম্ব (Diminished) কী?",
    body: (
      <div className="space-y-1.5">
        <div>
          &ldquo;খর্ব&rdquo; মানে <strong>ছোট বা খাটো</strong>। ৬ ফুট লম্বা
          একটি মানুষের প্রতিবিম্ব যদি আয়নায় আকারে ছোট হয়ে{" "}
          <strong>মাত্র ২–৩ ফুটের মতো</strong> দেখায় (অর্থাৎ প্রতিবিম্বের উচ্চতা{" "}
          <strong>hᵢ &lt; বস্তুর উচ্চতা hₒ</strong>), তবে তাকে{" "}
          <strong>খর্বাকার বা খর্বিত প্রতিবিম্ব</strong> বলে!
        </div>
        <div className="text-xs opacity-90">
          <strong>গাণিতিক পরিচয়:</strong> বিবর্ধন <strong>|m| = hᵢ / hₒ &lt; ১</strong>।{" "}
          <em>উদাহরণ:</em> গাড়ির <strong>উত্তল সাইড মিররে</strong> পেছনের পুরো
          মানুষ, রিকশা বা বিশাল বাসকেও অনেক ছোট দেখায় যেন সব একসাথে আঁটে!
        </div>
      </div>
    ),
    caption: "মূল মানুষের চেয়ে প্রতিবিম্বের উচ্চতা কম (hᵢ < hₒ, |m| < ১) → খর্বাকার প্রতিবিম্ব!",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "আকার · সমান ও বিবর্ধিত (বড়)",
    title: "বিবর্ধিত (Magnified) এবং সমান আকারের প্রতিবিম্ব কী?",
    body: (
      <div className="space-y-1.5">
        <div>
          &ldquo;বিবর্ধিত&rdquo; মানে <strong>বড় হয়ে যাওয়া</strong>। একটি ছোট
          মানুষ বা বস্তুর প্রতিবিম্ব যদি আসলের চেয়ে <strong>অনেক লম্বা ও বড়</strong>{" "}
          দেখায় (<strong>hᵢ &gt; hₒ</strong>, বিবর্ধন <strong>|m| &gt; ১</strong>),
          তবে তাকে <strong>বিবর্ধিত প্রতিবিম্ব</strong> বলে — যেমন{" "}
          <strong>মেকআপ/শেভিং মিরর</strong> বা{" "}
          <strong>দাঁতের ডাক্তারের অবতল আয়না</strong>!
        </div>
        <div className="text-xs opacity-90">
          আর যদি প্রতিবিম্বটি ঠিক আসল মানুষের <strong>সমান উচ্চতার</strong> হয় (
          <strong>hᵢ = hₒ</strong>, <strong>|m| = ১</strong>), তবে তাকে{" "}
          <strong>সমান আকারের প্রতিবিম্ব</strong> বলে (যেমন ঘরের সমতল আয়না)।
        </div>
      </div>
    ),
    caption: "সমান = |m| = ১ (সমতল আয়না) · বড় = বিবর্ধিত, |m| > ১ (অবতল দর্পণ)!",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "প্রকৃতি · বাস্তব (সদ)",
    title: "বাস্তব বা সদ প্রতিবিম্ব (Real Image) কাকে বলে?",
    body: (
      <div className="space-y-1.5">
        <div>
          মানুষটির মাথা থেকে বের হওয়া আলোকরশ্মিগুলো প্রতিফলনের পর যদি{" "}
          <strong>সত্যি সত্যিই</strong> বাতাসের কোনো এক বিন্দুতে এসে মিলিত হয়,
          তবে সেখানে একটি <strong>বাস্তব (সদ) প্রতিবিম্ব</strong> তৈরি হয়!
        </div>
        <div className="text-xs opacity-90">
          <strong>সবচেয়ে বড় প্রমাণ:</strong> ওই জায়গায় একটি সাদা দেয়াল বা{" "}
          <strong>পর্দা (Screen)</strong> ধরলে মানুষটির ছবি পর্দার ওপর পরিষ্কার
          ফুটে উঠবে (যেমন <strong>সিনেমা হল বা প্রজেক্টরের ছবি</strong>)! মনে
          রেখো: বাস্তব প্রতিবিম্ব <strong>সাধারণত উল্টা</strong> হয়।
        </div>
      </div>
    ),
    caption: "রশ্মি সত্যি মিলিত হয় → সাদা পর্দায় উল্টা ছবিটি ধরা যায় (বাস্তব/সদ) ✓",
  },
  {
    id: 5,
    badge: "ধাপ ৬",
    tag: "প্রকৃতি · অবাস্তব (অসদ)",
    title: "অবাস্তব বা অসদ প্রতিবিম্ব (Virtual Image) কাকে বলে?",
    body: (
      <div className="space-y-1.5">
        <div>
          আয়নার ভেতরে তো সত্যি সত্যি কোনো মানুষ বা আলো ঢুকতে পারে না! প্রতিফলিত
          রশ্মিগুলো সামনে <strong>ছড়িয়ে পড়ে</strong>; কেবল আমাদের চোখ সেগুলোকে{" "}
          <strong>পেছনের দিকে ডটেড রেখায়</strong> বাড়ালে মিলিত হয়েছে বলে{" "}
          <em>মনে হয়</em>। একেই <strong>অবাস্তব (অসদ) প্রতিবিম্ব</strong> বলে!
        </div>
        <div className="text-xs opacity-90">
          <strong>সবচেয়ে বড় প্রমাণ:</strong> আয়নার পেছনে কোনো পর্দা ধরলে তাতে{" "}
          <strong>কোনো ছবি উঠবে না</strong>! এটি কেবল আয়নার ভেতরে তাকালেই দেখা
          যায় — আর অবাস্তব প্রতিবিম্ব <strong>সবসময় সোজা</strong> হয়।
        </div>
      </div>
    ),
    caption: "রশ্মি ছড়িয়ে যায়, কেবল ডটেড রেখা পেছনে মেলে → পর্দায় ধরা যায় না (অবাস্তব ও সোজা) ✓",
  },
];

interface PersonFigureProps {
  x: number;
  baseY: number; // feet line (on principal axis)
  height: number; // total height from feet to top of head
  color: string;
  headFill: string;
  inverted?: boolean;
  dashed?: boolean;
  opacity?: number;
}

/** Crisp SVG human figure anchored strictly at feet (x, baseY). */
function PersonFigure({
  x,
  baseY,
  height,
  color,
  headFill,
  inverted = false,
  dashed = false,
  opacity = 1,
}: PersonFigureProps) {
  const dir = inverted ? 1 : -1; // -1 draws UP from baseY; +1 draws DOWN from baseY
  const s = height / 64;
  const strokeDash = dashed ? "3.2 2.4" : undefined;

  const headR = 8.5 * s;
  const headCy = baseY + dir * (height - headR);
  const neckY = baseY + dir * (height - headR * 2 - 2 * s);
  const shoulderY = neckY + dir * (-5 * s);
  const hipY = baseY + dir * (22 * s);
  const armSpan = 13 * s;
  const handY = shoulderY + dir * (7 * s);
  const legSpread = 9 * s;
  const strokeW = Math.max(1.8, 3.2 * s);

  return (
    <g opacity={opacity}>
      {/* Head */}
      <circle
        cx={x}
        cy={headCy}
        r={headR}
        fill={headFill}
        stroke={color}
        strokeWidth={Math.max(1.4, 2 * s)}
        strokeDasharray={strokeDash}
      />
      {/* Eyes */}
      <circle
        cx={x - 3 * s}
        cy={headCy + dir * (1.2 * s)}
        r={Math.max(0.9, 1.3 * s)}
        fill={color}
      />
      <circle
        cx={x + 3 * s}
        cy={headCy + dir * (1.2 * s)}
        r={Math.max(0.9, 1.3 * s)}
        fill={color}
      />
      {/* Smile (arcs away from feet toward chin) */}
      <path
        d={`M${x - 3.2 * s},${headCy - dir * (2.6 * s)} Q${x},${headCy - dir * (5.2 * s)} ${x + 3.2 * s},${headCy - dir * (2.6 * s)}`}
        fill="none"
        stroke={color}
        strokeWidth={Math.max(1, 1.3 * s)}
        strokeLinecap="round"
      />
      {/* Torso */}
      <line
        x1={x}
        y1={neckY}
        x2={x}
        y2={hipY}
        stroke={color}
        strokeWidth={strokeW}
        strokeLinecap="round"
        strokeDasharray={strokeDash}
      />
      {/* Arms (slightly raised outward so upright vs inverted is unmistakable) */}
      <line
        x1={x}
        y1={shoulderY}
        x2={x - armSpan}
        y2={handY}
        stroke={color}
        strokeWidth={Math.max(1.6, 2.7 * s)}
        strokeLinecap="round"
        strokeDasharray={strokeDash}
      />
      <line
        x1={x}
        y1={shoulderY}
        x2={x + armSpan}
        y2={handY}
        stroke={color}
        strokeWidth={Math.max(1.6, 2.7 * s)}
        strokeLinecap="round"
        strokeDasharray={strokeDash}
      />
      {/* Legs standing on baseY */}
      <line
        x1={x}
        y1={hipY}
        x2={x - legSpread}
        y2={baseY}
        stroke={color}
        strokeWidth={Math.max(1.7, 2.9 * s)}
        strokeLinecap="round"
        strokeDasharray={strokeDash}
      />
      <line
        x1={x}
        y1={hipY}
        x2={x + legSpread}
        y2={baseY}
        stroke={color}
        strokeWidth={Math.max(1.7, 2.9 * s)}
        strokeLinecap="round"
        strokeDasharray={strokeDash}
      />
    </g>
  );
}

export function ImageNatureScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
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

      setActiveStep((prev) => (prev === closestIdx ? prev : closestIdx));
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
      if (!stageRef.current) return;

      if (activeStep === 0 || activeStep === 1) {
        gsap.fromTo(
          ".nature-head-pulse",
          { opacity: 0.5 },
          {
            opacity: 1,
            duration: 0.85,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      }

      if (activeStep === 4) {
        // Real rays traveling from real person's head (108, 44) -> converging at screen (336, 152) (inverted head!)
        const sim = { t: 0 };
        const p1 =
          stageRef.current.querySelector<SVGCircleElement>(".real-dot-1");
        const p2 =
          stageRef.current.querySelector<SVGCircleElement>(".real-dot-2");
        const render = () => {
          const q = (sim.t * 0.5) % 1;
          if (p1) {
            if (q < 0.5) {
              const k = q / 0.5;
              p1.setAttribute("cx", (108 + (236 - 108) * k).toFixed(1));
              p1.setAttribute("cy", (44 + (44 - 44) * k).toFixed(1));
            } else {
              const k = (q - 0.5) / 0.5;
              p1.setAttribute("cx", (236 + (336 - 236) * k).toFixed(1));
              p1.setAttribute("cy", (44 + (152 - 44) * k).toFixed(1));
            }
          }
          if (p2) {
            p2.setAttribute("cx", (108 + (336 - 108) * q).toFixed(1));
            p2.setAttribute("cy", (44 + (152 - 44) * q).toFixed(1));
          }
        };
        render();
        gsap.to(sim, {
          t: 4,
          duration: 4,
          repeat: -1,
          ease: "none",
          onUpdate: render,
        });
      }

      if (activeStep === 5) {
        // Strictly collinear diverging rays from virtual head (338, 60) through mirror (211, 78) and (211, 108)
        const sim = { t: 0 };
        const p1 =
          stageRef.current.querySelector<SVGCircleElement>(".virt-dot-1");
        const p2 =
          stageRef.current.querySelector<SVGCircleElement>(".virt-dot-2");
        const render = () => {
          const q = (sim.t * 0.52) % 1;
          if (p1) {
            p1.setAttribute("cx", (211 + (70 - 211) * q).toFixed(1));
            p1.setAttribute("cy", (78 + (97.9 - 78) * q).toFixed(1));
          }
          if (p2) {
            p2.setAttribute("cx", (211 + (70 - 211) * q).toFixed(1));
            p2.setAttribute("cy", (108 + (161.3 - 108) * q).toFixed(1));
          }
        };
        render();
        gsap.to(sim, {
          t: 4,
          duration: 4,
          repeat: -1,
          ease: "none",
          onUpdate: render,
        });
        gsap.fromTo(
          ".virt-ext-pulse",
          { opacity: 0.4 },
          {
            opacity: 1,
            duration: 0.85,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = NATURE_STEPS[activeStep] ?? NATURE_STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-image-nature-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: 6 scrolling detailed cards */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {NATURE_STEPS.map((step, idx) => {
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
                "block w-full cursor-pointer rounded-2xl border border-l-4 px-4 py-3.5 text-left sm:px-5 sm:py-4 transition-all duration-300",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-border-strong"
              )}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors duration-300",
                    isActive
                      ? "bg-accent text-white"
                      : isPassed
                        ? "bg-accent/15 text-accent"
                        : "bg-surface-muted text-muted"
                  )}
                >
                  {step.badge} / {toBanglaDigits(NATURE_STEPS.length)}
                </span>
                <span
                  className={cn(
                    "rounded bg-surface-muted px-1.5 py-0.5 text-[11px] font-semibold transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.tag}
                </span>
              </div>

              <div
                className={cn(
                  "text-base font-bold leading-snug transition-colors duration-300",
                  "text-foreground"
                )}
              >
                {step.title}
              </div>

              <div
                className={cn(
                  "mt-1.5 text-sm leading-relaxed transition-colors duration-300",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {step.body}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right column: sticky GSAP human-figure comparison stage */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-3 py-2 sm:px-4 sm:py-3 dark:border-slate-800">
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                GSAP অ্যানিমেশন · প্রতিবিম্বের প্রকৃতি ও আকার · {current.badge}
              </div>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {current.title}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1" aria-label="অ্যানিমেশন ধাপ">
              {NATURE_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  aria-label={`${s.badge}: ${s.title}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    idx === activeStep
                      ? "w-5 bg-accent"
                      : idx < activeStep
                        ? "w-2 bg-accent/50"
                        : "w-2 bg-slate-300 dark:bg-slate-700"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Dark SVG stage */}
          <div className="bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg
              viewBox="0 0 470 222"
              className="w-full"
              role="img"
              aria-label={current.title}
            >
              {/* STEP 1: Erect / Upright Person */}
              {activeStep === 0 && (
                <g>
                  <line x1="28" y1="148" x2="442" y2="148" stroke="#64748b" strokeWidth="1.5" strokeDasharray="6 4" />
                  <rect x="232" y="28" width="6" height="142" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.3" />
                  <text x="235" y="19" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7dd3fc">
                    সমতল আয়না
                  </text>

                  {/* Real Person (Upright) */}
                  <PersonFigure x={128} baseY={148} height={84} color="#f59e0b" headFill="#fde68a" />
                  <text x="128" y="168" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#fde047">
                    আসল মানুষ (মাথা ↑)
                  </text>

                  {/* Virtual Upright Image Person */}
                  <g className="nature-head-pulse">
                    <PersonFigure
                      x={342}
                      baseY={148}
                      height={84}
                      color="#38bdf8"
                      headFill="#bae6fd"
                      dashed
                    />
                  </g>
                  <text x="342" y="168" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#7dd3fc">
                    সোজা প্রতিবিম্ব (মাথা ↑)
                  </text>

                  {/* Head alignment guide */}
                  <line x1="142" y1="64" x2="328" y2="64" stroke="#34d399" strokeWidth="1.4" strokeDasharray="3 3" />
                  <text x="235" y="54" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#6ee7b7">
                    দুইজনের মাথা ওপরেই!
                  </text>

                  <text x="235" y="206" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#cbd5e1">
                    বস্তু ও প্রতিবিম্ব উভয়ই প্রধান অক্ষের ওপরে → এটি সোজা প্রতিবিম্ব ✓
                  </text>
                </g>
              )}

              {/* STEP 2: Inverted Person */}
              {activeStep === 1 && (
                <g>
                  <line x1="28" y1="108" x2="442" y2="108" stroke="#64748b" strokeWidth="1.5" strokeDasharray="6 4" />
                  <text x="440" y="99" textAnchor="end" fontSize="9" fill="#94a3b8">
                    প্রধান অক্ষ
                  </text>

                  {/* Real Person (Upright above axis) */}
                  <PersonFigure x={128} baseY={108} height={74} color="#f59e0b" headFill="#fde68a" />
                  <text x="128" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde047">
                    আসল মানুষ (মাথা ↑)
                  </text>

                  {/* Inverted Image Person (Upside-down below axis) */}
                  <g className="nature-head-pulse">
                    <PersonFigure
                      x={338}
                      baseY={108}
                      height={74}
                      color="#fb7185"
                      headFill="#fecdd3"
                      inverted
                    />
                  </g>
                  <text x="338" y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fda4af">
                    উল্টা প্রতিবিম্ব (মাথা ↓)
                  </text>

                  <text x="235" y="208" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#fda4af">
                    মাথা ঘুরে নিচে ও পা ওপরে চলে গেছে → এটি উল্টা প্রতিবিম্ব!
                  </text>
                </g>
              )}

              {/* STEP 3: Diminished (Smaller Person) */}
              {activeStep === 2 && (
                <g>
                  <line x1="28" y1="164" x2="442" y2="164" stroke="#64748b" strokeWidth="1.5" />

                  {/* Tall Real Person */}
                  <PersonFigure x={124} baseY={164} height={116} color="#f59e0b" headFill="#fde68a" />
                  <text x="124" y="184" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde047">
                    আসল মানুষ (৬ ফুট)
                  </text>

                  {/* Smaller Diminished Person */}
                  <PersonFigure x={338} baseY={164} height={54} color="#34d399" headFill="#a7f3d0" dashed />
                  <text x="338" y="184" textAnchor="middle" fontSize="10" fontWeight="800" fill="#6ee7b7">
                    খর্বাকার (২.৫ ফুট)
                  </text>

                  {/* Height comparison bracket */}
                  <line x1="145" y1="48" x2="374" y2="48" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.55" />
                  <line x1="354" y1="110" x2="374" y2="110" stroke="#34d399" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.7" />
                  <line x1="368" y1="48" x2="368" y2="110" stroke="#94a3b8" strokeWidth="1.4" />
                  <text x="380" y="83" fontSize="9.5" fontWeight="700" fill="#cbd5e1">
                    ছোট!
                  </text>

                  <rect x="176" y="72" width="126" height="28" rx="8" fill="#064e3b" stroke="#10b981" />
                  <text x="239" y="90" textAnchor="middle" fontSize="10" fontWeight="800" fill="#6ee7b7">
                    hᵢ &lt; hₒ (|m| &lt; ১)
                  </text>

                  <text x="235" y="208" textAnchor="middle" fontSize="10" fontWeight="700" fill="#cbd5e1">
                    উত্তল সাইড মিররে বড় মানুষ বা গাড়িও ছোট (খর্বাকার) হয়ে দেখা যায়!
                  </text>
                </g>
              )}

              {/* STEP 4: Original vs Same Size vs Magnified Person */}
              {activeStep === 3 && (
                <g>
                  <line x1="20" y1="168" x2="450" y2="168" stroke="#64748b" strokeWidth="1.5" />

                  {/* Original person */}
                  <PersonFigure x={88} baseY={168} height={68} color="#f59e0b" headFill="#fde68a" />
                  <text x="88" y="186" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#fde047">
                    আসল (hₒ)
                  </text>

                  {/* Same size person */}
                  <PersonFigure x={224} baseY={168} height={68} color="#38bdf8" headFill="#bae6fd" dashed />
                  <text x="224" y="186" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#7dd3fc">
                    সমান (|m| = ১)
                  </text>
                  <line x1="104" y1="100" x2="208" y2="100" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.65" />

                  {/* Magnified tall person */}
                  <PersonFigure x={372} baseY={168} height={128} color="#c084fc" headFill="#e9d5ff" />
                  <text x="372" y="186" textAnchor="middle" fontSize="9.6" fontWeight="800" fill="#d8b4fe">
                    বিবর্ধিত (|m| &gt; ১)
                  </text>

                  <rect x="260" y="54" width="76" height="26" rx="7" fill="#3b0764" stroke="#a855f7" />
                  <text x="298" y="71" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#e9d5ff">
                    hᵢ &gt; hₒ
                  </text>

                  <text x="235" y="208" textAnchor="middle" fontSize="10" fontWeight="700" fill="#e9d5ff">
                    শেভিং মিরর বা দাঁতের ডাক্তারের অবতল আয়নায় ছবি বড় (বিবর্ধিত) দেখায়!
                  </text>
                </g>
              )}

              {/* STEP 5: Real Image (Rays converge physically on a screen -> inverted person!) */}
              {activeStep === 4 && (
                <g>
                  <line x1="22" y1="104" x2="444" y2="104" stroke="#475569" strokeWidth="1.2" strokeDasharray="5 4" />

                  {/* Real Person standing above axis (head at ~44) */}
                  <PersonFigure x={108} baseY={104} height={60} color="#f59e0b" headFill="#fde68a" />
                  <text x="108" y="122" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fde047">
                    আসল মানুষ
                  </text>

                  {/* Lens / curved optical element hint at x=236 */}
                  <rect x="232" y="34" width="8" height="140" rx="4" fill="#0ea5e9" fillOpacity="0.22" stroke="#38bdf8" strokeWidth="1.5" />

                  {/* Real rays meeting strictly at screen (336, 152) */}
                  <line x1="108" y1="44" x2="236" y2="44" stroke="#fde047" strokeWidth="1.9" />
                  <line x1="236" y1="44" x2="336" y2="152" stroke="#34d399" strokeWidth="2.1" />
                  <line x1="108" y1="44" x2="336" y2="152" stroke="#fde047" strokeWidth="1.8" opacity="0.82" />
                  <circle className="real-dot-1" cx="108" cy="44" r="4" fill="#facc15" />
                  <circle className="real-dot-2" cx="108" cy="44" r="4" fill="#facc15" />

                  {/* Physical Screen */}
                  <rect x="336" y="88" width="10" height="82" rx="2" fill="#0f766e" stroke="#34d399" strokeWidth="1.8" />
                  <PersonFigure
                    x={336}
                    baseY={104}
                    height={48}
                    color="#34d399"
                    headFill="#a7f3d0"
                    inverted
                  />
                  <circle cx="336" cy="152" r="4.5" fill="#fde047" stroke="#065f46" strokeWidth="1.2" />

                  <text x="404" y="114" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#6ee7b7">
                    সাদা পর্দা
                  </text>
                  <text x="404" y="129" textAnchor="middle" fontSize="9" fill="#a7f3d0">
                    পর্দায় ধরা যায় ✓
                  </text>
                  <text x="336" y="182" textAnchor="middle" fontSize="9" fontWeight="700" fill="#6ee7b7">
                    সত্যি মিলন বিন্দু
                  </text>

                  <text x="235" y="208" textAnchor="middle" fontSize="10" fontWeight="700" fill="#4ade80">
                    আলো সত্যি মিলিত হয় বলেই বাস্তব প্রতিবিম্ব পর্দায় উল্টা হয়ে ধরা পড়ে ✓
                  </text>
                </g>
              )}

              {/* STEP 6: Virtual Image (Rays diverge; collinear dashed rays meet at upright virtual person's head!) */}
              {activeStep === 5 && (
                <g>
                  <line x1="24" y1="138" x2="446" y2="138" stroke="#475569" strokeWidth="1.2" strokeDasharray="5 4" />

                  {/* Plane Mirror at x=211 */}
                  <rect x="208" y="30" width="6" height="142" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.4" />
                  <text x="211" y="21" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7dd3fc">
                    আয়না
                  </text>

                  {/* Real Person standing in front (head top at y = 60) */}
                  <PersonFigure x={120} baseY={138} height={78} color="#f59e0b" headFill="#fde68a" />
                  <text x="120" y="156" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fde047">
                    আসল মানুষ
                  </text>

                  {/* Virtual Upright Person behind mirror — same height, head top strictly at (338, 60) */}
                  <PersonFigure
                    x={338}
                    baseY={138}
                    height={78}
                    color="#38bdf8"
                    headFill="#bae6fd"
                    dashed
                  />
                  <text x="338" y="156" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#7dd3fc">
                    অবাস্তব মানুষ
                  </text>

                  {/* Strictly collinear diverging rays from virtual head (338, 60) through mirror (211, 78) & (211, 108) */}
                  <line x1="211" y1="78" x2="70" y2="97.9" stroke="#38bdf8" strokeWidth="2" />
                  <line x1="211" y1="108" x2="70" y2="161.3" stroke="#38bdf8" strokeWidth="2" />
                  <circle className="virt-dot-1" cx="211" cy="78" r="4" fill="#7dd3fc" />
                  <circle className="virt-dot-2" cx="211" cy="108" r="4" fill="#7dd3fc" />

                  <g className="virt-ext-pulse">
                    <line x1="211" y1="78" x2="338" y2="60" stroke="#fde047" strokeWidth="1.6" strokeDasharray="4 4" />
                    <line x1="211" y1="108" x2="338" y2="60" stroke="#fde047" strokeWidth="1.6" strokeDasharray="4 4" />
                    <circle cx="338" cy="60" r="4.5" fill="#fde047" stroke="#0284c7" strokeWidth="1.2" />
                  </g>

                  <text x="396" y="72" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fde047">
                    ডটেড রেখায়
                  </text>
                  <text x="396" y="85" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fde047">
                    কাল্পনিক মিলন
                  </text>
                  <text x="396" y="182" textAnchor="middle" fontSize="9" fontWeight="700" fill="#f87171">
                    পর্দায় ধরা যায় না ✗
                  </text>

                  <text x="235" y="208" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                    আলো সত্যি মেলেনি — কেবল আয়নার ভেতরে তাকালেই সোজা অবাস্তব ছবিটি দেখা যায়!
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Caption */}
          <div className="hidden border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs sm:block font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            {current.caption}
          </div>
        </div>
      </div>
    </div>
  );
}
