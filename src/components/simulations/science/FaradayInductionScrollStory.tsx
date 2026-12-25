"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface FStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: FStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "১৮৩১ · ফ্যারাডের পরীক্ষা",
    title: "চুম্বক স্থির রাখলে কোনো বিদ্যুৎই তৈরি হয় না!",
    body: (
      <>
        ১৮২০ সালে অয়েরস্টেড দেখিয়েছিলেন বিদ্যুৎ থেকে চুম্বক ক্ষেত্র তৈরি হয়।
        বিজ্ঞানী <strong>মাইকেল ফ্যারাডে</strong> উল্টো প্রশ্নটি করলেন: চুম্বক
        দিয়ে কি বিদ্যুৎ তৈরি করা যায়? তিনি একটি তামার কুণ্ডলীর সাথে ব্যাটারি
        ছাড়াই শুধু একটি সংবেদনশীল <strong>গ্যালভানোমিটার (G)</strong> যুক্ত
        করে কাছে একটি শক্তিশালী চুম্বক রাখলেন। কিন্তু অবাক কাণ্ড — চুম্বকটি
        স্থির থাকা অবস্থায় কাঁটাটি একবিন্দুও নড়ল না (<strong>I = 0</strong>)!
      </>
    ),
    caption: "চুম্বক স্থির ⇒ কুণ্ডলীতে কোনো বিদ্যুৎ প্রবাহ নেই (I = ০)।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "চুম্বক ভেতরে ঢোকালে",
    title: "চুম্বকটি ভেতরে ঠেলতেই হঠাৎ কাঁটা ঘুরে গেল!",
    body: (
      <>
        হতাশ না হয়ে ফ্যারাডে যেই মুহূর্তে চুম্বকের উত্তর মেরু (<strong>N</strong>)
        কুণ্ডলীর ভেতরের দিকে <strong>ঠেলতে</strong> শুরু করলেন, সাথে সাথেই
        কোনো ব্যাটারি ছাড়াই গ্যালভানোমিটারের কাঁটাটি একদিকে (যেমন ডানে) ঝাঁকুনি
        দিয়ে ঘুরে গেল! অর্থাৎ <strong>গতিশীল চুম্বক</strong> কুণ্ডলীতে বিদ্যুৎ
        প্রবাহ তৈরি করেছে!
      </>
    ),
    caption: "চুম্বক ভেতরে ঢোকালে ⇒ কাঁটা ডানে ঘোরে ⇒ আবিষ্ট প্রবাহ তৈরি ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "ভেতরে স্থির রাখলে!",
    title: "কুণ্ডলীর ভেতর চুম্বকটি থেমে গেলেই প্রবাহ আবার শূন্য!",
    body: (
      <>
        সবচেয়ে বড় সূত্রটি মিলল ঠিক পরের মুহূর্তেই! চুম্বকটি কুণ্ডলীর একেবারে
        মাঝখানে থাকা সত্ত্বেও ফ্যারাডে যেই সেটিকে <strong>থামিয়ে দিলেন</strong>,
        সাথে সাথেই গ্যালভানোমিটারের কাঁটা ফিরে গিয়ে আবার{" "}
        <strong>শূন্যে (০)</strong> দাঁড়িয়ে গেল! এতে প্রমাণ হলো — বিদ্যুৎ তৈরির
        জন্য শুধু চুম্বক ক্ষেত্র থাকাটাই যথেষ্ট নয়, বরং{" "}
        <strong>চৌম্বক ক্ষেত্রের পরিবর্তন</strong> হওয়াটা অপরিহার্য!
      </>
    ),
    caption: "ভেতরে স্থির ⇒ ফ্লাক্স পরিবর্তন শূন্য ⇒ আবিষ্ট প্রবাহও শূন্য!",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "চুম্বক বের করলে",
    title: "টেনে বের করলে কাঁটা ঠিক উল্টো দিকে ঘোরে!",
    body: (
      <>
        এবার ফ্যারাডে চুম্বকটিকে কুণ্ডলী থেকে <strong>বাইরে টেনে বের</strong>{" "}
        করতে শুরু করলেন — আর সাথে সাথেই গ্যালভানোমিটারের কাঁটাটি আগের বারের
        ঠিক <strong>উল্টো দিকে (বামে)</strong> ঘুরে গেল! অর্থাৎ চুম্বক ঢোকানো
        আর বের করার সময় কুণ্ডলীতে তৈরি হওয়া বিদ্যুতের দিক ঠিক পরস্পরের বিপরীত!
      </>
    ),
    caption: "চুম্বক বের করলে ⇒ কাঁটা বামে ঘোরে (বিপরীত দিকে আবিষ্ট প্রবাহ) ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "দ্রুত নড়াচড়া",
    title: "যত দ্রুত নড়াবে, বিদ্যুৎও তত বেশি তৈরি হবে!",
    body: (
      <>
        চুম্বকটিকে ধীরে ধীরে নাড়ালে কাঁটা অল্প নড়ে, কিন্তু{" "}
        <strong>খুব দ্রুত</strong> ঢোকালে বা বের করলে কাঁটাটি অনেক বেশি কোণে
        বেঁকে যায়! কোনো ব্যাটারি ছাড়াই একটি কুণ্ডলী ও চুম্বকের আপেক্ষিক গতির
        মাধ্যমে এভাবে বিদ্যুৎ তৈরির প্রক্রিয়াকেই বলে{" "}
        <strong>তড়িৎ চুম্বকীয় আবেশ (Electromagnetic Induction)</strong>!
      </>
    ),
    caption: "গতি ↑ ⇒ ফ্লাক্স পরিবর্তনের হার ↑ ⇒ আবিষ্ট প্রবাহ ↑ ✓",
  },
];

export function FaradayInductionScrollStory() {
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

      const mag = root.querySelector<SVGGElement>(".fi-mag");
      const needle = root.querySelector<SVGGElement>(".fi-needle");
      if (!mag || !needle) return;

      const tl = gsap.timeline();
      if (activeStep === 0) {
        gsap.set(mag, { x: 0 });
        gsap.set(needle, { rotation: 0, svgOrigin: "235 170" });
      } else if (activeStep === 1) {
        tl.repeat(-1)
          .fromTo(mag, { x: 0 }, { x: 96, duration: 1.2, ease: "power2.inOut" }, 0)
          .fromTo(
            needle,
            { rotation: 0, svgOrigin: "235 170" },
            { rotation: 40, svgOrigin: "235 170", duration: 0.6, ease: "power2.out" },
            0.15
          )
          .to(needle, { rotation: 0, svgOrigin: "235 170", duration: 0.4 }, 1.1)
          .to(mag, { x: 0, duration: 0.35 }, 1.25);
      } else if (activeStep === 2) {
        gsap.set(mag, { x: 108 });
        gsap.set(needle, { rotation: 0, svgOrigin: "235 170" });
      } else if (activeStep === 3) {
        tl.repeat(-1)
          .fromTo(mag, { x: 100 }, { x: 0, duration: 1.2, ease: "power2.inOut" }, 0)
          .fromTo(
            needle,
            { rotation: 0, svgOrigin: "235 170" },
            { rotation: -40, svgOrigin: "235 170", duration: 0.6, ease: "power2.out" },
            0.15
          )
          .to(needle, { rotation: 0, svgOrigin: "235 170", duration: 0.4 }, 1.1)
          .to(mag, { x: 100, duration: 0.35 }, 1.25);
      } else if (activeStep === 4) {
        tl.repeat(-1)
          .fromTo(mag, { x: -10 }, { x: 104, duration: 0.55, ease: "power2.inOut" })
          .to(mag, { x: -10, duration: 0.55, ease: "power2.inOut" });
        gsap.timeline({ repeat: -1 }).fromTo(
          needle,
          { rotation: -56, svgOrigin: "235 170" },
          { rotation: 56, svgOrigin: "235 170", duration: 0.55, yoyo: true, repeat: 1, ease: "sine.inOut" }
        );
      }
      tlRef.current = tl;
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
      data-faraday-induction-story="true"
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
                GSAP অ্যানিমেশন · ফ্যারাডের পরীক্ষা · {current.badge}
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
              aria-label="ফ্যারাডের তড়িৎ চুম্বকীয় আবেশ পরীক্ষা: চুম্বক কুণ্ডলীতে ঢোকালে, স্থির রাখলে ও বের করলে গ্যালভানোমিটারের কাঁটার বিচ্যুতি"
            >
              <text
                x="235"
                y="24"
                textAnchor="middle"
                fill={activeStep === 0 || activeStep === 2 ? "#cbd5e1" : "#86efac"}
                fontSize="11.2"
                fontWeight="700"
              >
                {activeStep === 0 && "চুম্বক স্থির (বাইরে) ⇒ গ্যালভানোমিটার ০ A"}
                {activeStep === 1 && "চুম্বক ভেতরে ঢোকালে ⇒ কাঁটা ডানে ঘুরে প্রবাহ দেখায় ✓"}
                {activeStep === 2 && "কুণ্ডলীর ভেতরে স্থির ⇒ পরিবর্তন নেই ⇒ কাঁটা আবার ০ A!"}
                {activeStep === 3 && "চুম্বক বের করলে ⇒ কাঁটা বামে (উল্টো প্রবাহ) ✓"}
                {activeStep === 4 && "দ্রুত নড়াচড়া ⇒ সবচেয়ে বেশি আবিষ্ট প্রবাহ ✓"}
              </text>

              {/* Moving bar magnet */}
              <g className="fi-mag">
                <rect x="40" y="64" width="54" height="34" rx="4" fill="#2563eb" />
                <rect x="94" y="64" width="54" height="34" rx="4" fill="#e11d48" />
                <text x="67" y="87" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">S</text>
                <text x="121" y="87" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">N</text>
              </g>

              {/* Stationary Coil */}
              <rect x="200" y="54" width="136" height="54" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="1.8" />
              {[216, 236, 256, 276, 296, 316].map((cx, i) => (
                <ellipse key={i} cx={cx} cy="81" rx="8" ry="30" fill="none" stroke="#f59e0b" strokeWidth="3.4" />
              ))}
              <text x="366" y="85" textAnchor="start" fill="#fde68a" fontSize="9.8" fontWeight="700">তামার কুণ্ডলী</text>

              {/* Wires down to Galvanometer */}
              <path d="M 200 108 L 200 170 L 210 170" fill="none" stroke="#64748b" strokeWidth="2.8" />
              <path d="M 336 108 L 336 170 L 260 170" fill="none" stroke="#64748b" strokeWidth="2.8" />

              {/* Galvanometer */}
              <circle cx="235" cy="170" r="32" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
              <text x="235" y="194" textAnchor="middle" fill="#7dd3fc" fontSize="9.4" fontWeight="800">G</text>
              <g className="fi-needle">
                <line x1="235" y1="170" x2="235" y2="144" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
                <circle cx="235" cy="170" r="4" fill="#fb7185" />
              </g>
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
