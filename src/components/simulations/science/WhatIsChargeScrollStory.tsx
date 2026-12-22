"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ChargeStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: ChargeStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "শুরু থেকে",
    title: "প্রত্যেক বস্তু আসলে অসংখ্য অণু ও পরমাণু দিয়ে তৈরি",
    body: (
      <>
        আমাদের চারপাশে যা কিছুই দেখো — যেমন একটা প্লাস্টিকের চিরুনি, কাঠের
        টেবিল, পানির ফোঁটা কিংবা নিজের হাত — সবকিছুকেই যদি খুব শক্তিশালী
        অণুবীক্ষণ যন্ত্র দিয়ে অনেক বড় করে দেখা যায়, তবে দেখা যাবে প্রতিটি বস্তুই
        অসংখ্য ক্ষুদ্র <strong>অণু</strong> দিয়ে তৈরি। আর প্রতিটি অণু তৈরি আরও
        অসংখ্য ক্ষুদ্র কণা <strong>পরমাণু (Atom)</strong> দিয়ে। তাই চার্জ বুঝতে
        হলে আমাদের সরাসরি এই পরমাণুর ভেতরে ঢুকে দেখতে হবে!
      </>
    ),
    caption: "দৃশ্যমান বস্তু → অসংখ্য অণু → অতি ক্ষুদ্র পরমাণু (Atom) →",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "পরমাণুর গঠন",
    title: "প্রত্যেক পরমাণুতে থাকে প্রোটন, নিউট্রন ও ইলেকট্রন",
    body: (
      <>
        প্রতিটি পরমাণুর গঠন অনেকটা ছোট্ট সৌরজগতের মতো করে কল্পনা করা যায়। এর
        একদম কেন্দ্রে থাকে খুব ছোট ও ঘন একটি জায়গা, যার নাম{" "}
        <strong>নিউক্লিয়াস (Nucleus)</strong>। এই নিউক্লিয়াসের ভেতরেই শক্তভাবে
        আটকে থাকে <strong>ধনাত্মক চার্জযুক্ত প্রোটন (+)</strong> এবং{" "}
        <strong>চার্জবিহীন নিউট্রন (০)</strong>। আর নিউক্লিয়াসের চারপাশের
        নির্দিষ্ট শক্তিস্তর বা কক্ষপথে অবিরাম ঘুরতে থাকে{" "}
        <strong>ঋণাত্মক চার্জযুক্ত ইলেকট্রন (−)</strong>। ভেতরের কক্ষপথের
        ইলেকট্রনগুলো নিউক্লিয়াসের খুব কাছে থাকায় শক্তভাবে বাঁধা থাকে, কিন্তু{" "}
        <strong>সবচেয়ে বাইরের কক্ষপথের</strong> ইলেকট্রনগুলো তুলনামূলক আলগা
        অবস্থায় থাকে।
      </>
    ),
    caption: "কেন্দ্রে নিউক্লিয়াস (প্রোটন + ও নিউট্রন ০), বাইরে কক্ষপথে ঘূর্ণায়মান ইলেকট্রন (−)।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "নিরপেক্ষ অবস্থা",
    title: "কেমন করে একটি পরমাণু চার্জ-শূন্য (নিরপেক্ষ) হয়?",
    body: (
      <>
        একটি প্রোটনের চার্জ (<span className="font-mono text-[0.92em]">+1.6 × 10⁻¹⁹ C</span>)
        এবং একটি ইলেকট্রনের চার্জ (
        <span className="font-mono text-[0.92em]">−1.6 × 10⁻¹⁹ C</span>) মানে
        একেবারে সমান, কিন্তু চিহ্নে ঠিক বিপরীত। সাধারণ অবস্থায় প্রতিটি পরমাণুতে{" "}
        <strong>যতটি প্রোটন থাকে, ঠিক ততটিই ইলেকট্রন থাকে</strong>। যেমন
        এখানে চিত্রে দেখা পরমাণুটিতে কেন্দ্রে আছে <strong>৬টি প্রোটন (+৬)</strong>{" "}
        এবং বাইরের কক্ষপথগুলোতে আছে <strong>৬টি ইলেকট্রন (−৬)</strong>। দুটো
        যোগ করলে মোট চার্জ দাঁড়ায়{" "}
        <span className="font-mono text-[0.92em]">(+6) + (−6) = 0</span>! তাই
        সাধারণ অবস্থায় যেকোনো পরমাণু ও বস্তু <strong>চার্জ-শূন্য বা তড়িৎ নিরপেক্ষ</strong>{" "}
        থাকে।
      </>
    ),
    caption: "প্রোটন সংখ্যা = ইলেকট্রন সংখ্যা ⇒ (+৬) + (−৬) = ০ (নিরপেক্ষ পরমাণু) ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "ধনাত্মক চার্জ (+)",
    title: "একটি ইলেকট্রন চলে গেলে তৈরি হয় ধনাত্মক চার্জ (+)",
    body: (
      <>
        এখন ভাবো, বাইরের কোনো শক্তির কারণে এই নিরপেক্ষ পরমাণুর{" "}
        <strong>সবচেয়ে বাইরের কক্ষপথ থেকে ১টি ইলেকট্রন বেরিয়ে গেল</strong>।
        তখন নিউক্লিয়াসের ভেতরের প্রোটন কিন্তু একটুও কমেনি — প্রোটন রয়ে গেল{" "}
        <strong>৬টিই (+৬)</strong>! কিন্তু বাইরে ইলেকট্রন কমে দাঁড়াল{" "}
        <strong>৫টি (−৫)</strong>। ফলে মোট চার্জ আর শূন্য থাকল না; হিসাব
        করলে হয়{" "}
        <span className="font-mono text-[0.92em]">(+6) + (−5) = +1</span>।
        অর্থাৎ পরমাণুটিতে ঋণাত্মক চার্জের ঘাটতি তৈরি হওয়ায় এটি{" "}
        <strong>ধনাত্মক চার্জযুক্ত (+)</strong> হয়ে যায় (যাকে ধনাত্মক আয়ন বলে)।
      </>
    ),
    caption: "১টি ইলেকট্রন চলে গেল → ৬ প্রোটন, ৫ ইলেকট্রন ⇒ মোট চার্জ +১ (ধনাত্মক +) ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "ঋণাত্মক চার্জ (−)",
    title: "একটি ইলেকট্রন বাইরে থেকে এলে তৈরি হয় ঋণাত্মক চার্জ (−)",
    body: (
      <>
        ঠিক এর উল্টো ঘটনাটি ভাবো: একটি নিরপেক্ষ পরমাণুতে যদি বাইরে থেকে{" "}
        <strong>১টি অতিরিক্ত ইলেকট্রন এসে</strong> তার বাইরের কক্ষপথে যোগ হয়,
        তবে কেন্দ্রে প্রোটন আগের মতোই <strong>৬টি (+৬)</strong> থাকে, কিন্তু
        বাইরে ইলেকট্রন বেড়ে দাঁড়ায় <strong>৭টি (−৭)</strong>। তখন মোট চার্জ হয়{" "}
        <span className="font-mono text-[0.92em]">(+6) + (−7) = −1</span>।
        অর্থাৎ অতিরিক্ত একটি ঋণাত্মক কণা জমা হওয়ায় পরমাণুটি{" "}
        <strong>ঋণাত্মক চার্জযুক্ত (−)</strong> হয়ে যায় (যাকে ঋণাত্মক আয়ন বলে)।
      </>
    ),
    caption: "১টি ইলেকট্রন যোগ হলো → ৬ প্রোটন, ৭ ইলেকট্রন ⇒ মোট চার্জ −১ (ঋণাত্মক −) ✓",
  },
  {
    id: 5,
    badge: "ধাপ ৬",
    tag: "গুরুত্বপূর্ণ কারণ",
    title: "চার্জ বদলানোর সময় কেবল ইলেকট্রনই কেন নড়ে, প্রোটন নয়?",
    body: (
      <>
        এখানে অনেকের মনেই দারুণ একটা প্রশ্ন আসে: <em>&ldquo;প্রোটন চলে গেলেও
        তো ঋণাত্মক চার্জ হতো, তবে শুধু ইলেকট্রনই কেন আসে আর যায়?&rdquo;</em>{" "}
        উত্তরটা লুকিয়ে আছে এদের অবস্থানে ও বলের শক্তিতে। প্রোটনগুলো নিউক্লিয়াসের
        ভেতরে অত্যন্ত শক্তিশালী <strong>সবল নিউক্লীয় বল</strong> দিয়ে একসাথে
        আটকানো থাকে — সাধারণ ঘর্ষণ বা ধাক্কা দিয়ে এদের নড়ানো প্রায় অসম্ভব।
        (আর প্রোটনের সংখ্যা বদলে গেলে তো সেটি আর ওই মৌলই থাকবে না, নতুন মৌল হয়ে
        যাবে!) অন্যদিকে <strong>সবচেয়ে বাইরের ইলেকট্রনগুলো</strong> নিউক্লিয়াস
        থেকে দূরে থাকে বলে তাদের ওপর আকর্ষণ অনেক দুর্বল এবং ভরও প্রোটনের চেয়ে
        প্রায় ১,৮৩৬ গুণ কম। তাই সামান্য শক্তি পেলেই কেবল{" "}
        <strong>বাইরের ইলেকট্রনগুলোই</strong> এক পরমাণু থেকে অন্য পরমাণুতে চলে
        যেতে পারে।
      </>
    ),
    caption: "প্রোটন নিউক্লিয়াসে দৃঢ়ভাবে বাঁধা; বাইরের ইলেকট্রন আলগা ও অনেক হালকা ✓",
  },
  {
    id: 6,
    badge: "ধাপ ৭",
    tag: "কেন আসে ও যায়?",
    title: "কেন এক বস্তু থেকে ইলেকট্রন চলে যায় ও অন্য বস্তুতে আসে?",
    body: (
      <>
        সব পদার্থের পরমাণু ইলেকট্রনকে সমান শক্তিতে ধরে রাখে না। কোনো কোনো
        পদার্থের (যেমন <strong>শুকনো চুল</strong> বা <strong>কাচদণ্ড</strong>)
        বাইরের ইলেকট্রনগুলো তুলনামূলক আলগা থাকে — তারা সহজেই ইলেকট্রন ছেড়ে
        দিতে পারে। আবার অন্য কিছু পদার্থের (যেমন <strong>প্লাস্টিকের চিরুনি</strong>{" "}
        বা <strong>রেশম কাপড়</strong>) ইলেকট্রনের প্রতি আকর্ষণ বেশি থাকে —
        তারা সুযোগ পেলেই ইলেকট্রন টেনে নেয়। তাই যখন দুটি ভিন্ন বস্তুকে একসাথে{" "}
        <strong>ঘষা হয়</strong>, তখন ঘর্ষণের যান্ত্রিক ও তাপশক্তি পেয়ে আলগা
        ইলেকট্রনগুলো একটি বস্তু ছেড়ে বেশি আকর্ষণযুক্ত অন্য বস্তুতে চলে যায়।
        ফলে যেটি ইলেকট্রন হারাল সেটি <strong>ধনাত্মক (+)</strong> এবং যেটি
        ইলেকট্রন পেল সেটি <strong>ঋণাত্মক (−)</strong> চার্জে আহিত হয়!
        (নিচের বাটনে ক্লিক করে দুটি উদাহরণ বদলে দেখো — আর খেয়াল করো, দুটির{" "}
        <strong>মোট চার্জ কিন্তু সবসময় শূন্যই</strong> থাকে!)
      </>
    ),
    caption: "ঘর্ষণ → আলগা ইলেকট্রনের স্থানান্তর → একটি (+), অন্যটি (−); মোট চার্জ অপরিবর্তিত ✓",
  },
];

// Orbit helper for 6 electrons (2 inner, 4 outer) around (CX, CY)
const CX = 235;
const CY = 108;
const R_IN = 36;
const R_OUT = 68;

type RubPairId = "hair-comb" | "glass-silk";

const RUB_PAIRS: Record<
  RubPairId,
  {
    leftLabel: string;
    rightLabel: string;
    leftSub: string;
    rightSub: string;
    leftColor: string;
    rightColor: string;
  }
> = {
  "hair-comb": {
    leftLabel: "শুকনো চুল",
    rightLabel: "প্লাস্টিকের চিরুনি",
    leftSub: "ইলেকট্রন আলগা → ছাড়ে (+)",
    rightSub: "আকর্ষণ বেশি → নেয় (−)",
    leftColor: "#fbbf24",
    rightColor: "#38bdf8",
  },
  "glass-silk": {
    leftLabel: "কাচদণ্ড",
    rightLabel: "রেশম কাপড়",
    leftSub: "ইলেকট্রন আলগা → ছাড়ে (+)",
    rightSub: "আকর্ষণ বেশি → নেয় (−)",
    leftColor: "#7dd3fc",
    rightColor: "#c084fc",
  },
};

export function WhatIsChargeScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [rubPair, setRubPair] = useState<RubPairId>("hair-comb");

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
      const sim = { t: 0 };

      // Steps 1, 2, 3, 4: Smoothly orbiting electrons (+ flying out on 3, flying in on 4)
      if (activeStep >= 1 && activeStep <= 4) {
        const innerDots = root.querySelectorAll<SVGGElement>(".wc-e-in");
        const outerDots = root.querySelectorAll<SVGGElement>(".wc-e-out");
        const extraDot = root.querySelector<SVGGElement>(".wc-e-extra");

        const render = () => {
          const theta = sim.t * 1.1;
          innerDots.forEach((g, idx) => {
            const a = theta * 1.4 + idx * Math.PI;
            const x = CX + R_IN * Math.cos(a);
            const y = CY + R_IN * Math.sin(a);
            g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
          });

          outerDots.forEach((g, idx) => {
            const baseA = -theta + idx * (Math.PI / 2);
            const x = CX + R_OUT * Math.cos(baseA);
            const y = CY + R_OUT * Math.sin(baseA);
            g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
          });

          if (extraDot && activeStep === 3) {
            // One outer electron flies away to the right repeatedly
            const p = (sim.t % 3.2) / 3.2;
            const ease = p < 0.2 ? 0 : Math.min(1, (p - 0.2) / 0.65);
            const x = CX + R_OUT + ease * 132;
            const y = CY - ease * 36;
            const op = p > 0.88 ? (1 - p) / 0.12 : 1;
            extraDot.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
            extraDot.setAttribute("opacity", Math.max(0, op).toFixed(2));
          } else if (extraDot && activeStep === 4) {
            // One extra electron flies IN from the right to join the outer shell
            const p = (sim.t % 3.2) / 3.2;
            const ease = Math.min(1, p / 0.65);
            const x = CX + R_OUT + 132 * (1 - ease);
            const y = CY - 36 * (1 - ease);
            const op = p < 0.08 ? p / 0.08 : 1;
            extraDot.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
            extraDot.setAttribute("opacity", Math.max(0, op).toFixed(2));
          }
        };

        render();
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: Math.PI * 2 * 1.6,
          duration: 6.4,
          ease: "none",
          onUpdate: render,
        });
        return;
      }

      // Step 6: Electrons hopping from left material to right material during rubbing
      if (activeStep === 6) {
        const hops = root.querySelectorAll<SVGGElement>(".wc-hop-e");
        const render = () => {
          hops.forEach((g, idx) => {
            const p = (sim.t * 0.42 + idx * 0.33) % 1;
            const x = 148 + p * 174;
            const y = 104 - Math.sin(p * Math.PI) * 34;
            const op = p < 0.08 ? p / 0.08 : p > 0.92 ? (1 - p) / 0.08 : 1;
            g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
            g.setAttribute("opacity", Math.max(0, op).toFixed(2));
          });
        };
        render();
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 5,
          duration: 5,
          ease: "none",
          onUpdate: render,
        });
      }
    },
    { scope: stageRef, dependencies: [activeStep, rubPair], revertOnUpdate: true }
  );

  const current = STEPS[activeStep] ?? STEPS[0];
  const pair = RUB_PAIRS[rubPair];
  const pCount = 6;
  const eCount = activeStep === 3 ? 5 : activeStep === 4 ? 7 : 6;
  const netCharge = pCount - eCount;

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-what-is-charge-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: scrolling step cards */}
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

      {/* Right column: sticky animation stage */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70"
        >
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
                অ্যানিমেশন · চার্জ কী ও কীভাবে তৈরি হয়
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
                      ? "w-4 bg-accent"
                      : idx < activeStep
                        ? "w-1.5 bg-accent/45"
                        : "w-1.5 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Interactive pair toggle on Step 6 */}
          {activeStep === 6 && (
            <div className="mb-2 flex items-center gap-1.5 rounded-xl border border-border bg-surface-muted/50 px-2.5 py-1.5 sm:mb-3 sm:px-3">
              <button
                type="button"
                onClick={() => setRubPair("hair-comb")}
                className={cn(
                  "cursor-pointer rounded-md px-2.5 py-1 text-[10.5px] font-semibold transition-colors",
                  rubPair === "hair-comb"
                    ? "bg-accent text-white"
                    : "bg-surface text-muted hover:text-foreground"
                )}
              >
                শুকনো চুল + চিরুনি
              </button>
              <button
                type="button"
                onClick={() => setRubPair("glass-silk")}
                className={cn(
                  "cursor-pointer rounded-md px-2.5 py-1 text-[10.5px] font-semibold transition-colors",
                  rubPair === "glass-silk"
                    ? "bg-accent text-white"
                    : "bg-surface text-muted hover:text-foreground"
                )}
              >
                কাচদণ্ড + রেশম কাপড়
              </button>
            </div>
          )}

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 232"
              className="h-auto w-full"
              role="img"
              aria-label="বস্তু থেকে পরমাণু, প্রোটন-ইলেকট্রন এবং চার্জ তৈরির অ্যানিমেশন"
            >
              <defs>
                <filter id="wcGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Step 0: Object -> Molecules -> Atom zoom chain */}
              {activeStep === 0 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">
                    যেকোনো বস্তুকে জুম করে ভেতরে দেখলে:
                  </text>

                  {/* Object */}
                  <rect x="26" y="72" width="96" height="72" rx="12" fill="#1e293b" stroke="#64748b" strokeWidth="1.8" />
                  <rect x="40" y="96" width="68" height="14" rx="5" fill="#38bdf8" />
                  {[48, 56, 64, 72, 80, 88, 96].map((tx) => (
                    <line key={tx} x1={tx} y1="110" x2={tx} y2="124" stroke="#7dd3fc" strokeWidth="2.4" strokeLinecap="round" />
                  ))}
                  <text x="74" y="166" textAnchor="middle" fill="#e2e8f0" fontSize="10.2" fontWeight="700">সাধারণ বস্তু</text>
                  <text x="74" y="180" textAnchor="middle" fill="#94a3b8" fontSize="8.8">(যেমন চিরুনি)</text>

                  <text x="148" y="114" textAnchor="middle" fill="#fde047" fontSize="18" fontWeight="700">→</text>

                  {/* Molecules */}
                  <circle cx="222" cy="108" r="44" fill="#0c2238" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="4 3" />
                  {[
                    [206, 94],
                    [236, 90],
                    [218, 122],
                    [242, 118],
                  ].map(([mx, my], i) => (
                    <g key={i}>
                      <circle cx={mx} cy={my} r="8.5" fill="#38bdf8" fillOpacity="0.35" stroke="#7dd3fc" strokeWidth="1.2" />
                      <circle cx={mx + 7} cy={my + 4} r="5.5" fill="#a78bfa" fillOpacity="0.45" stroke="#c4b5fd" strokeWidth="1" />
                    </g>
                  ))}
                  <text x="222" y="170" textAnchor="middle" fill="#7dd3fc" fontSize="10.2" fontWeight="700">অসংখ্য অণু</text>
                  <text x="222" y="184" textAnchor="middle" fill="#94a3b8" fontSize="8.8">(Molecules)</text>

                  <text x="294" y="114" textAnchor="middle" fill="#fde047" fontSize="18" fontWeight="700">→</text>

                  {/* Atom */}
                  <circle cx="384" cy="108" r="52" fill="#042f2e" stroke="#2dd4bf" strokeWidth="1.8" />
                  <circle cx="384" cy="108" r="24" fill="none" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.2" />
                  <circle cx="384" cy="108" r="40" fill="none" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.2" />
                  <circle cx="384" cy="108" r="11" fill="#fb7185" />
                  <circle cx="384" cy="68" r="4.5" fill="#38bdf8" />
                  <circle cx="384" cy="148" r="4.5" fill="#38bdf8" />
                  <circle cx="408" cy="108" r="4" fill="#38bdf8" />
                  <text x="384" y="178" textAnchor="middle" fill="#5eead4" fontSize="10.2" fontWeight="700">পরমাণু (Atom)</text>
                  <text x="384" y="192" textAnchor="middle" fill="#94a3b8" fontSize="8.8">(প্রোটন, নিউট্রন ও ইলেকট্রন)</text>
                </g>
              )}

              {/* Steps 1, 2, 3, 4: Interactive atom diagram */}
              {activeStep >= 1 && activeStep <= 4 && (
                <g>
                  {/* Orbit rings */}
                  <circle cx={CX} cy={CY} r={R_IN} fill="none" stroke="#475569" strokeDasharray="3 3" strokeWidth="1.3" />
                  <circle cx={CX} cy={CY} r={R_OUT} fill="none" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.4" />

                  {/* Nucleus glow + clustered protons (+) and neutrons (0) */}
                  <circle cx={CX} cy={CY} r="19" fill="#fb7185" fillOpacity="0.18" stroke="#fda4af" strokeWidth="1.2" />
                  {[
                    [-7, -5, true],
                    [6, -6, true],
                    [0, 1, false],
                    [-7, 6, false],
                    [6, 5, true],
                    [0, -9, false],
                    [-2, -2, true],
                    [2, 9, false],
                    [-9, 1, true],
                    [9, -1, true],
                  ].map(([dx, dy, isP], i) => (
                    <circle
                      key={i}
                      cx={CX + Number(dx)}
                      cy={CY + Number(dy)}
                      r="4.2"
                      fill={isP ? "#f43f5e" : "#94a3b8"}
                      stroke="#0f172a"
                      strokeWidth="0.6"
                    />
                  ))}

                  {/* Inner shell electrons (2) */}
                  {[0, 1].map((i) => (
                    <g key={i} className="wc-e-in">
                      <circle r="6" fill="#38bdf8" filter="url(#wcGlow)" />
                      <text y="3.2" textAnchor="middle" fill="#082f49" fontSize="9" fontWeight="800">−</text>
                    </g>
                  ))}

                  {/* Outer shell electrons (3 on step 3 because 1 leaves, 4 otherwise) */}
                  {(activeStep === 3 ? [0, 1, 2] : [0, 1, 2, 3]).map((i) => (
                    <g key={i} className="wc-e-out">
                      <circle r="6.5" fill="#38bdf8" filter="url(#wcGlow)" />
                      <text y="3.3" textAnchor="middle" fill="#082f49" fontSize="9.5" fontWeight="800">−</text>
                    </g>
                  ))}

                  {/* Leaving / arriving electron on steps 3 & 4 */}
                  {(activeStep === 3 || activeStep === 4) && (
                    <g className="wc-e-extra">
                      <circle r="7.2" fill={activeStep === 3 ? "#fbbf24" : "#c084fc"} filter="url(#wcGlow)" />
                      <text y="3.5" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="800">−</text>
                    </g>
                  )}

                  {/* Legend on left */}
                  <g fontSize="9.4" fontWeight="600">
                    <circle cx="26" cy="40" r="5" fill="#f43f5e" />
                    <text x="36" y="43" fill="#fda4af">প্রোটন (+)</text>
                    <circle cx="26" cy="58" r="5" fill="#94a3b8" />
                    <text x="36" y="61" fill="#cbd5e1">নিউট্রন (০)</text>
                    <circle cx="26" cy="76" r="5" fill="#38bdf8" />
                    <text x="36" y="79" fill="#7dd3fc">ইলেকট্রন (−)</text>
                  </g>

                  {/* Action label on right for steps 3 & 4 */}
                  {activeStep === 3 && (
                    <text x="394" y="62" textAnchor="middle" fill="#fcd34d" fontSize="9.8" fontWeight="700">
                      ইলেকট্রন বেরিয়ে যাচ্ছে →
                    </text>
                  )}
                  {activeStep === 4 && (
                    <text x="394" y="62" textAnchor="middle" fill="#e9d5ff" fontSize="9.8" fontWeight="700">
                      ← ইলেকট্রন যোগ হচ্ছে
                    </text>
                  )}

                  {/* Live charge balance pill at bottom */}
                  <rect
                    x="54"
                    y="194"
                    width="362"
                    height="28"
                    rx="9"
                    fill={
                      netCharge > 0
                        ? "#881337"
                        : netCharge < 0
                          ? "#3b0764"
                          : "#14532d"
                    }
                    stroke={
                      netCharge > 0
                        ? "#fb7185"
                        : netCharge < 0
                          ? "#c084fc"
                          : "#4ade80"
                    }
                    strokeWidth="1.2"
                  />
                  <text
                    x="235"
                    y="212"
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="10.4"
                    fontWeight="700"
                  >
                    {`প্রোটন (+${toBanglaDigits(pCount)}) + ইলেকট্রন (−${toBanglaDigits(eCount)}) = ${
                      netCharge > 0
                        ? `+${toBanglaDigits(netCharge)} (ধনাত্মক চার্জ +)`
                        : netCharge < 0
                          ? `−${toBanglaDigits(Math.abs(netCharge))} (ঋণাত্মক চার্জ −)`
                          : "০ (চার্জ-শূন্য / নিরপেক্ষ)"
                    }`}
                  </text>
                </g>
              )}

              {/* Step 5: Why protons don't move vs outer electrons */}
              {activeStep === 5 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="11.4" fontWeight="700">
                    কেন কেবল ইলেকট্রনই স্থানান্তরিত হয়?
                  </text>

                  {/* Left: Nucleus locked */}
                  <rect x="20" y="44" width="206" height="166" rx="12" fill="#4c0519" fillOpacity="0.45" stroke="#fb7185" strokeWidth="1.5" />
                  <circle cx="123" cy="108" r="24" fill="#f43f5e" fillOpacity="0.35" stroke="#fda4af" strokeWidth="2" />
                  <text x="123" y="112" textAnchor="middle" fill="#ffe4e6" fontSize="10.5" fontWeight="700">প্রোটন (+)</text>
                  <text x="123" y="156" textAnchor="middle" fill="#fecdd3" fontSize="9.8" fontWeight="700">
                    সবল নিউক্লীয় বলে দৃঢ়ভাবে বাঁধা
                  </text>
                  <text x="123" y="172" textAnchor="middle" fill="#e2e8f0" fontSize="9.1">
                    ভর ≈ ইলেকট্রনের ১,৮৩৬ গুণ
                  </text>
                  <text x="123" y="190" textAnchor="middle" fill="#fda4af" fontSize="9.6" fontWeight="700">
                    সাধারণ ঘর্ষণে নড়ে না ✕
                  </text>

                  {/* Right: Outer electron loose */}
                  <rect x="244" y="44" width="206" height="166" rx="12" fill="#082f49" fillOpacity="0.65" stroke="#38bdf8" strokeWidth="1.5" />
                  <circle cx="347" cy="108" r="18" fill="#38bdf8" fillOpacity="0.35" stroke="#7dd3fc" strokeWidth="2" />
                  <text x="347" y="112" textAnchor="middle" fill="#e0f2fe" fontSize="10.5" fontWeight="700">ইলেকট্রন</text>
                  <text x="347" y="156" textAnchor="middle" fill="#bae6fd" fontSize="9.8" fontWeight="700">
                    বাইরের কক্ষপথে আলগা অবস্থায়
                  </text>
                  <text x="347" y="172" textAnchor="middle" fill="#e2e8f0" fontSize="9.1">
                    ভর অত্যন্ত কম (খুবই হালকা)
                  </text>
                  <text x="347" y="190" textAnchor="middle" fill="#86efac" fontSize="9.6" fontWeight="700">
                    সহজেই আসা-যাওয়া করে ✓
                  </text>
                </g>
              )}

              {/* Step 6: Friction electron transfer between two materials */}
              {activeStep === 6 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                    ঘর্ষণের ফলে ইলেকট্রন স্থানান্তর (মোট চার্জ সর্বদা ০!)
                  </text>

                  {/* Left material */}
                  <rect x="28" y="64" width="128" height="106" rx="14" fill="#1e293b" stroke={pair.leftColor} strokeWidth="2.2" />
                  <text x="92" y="96" textAnchor="middle" fill={pair.leftColor} fontSize="11" fontWeight="700">
                    {pair.leftLabel}
                  </text>
                  <text x="92" y="118" textAnchor="middle" fill="#fda4af" fontSize="16" fontWeight="800">
                    + + +
                  </text>
                  <text x="92" y="142" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">
                    {pair.leftSub}
                  </text>
                  <text x="92" y="158" textAnchor="middle" fill="#fda4af" fontSize="9.2" fontWeight="700">
                    মোট চার্জ: +৩
                  </text>

                  {/* Right material */}
                  <rect x="314" y="64" width="128" height="106" rx="14" fill="#1e293b" stroke={pair.rightColor} strokeWidth="2.2" />
                  <text x="378" y="96" textAnchor="middle" fill={pair.rightColor} fontSize="10.4" fontWeight="700">
                    {pair.rightLabel}
                  </text>
                  <text x="378" y="118" textAnchor="middle" fill="#c4b5fd" fontSize="16" fontWeight="800">
                    − − −
                  </text>
                  <text x="378" y="142" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">
                    {pair.rightSub}
                  </text>
                  <text x="378" y="158" textAnchor="middle" fill="#c4b5fd" fontSize="9.2" fontWeight="700">
                    মোট চার্জ: −৩
                  </text>

                  {/* Transfer arrow hint */}
                  <path d="M 164 102 Q 235 58 306 102" fill="none" stroke="#38bdf8" strokeDasharray="4 4" strokeWidth="1.4" />
                  <text x="235" y="128" textAnchor="middle" fill="#7dd3fc" fontSize="9.2" fontWeight="700">
                    ইলেকট্রন (−) →
                  </text>

                  {/* Hopping electrons */}
                  {[0, 1, 2].map((i) => (
                    <g key={i} className="wc-hop-e">
                      <circle r="6.5" fill="#38bdf8" filter="url(#wcGlow)" />
                      <text y="3.3" textAnchor="middle" fill="#082f49" fontSize="9.5" fontWeight="800">−</text>
                    </g>
                  ))}

                  {/* Conservation pill */}
                  <rect x="86" y="190" width="298" height="26" rx="8" fill="#14532d" stroke="#4ade80" strokeWidth="1.1" />
                  <text x="235" y="207" textAnchor="middle" fill="#bbf7d0" fontSize="9.8" fontWeight="700">
                    চার্জের সংরক্ষণ: (+৩) + (−৩) = ০ (সৃষ্টি বা ধ্বংস হয়নি ✓)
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
