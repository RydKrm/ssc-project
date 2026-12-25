"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface MagStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: MagStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "চৌম্বক আবেশে",
    title: "পদ্ধতি ১: শক্তিশালী চুম্বকের পাশে রাখলেই অস্থায়ী চুম্বকত্ব আসে!",
    body: (
      <>
        যখন একটি সাধারণ <strong>নরম লোহার</strong> দণ্ডকে কোনো শক্তিশালী
        চুম্বকের কাছে রাখা হয়, তখন বাহ্যিক চৌম্বক ক্ষেত্রের প্রভাবে তার
        ডোমেইনগুলো খুব সহজেই সারিবদ্ধ হয়ে পড়ে — ফলে লোহার দণ্ডটি নিজেই একটি
        চুম্বক হয়ে অন্য আলপিনগুলোকেও টেনে ধরে! তবে চুম্বকটি সরিয়ে নিলেই নরম
        লোহার ডোমেইনগুলো আবার এলোমেলো হয়ে চুম্বক ধর্ম প্রায় সাথে সাথেই চলে যায়।
      </>
    ),
    caption: "নরম লোহা দ্রুত চুম্বকত্ব পায় — কিন্তু চুম্বক সরালেই দ্রুত হারিয়ে ফেলে।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "একমুখী ঘর্ষণ",
    title: "পদ্ধতি ২: একদিকে বারবার ঘষে স্থায়ী চুম্বক তৈরি!",
    body: (
      <>
        একটি <strong>ইস্পাতের</strong> ছুরি বা দণ্ডের ওপর একটি চুম্বকের{" "}
        <strong>একই মেরু</strong> দিয়ে <strong>একই দিকে</strong> বারবার
        (যেমন বাম থেকে ডানে) ঘষলে প্রতিটি ঘর্ষণে ইস্পাতের ভেতরের ডোমেইনগুলো
        ধীরে ধীরে একই দিকে ঘুরে সারিবদ্ধ হতে থাকে! ইস্পাতের ডোমেইনগুলো সহজে
        নড়ে না, তাই চুম্বক সরিয়ে নিলেও তারা সারিবদ্ধই থেকে যায় — এভাবেই তৈরি হয়{" "}
        <strong>স্থায়ী চুম্বক</strong>!
      </>
    ),
    caption: "ইস্পাতের দণ্ডে একদিকে বারবার ঘর্ষণ ⇒ ডোমেইন সারিবদ্ধ → স্থায়ী চুম্বক ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "তড়িৎচুম্বক!",
    title: "পদ্ধতি ৩: তার জড়িয়ে বিদ্যুৎ পাঠালে শক্তিশালী তড়িৎচুম্বক!",
    body: (
      <>
        সবচেয়ে শক্তিশালী ও নিয়ন্ত্রণযোগ্য উপায় হলো{" "}
        <strong>তড়িৎপ্রবাহ ব্যবহার করা</strong>! একটি নরম লোহার দণ্ডের
        চারপাশে ইনসুলেটেড তামার তার পেঁচিয়ে (<strong>সলিনয়েড</strong>) ব্যাটারি
        থেকে বিদ্যুৎ পাঠালে শক্তিশালী চৌম্বক ক্ষেত্র তৈরি হয় এবং লোহার সব
        ডোমেইন মুহূর্তেই সারিবদ্ধ হয়ে ওঠে — একে বলে{" "}
        <strong>তড়িৎচুম্বক (Electromagnet)</strong>! সুইচ অন করলে প্রবল
        চুম্বক, সুইচ অফ করলে চুম্বকত্ব উধাও!{" "}
        <em>(এই অধ্যায়ের পরের পাঠগুলোতে এটিই আমরা গভীরভাবে শিখব!)</em>
      </>
    ),
    caption: "কয়েল + বিদ্যুৎ + নরম লোহা = ইচ্ছেমতো অন-অফ করা শক্তিশালী তড়িৎচুম্বক ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "চুম্বকত্ব নষ্ট হওয়া",
    title: "কখন চুম্বক ধর্ম নষ্ট হয়ে যায়? (তাপ ও প্রবল আঘাত!)",
    body: (
      <>
        যেভাবে ডোমেইনগুলোকে সারিবদ্ধ করে চুম্বকত্ব আনা যায়, ঠিক তেমনি সেগুলোকে
        আবার <strong>এলোমেলো</strong> করে দিলে চুম্বকত্ব নষ্টও হয়ে যায়!
        চুম্বককে বারবার <strong>হাতুড়ি দিয়ে পেটালে</strong>, ওপর থেকে ফেললে বা
        প্রচণ্ড <strong>তাপ</strong> দিলে (লোহার জন্য প্রায়{" "}
        <span className="font-mono text-[0.92em]">770°C</span>, যাকে{" "}
        <strong>কিউরি তাপমাত্রা</strong> বলে) পরমাণুগুলোর তীব্র কম্পনে
        সারিবদ্ধ ডোমেইনগুলো ভেঙে এলোমেলো হয়ে পড়ে এবং বস্তুটি সাধারণ লোহায় ফিরে
        আসে!
      </>
    ),
    caption: "তীব্র তাপ (কিউরি তাপমাত্রা) বা হাতুড়ির আঘাত ⇒ ডোমেইন এলোমেলো → চুম্বকত্ব শেষ!",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "নরম লোহা বনাম ইস্পাত",
    title: "কোন কাজে নরম লোহা, আর কোন কাজে ইস্পাত?",
    body: (
      <>
        এখন সবকিছু মিলে গেল! <strong>নরম লোহা</strong> খুব সহজেই চুম্বক হয়,
        আবার চুম্বক ক্ষেত্র সরালেই সহজেই চুম্বকত্ব হারিয়ে ফেলে — তাই ক্রেন,
        কলিং বেল বা ট্রান্সফরমারের <strong>অস্থায়ী তড়িৎচুম্বকে</strong> নরম
        লোহা সেরা। অন্যদিকে <strong>ইস্পাত</strong> চুম্বক হতে একটু বেশি শক্তি
        চায়, কিন্তু একবার হয়ে গেলে বহু বছর ধরে তা ধরে রাখে — তাই কম্পাস ও
        স্পিকারের <strong>স্থায়ী চুম্বকে</strong> ইস্পাত (বা বিশেষ সংকর) ব্যবহার
        করা হয়!
      </>
    ),
    caption: "অস্থায়ী/তড়িৎচুম্বক ⇒ নরম লোহা · স্থায়ী চুম্বক ⇒ ইস্পাত বা বিশেষ সংকর ✓",
  },
];

export function MagnetizationScrollStory() {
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

      if (activeStep === 1) {
        const strokeMag = root.querySelector<SVGGElement>(".mgs-stroke");
        if (strokeMag) {
          tlRef.current = gsap
            .timeline({ repeat: -1 })
            .fromTo(
              strokeMag,
              { x: -110, y: 0 },
              { x: 110, y: 0, duration: 1.4, ease: "power1.inOut" }
            )
            .to(strokeMag, { y: -22, duration: 0.25 })
            .to(strokeMag, { x: -110, duration: 0.35 })
            .to(strokeMag, { y: 0, duration: 0.25 });
        }
      } else if (activeStep === 2) {
        const dots = root.querySelectorAll<SVGGElement>(".mgs-e");
        const sim = { t: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 1,
          duration: 2.0,
          ease: "none",
          onUpdate: () => {
            dots.forEach((g, i) => {
              const p = (sim.t + i / dots.length) % 1;
              const x = 112 + p * 246;
              g.setAttribute("transform", `translate(${x.toFixed(1)}, 174)`);
            });
          },
        });
      } else if (activeStep === 3) {
        const heat = root.querySelectorAll<SVGElement>(".mgs-flame");
        if (heat.length > 0) {
          tlRef.current = gsap.timeline({ repeat: -1, yoyo: true }).fromTo(
            heat,
            { opacity: 0.35 },
            { opacity: 1, duration: 0.35, stagger: 0.08, ease: "sine.inOut" }
          );
        }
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
      data-magnetization-story="true"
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
                GSAP অ্যানিমেশন · চুম্বকত্ব তৈরি ও নষ্ট · {current.badge}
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
              aria-label="আবেশ, একমুখী ঘর্ষণ ও তড়িৎপ্রবাহ দিয়ে চুম্বক তৈরি এবং তাপ বা আঘাতে চুম্বকত্ব নষ্ট হওয়া"
            >
              {/* Step 0: Induction */}
              {activeStep === 0 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#fde68a" fontSize="11.2" fontWeight="700">
                    পদ্ধতি ১: চুম্বকের পাশে নরম লোহা → অস্থায়ী চুম্বক!
                  </text>
                  <rect x="64" y="88" width="60" height="44" rx="4" fill="#2563eb" />
                  <rect x="124" y="88" width="60" height="44" rx="4" fill="#e11d48" />
                  <text x="94" y="116" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">S</text>
                  <text x="154" y="116" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">N</text>
                  {/* Soft iron bar stuck beside it */}
                  <rect x="210" y="92" width="128" height="36" rx="5" fill="#334155" stroke="#4ade80" strokeWidth="2.4" />
                  <text x="274" y="114" textAnchor="middle" fill="#a7f3d0" fontSize="10.2" fontWeight="700">
                    নরম লোহা (S → N)
                  </text>
                  {/* Small paperclip sticking to far end */}
                  <rect x="342" y="99" width="44" height="22" rx="11" fill="none" stroke="#cbd5e1" strokeWidth="3" />
                  <text x="235" y="176" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontWeight="700">
                    চুম্বকটি সরিয়ে নিলে লোহার আলপিন টেনে ধরার ক্ষমতা চলে যাবে!
                  </text>
                </g>
              )}

              {/* Step 1: One-direction stroking */}
              {activeStep === 1 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#7dd3fc" fontSize="11.2" fontWeight="700">
                    পদ্ধতি ২: একদিকে বারবার ঘষে ইস্পাতকে স্থায়ী চুম্বক বানানো →
                  </text>
                  {/* Steel bar */}
                  <rect x="108" y="128" width="254" height="34" rx="5" fill="#334155" stroke="#38bdf8" strokeWidth="2.2" />
                  <text x="235" y="149" textAnchor="middle" fill="#bae6fd" fontSize="10.5" fontWeight="700">
                    ইস্পাতের দণ্ড (ডোমেইন → → →)
                  </text>
                  {/* Moving magnet stroking across top */}
                  <g className="mgs-stroke">
                    <rect x="216" y="72" width="38" height="54" rx="4" fill="#e11d48" stroke="#fff" strokeWidth="1.2" />
                    <text x="235" y="106" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">N</text>
                  </g>
                  <text x="235" y="192" textAnchor="middle" fill="#86efac" fontSize="9.8" fontWeight="700">
                    সর্বদা একই মেরু দিয়ে একই দিকে ঘষতে হয়!
                  </text>
                </g>
              )}

              {/* Step 2: Electromagnet */}
              {activeStep === 2 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#a7f3d0" fontSize="11.2" fontWeight="700">
                    পদ্ধতি ৩: তড়িৎচুম্বক (বিদ্যুৎ পাঠালেই শক্তিশালী চুম্বক ✓)
                  </text>
                  {/* Iron core */}
                  <rect x="130" y="88" width="210" height="38" rx="6" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
                  <text x="235" y="111" textAnchor="middle" fill="#e2e8f0" fontSize="10.4" fontWeight="700">নরম লোহার মজ্জা</text>
                  {/* Coil turns */}
                  {[152, 178, 204, 230, 256, 282, 308].map((cx, i) => (
                    <ellipse key={i} cx={cx} cy="107" rx="9" ry="26" fill="none" stroke="#f59e0b" strokeWidth="3.2" />
                  ))}
                  {/* Circuit wire & battery */}
                  <path d="M 112 107 L 112 174 L 358 174 L 358 107" fill="none" stroke="#64748b" strokeWidth="3" />
                  <rect x="195" y="158" width="80" height="30" rx="6" fill="#1e293b" stroke="#fb7185" strokeWidth="2" />
                  <text x="235" y="177" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontWeight="800">ব্যাটারি</text>
                  {[0, 1, 2].map((i) => (
                    <g key={i} className="mgs-e">
                      <circle r="4.5" fill="#38bdf8" />
                    </g>
                  ))}
                  <text x="108" y="106" textAnchor="end" fill="#fda4af" fontSize="14" fontWeight="800">N</text>
                  <text x="362" y="106" textAnchor="start" fill="#93c5fd" fontSize="14" fontWeight="800">S</text>
                  <text x="235" y="208" textAnchor="middle" fill="#fde68a" fontSize="9.4" fontWeight="700">
                    সুইচ অন ⇒ চুম্বক চালু · সুইচ অফ ⇒ চুম্বকত্ব উধাও!
                  </text>
                </g>
              )}

              {/* Step 3: Demagnetization by heat */}
              {activeStep === 3 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#fca5a5" fontSize="11.2" fontWeight="700">
                    তীব্র তাপ (কিউরি তাপমাত্রা) বা আঘাতে চুম্বকত্ব নষ্ট!
                  </text>
                  <rect x="116" y="72" width="238" height="48" rx="8" fill="#450a0a" stroke="#fb7185" strokeWidth="2.5" />
                  <text x="235" y="100" textAnchor="middle" fill="#fecdd3" fontSize="11.5" fontWeight="700">
                    ডোমেইন আবার এলোমেলো (↺ ↗ ↙ ↻)
                  </text>
                  {/* Flames underneath */}
                  {[160, 200, 240, 280, 310].map((fx, i) => (
                    <path
                      key={i}
                      className="mgs-flame"
                      d={`M ${fx} 174 Q ${fx - 10} 148 ${fx} 126 Q ${fx + 10} 148 ${fx} 174`}
                      fill="#f97316"
                      stroke="#fde047"
                      strokeWidth="1.5"
                    />
                  ))}
                  <text x="235" y="198" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontWeight="700">
                    লোহার কিউরি তাপমাত্রা ≈ ৭৭০ °C (এর ওপরে চুম্বকত্ব থাকে না)
                  </text>
                </g>
              )}

              {/* Step 4: Soft Iron vs Steel comparison */}
              {activeStep === 4 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#bae6fd" fontSize="11.2" fontWeight="700">
                    নরম লোহা বনাম ইস্পাত: কোনটি কোথায় সেরা?
                  </text>
                  <rect x="26" y="54" width="198" height="136" rx="12" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.2" />
                  <text x="125" y="80" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="800">নরম লোহা (Soft Iron)</text>
                  <text x="125" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="10">• সহজেই চুম্বক হয়</text>
                  <text x="125" y="132" textAnchor="middle" fill="#e2e8f0" fontSize="10">• সহজেই চুম্বকত্ব হারায়</text>
                  <text x="125" y="160" textAnchor="middle" fill="#86efac" fontSize="9.8" fontWeight="700">তড়িৎচুম্বক ও ক্রেনে সেরা ✓</text>

                  <rect x="246" y="54" width="198" height="136" rx="12" fill="#1e293b" stroke="#fde047" strokeWidth="2.2" />
                  <text x="345" y="80" textAnchor="middle" fill="#fde047" fontSize="12" fontWeight="800">ইস্পাত (Steel)</text>
                  <text x="345" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="10">• ধীরে চুম্বক হয়</text>
                  <text x="345" y="132" textAnchor="middle" fill="#e2e8f0" fontSize="10">• দীর্ঘদিন চুম্বকত্ব ধরে রাখে</text>
                  <text x="345" y="160" textAnchor="middle" fill="#86efac" fontSize="9.8" fontWeight="700">স্থায়ী চুম্বক ও কম্পাসে সেরা ✓</text>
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
