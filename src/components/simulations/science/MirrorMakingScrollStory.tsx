"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface MirrorStep {
  id: number;
  badge: string;
  stageLabel: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const MIRROR_STEPS: MirrorStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    stageLabel: "স্বচ্ছ কাচ",
    title: "সাধারণ স্বচ্ছ কাচে চেহারা দেখা যায় না কেন?",
    body: (
      <>
        যে মসৃণ ও চকচকে তলে আলোর <strong>নিয়মিত প্রতিফলন</strong> ঘটে, তাকে{" "}
        <strong>আয়না বা দর্পণ (Mirror)</strong> বলে। কিন্তু একটি সাধারণ{" "}
        <strong>স্বচ্ছ কাচ</strong> নিলে আলো কাচের ভেতর দিয়ে সোজা ওপারে চলে
        যায় — তাই তাতে ভালোভাবে নিজের চেহারা দেখা যায় না!
      </>
    ),
    caption: "পারা ছাড়া সাধারণ স্বচ্ছ কাচ দিয়ে বেশিরভাগ আলোই সোজা ওপারে বেরিয়ে যায়।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    stageLabel: "মসৃণ কাচের পাত",
    title: "প্রথমে সমতল ও মসৃণ স্বচ্ছ কাচের পাত নেওয়া",
    body: (
      <>
        আয়না বানানোর জন্য প্রথমেই একদম সমতল, দাগহীন ও মসৃণ একটি{" "}
        <strong>স্বচ্ছ কাচের পাত</strong> নেওয়া হয়। এর{" "}
        <strong>সামনের পৃষ্ঠ</strong> দিয়ে আলো ভেতরে ঢোকে, আর আয়না বানানোর মূল
        কাজটি করা হয় কাচের <strong>পেছনের পৃষ্ঠে</strong>!
      </>
    ),
    caption: "সামনের পৃষ্ঠ স্বচ্ছ থাকবে; আলো প্রতিফলিত করার প্রলেপটি বসবে পেছনের পৃষ্ঠে।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    stageLabel: "পারা / সিলভারিং",
    title: "পেছনের পৃষ্ঠে পারা লাগানো বা সিলভারিং (Silvering)",
    body: (
      <>
        কাচটির <strong>পেছনের পৃষ্ঠে</strong> রূপা (Silver) বা অ্যালুমিনিয়ামের
        খুব পাতলা ও চকচকে একটি প্রলেপ দেওয়া হয়। চলতি কথায় একে{" "}
        <strong>&ldquo;পারা লাগানো&rdquo;</strong> এবং বিজ্ঞানের ভাষায়{" "}
        <strong>সিলভারিং (Silvering)</strong> বলে!
      </>
    ),
    caption: "চকচকে রুপালি প্রলেপ (পারা/সিলভারিং) আলোর ওপারে যাওয়ার পথ আটকে দেয়।",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    stageLabel: "সুরক্ষা রঙ",
    title: "প্রলেপ বাঁচাতে লাল বা গাঢ় রঙের আবরণ",
    body: (
      <>
        ওই পাতলা রুপালি/পারা প্রলেপটি খুব নাজুক — সহজেই আঁচড়ে বা ঘষা লেগে নষ্ট
        হয়ে যেতে পারে! তাই তার ওপর <strong>লাল, ধূসর বা গাঢ় রঙের</strong>{" "}
        আরেকটি মজবুত <strong>সুরক্ষার আবরণ (Paint Layer)</strong> লাগিয়ে দেওয়া
        হয়।
      </>
    ),
    caption: "লাল বা গাঢ় রঙের আবরণটি রুপালি প্রলেপকে আঁচড় ও ক্ষয় থেকে রক্ষা করে।",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    stageLabel: "সমতল আয়না তৈরি!",
    title: "পারা লাগানো কাচ যেভাবে ৯০%–৯৫% আলো ফেরায়",
    body: (
      <>
        এবার সামনের দিক থেকে আলো এসে <strong>স্বচ্ছ কাচের ভেতর দিয়ে</strong>{" "}
        গিয়ে পেছনের ওই <strong>রুপালি প্রলেপে (পারায়)</strong> ধাক্কা খায় এবং
        প্রায় <strong>৯০%–৯৫% আলো</strong> সুশৃঙ্খলভাবে প্রতিফলিত হয়ে ফিরে
        আসে — এটাই আমাদের পরিচিত <strong>সমতল আয়না (Plane Mirror)</strong>!
      </>
    ),
    caption: "স্বচ্ছ কাচ → রুপালি প্রলেপে ধাক্কা → প্রায় ৯০%–৯৫% আলো নিয়মিত প্রতিফলিত ✓",
  },
];

const PHOTON_LANES = [0, 1, 2];

export function MirrorMakingScrollStory() {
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

      if (activeStep === 0) {
        // Light passes straight through plain clear glass
        const dots = stageRef.current.querySelectorAll<SVGCircleElement>(
          ".pass-photon"
        );
        dots.forEach((el, idx) => {
          gsap.fromTo(
            el,
            { x: 0, y: 0, opacity: 1 },
            {
              x: 345,
              y: 40 + (idx % 3) * 4,
              opacity: 0.25,
              duration: 1.75,
              delay: idx * 0.35,
              repeat: -1,
              ease: "none",
            }
          );
        });
      }

      if (activeStep === 1) {
        // Gentle highlight pulse on the back surface where silvering will go
        gsap.to(".back-face-target", {
          opacity: 1,
          strokeWidth: 3.5,
          duration: 0.85,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (activeStep === 2) {
        // Animated silvering sweep down the back surface of the glass
        gsap.fromTo(
          ".silver-coat-layer",
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1.4,
            ease: "power2.out",
            transformOrigin: "top center",
          }
        );
        gsap.fromTo(
          ".silver-brush",
          { y: 0, opacity: 1 },
          {
            y: 120,
            opacity: 0.25,
            duration: 1.4,
            ease: "power2.out",
            repeat: -1,
            repeatDelay: 0.8,
          }
        );
      }

      if (activeStep === 3) {
        // Animated red protective paint sweep behind the silver layer
        gsap.fromTo(
          ".paint-coat-layer",
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1.35,
            ease: "power2.out",
            transformOrigin: "top center",
          }
        );
        gsap.fromTo(
          ".paint-brush",
          { y: 0, opacity: 1 },
          {
            y: 120,
            opacity: 0.25,
            duration: 1.35,
            ease: "power2.out",
            repeat: -1,
            repeatDelay: 0.8,
          }
        );
      }

      if (activeStep === 4) {
        // Photons enter glass, hit the silver coating, and bounce back cleanly!
        const sim = { t: 0 };
        const photons = gsap.utils.toArray<SVGCircleElement>(".ref-photon");
        const render = () => {
          photons.forEach((el, idx) => {
            const p = (sim.t * 0.45 + idx * 0.33) % 1;
            const sy = 56 + idx * 14;
            const sx = 64;
            const mx = 236; // Hits the inner silvered face!
            const my = 92 + idx * 12;

            if (p < 0.5) {
              const q = p / 0.5;
              el.setAttribute("cx", (sx + (mx - sx) * q).toFixed(1));
              el.setAttribute("cy", (sy + (my - sy) * q).toFixed(1));
              el.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              const ex = 64;
              const ey = 148 + idx * 10;
              el.setAttribute("cx", (mx + (ex - mx) * q).toFixed(1));
              el.setAttribute("cy", (my + (ey - my) * q).toFixed(1));
              el.setAttribute("fill", "#38bdf8");
            }
          });
        };

        render();
        gsap.to(sim, {
          t: 5,
          duration: 5,
          repeat: -1,
          ease: "none",
          onUpdate: render,
        });
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = MIRROR_STEPS[activeStep] ?? MIRROR_STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-mirror-making-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)] md:items-start md:gap-8"
    >
      {/* Left column: 5 scrolling steps */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {MIRROR_STEPS.map((step, idx) => {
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
                  {step.badge} / {toBanglaDigits(MIRROR_STEPS.length)}
                </span>
                <span
                  className={cn(
                    "text-[11px] font-medium transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.stageLabel}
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

      {/* Right column: sticky GSAP glass -> silvering -> mirror animation */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-3 py-2 sm:px-4 sm:py-3 dark:border-slate-800">
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                GSAP অ্যানিমেশন · কাচ থেকে আয়না তৈরি · {current.badge}
              </div>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {current.title}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1" aria-label="অ্যানিমেশন ধাপ">
              {MIRROR_STEPS.map((s, idx) => (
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
              viewBox="0 0 470 220"
              className="w-full"
              role="img"
              aria-label={current.title}
            >
              {/* STEP 1: Clear glass — light passes straight through */}
              {activeStep === 0 && (
                <g>
                  {/* Torch / light source */}
                  <rect x="22" y="54" width="38" height="28" rx="6" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
                  <circle cx="62" cy="68" r="8" fill="#fde047" />
                  <text x="41" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fde68a">
                    আলো
                  </text>

                  {/* Guide lines going straight through */}
                  {PHOTON_LANES.map((i) => (
                    <line
                      key={i}
                      x1="66"
                      y1={62 + i * 12}
                      x2="412"
                      y2={104 + i * 16}
                      stroke="#facc15"
                      strokeOpacity="0.28"
                      strokeDasharray="4 4"
                      strokeWidth="1.6"
                    />
                  ))}

                  {/* Clear glass sheet */}
                  <rect
                    x="220"
                    y="40"
                    width="22"
                    height="130"
                    rx="3"
                    fill="#38bdf8"
                    fillOpacity="0.22"
                    stroke="#7dd3fc"
                    strokeWidth="2"
                  />
                  <text x="231" y="30" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                    সাধারণ স্বচ্ছ কাচ
                  </text>

                  {/* Moving photons passing right through */}
                  {[0, 1, 2, 3, 4].map((i) => (
                    <circle
                      key={i}
                      className="pass-photon"
                      cx="66"
                      cy={62 + (i % 3) * 12}
                      r="5"
                      fill="#facc15"
                      stroke="#ffffff"
                      strokeWidth="1.1"
                    />
                  ))}

                  <text x="390" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="#f87171">
                    আলো ওপারে চলে যাচ্ছে ✗
                  </text>
                  <text x="235" y="206" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#cbd5e1">
                    পারা না থাকায় সাধারণ কাচে ভালোভাবে প্রতিবিম্ব তৈরি হয় না!
                  </text>
                </g>
              )}

              {/* STEP 2: Plain smooth glass sheet highlighting front vs back face */}
              {activeStep === 1 && (
                <g>
                  <rect
                    x="212"
                    y="42"
                    width="34"
                    height="128"
                    rx="4"
                    fill="#38bdf8"
                    fillOpacity="0.24"
                    stroke="#7dd3fc"
                    strokeWidth="2"
                  />
                  {/* Highlighted back surface */}
                  <line
                    className="back-face-target"
                    x1="246"
                    y1="44"
                    x2="246"
                    y2="168"
                    stroke="#fde047"
                    strokeWidth="2"
                    opacity="0.4"
                  />

                  {/* Left callout: Front face */}
                  <line x1="158" y1="88" x2="208" y2="88" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="3 3" />
                  <rect x="34" y="68" width="128" height="40" rx="8" fill="#0f172a" stroke="#38bdf8" />
                  <text x="98" y="85" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                    সামনের পৃষ্ঠ
                  </text>
                  <text x="98" y="100" textAnchor="middle" fontSize="9.2" fill="#cbd5e1">
                    স্বচ্ছ · আলো ঢুকবে
                  </text>

                  {/* Right callout: Back face */}
                  <line x1="252" y1="126" x2="298" y2="126" stroke="#fde047" strokeWidth="1.8" strokeDasharray="3 3" />
                  <rect x="298" y="104" width="144" height="46" rx="8" fill="#0f172a" stroke="#fde047" />
                  <text x="370" y="123" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde047">
                    পেছনের পৃষ্ঠ
                  </text>
                  <text x="370" y="139" textAnchor="middle" fontSize="9.2" fill="#fde68a">
                    এখানেই পারা লাগানো হবে →
                  </text>

                  <text x="235" y="204" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#cbd5e1">
                    প্রথম ধাপ: একদম সমতল ও মসৃণ একটি স্বচ্ছ কাচের পাত নির্বাচন
                  </text>
                </g>
              )}

              {/* STEP 3: Silvering / Parah coating being applied */}
              {activeStep === 2 && (
                <g>
                  {/* Glass layer */}
                  <rect
                    x="208"
                    y="44"
                    width="30"
                    height="124"
                    rx="3"
                    fill="#38bdf8"
                    fillOpacity="0.24"
                    stroke="#7dd3fc"
                    strokeWidth="2"
                  />
                  <text x="150" y="108" textAnchor="end" fontSize="10" fontWeight="700" fill="#7dd3fc">
                    স্বচ্ছ কাচ
                  </text>
                  <line x1="156" y1="104" x2="204" y2="104" stroke="#7dd3fc" strokeWidth="1.5" strokeDasharray="3 3" />

                  {/* Animated silver / parah layer */}
                  <rect
                    className="silver-coat-layer"
                    x="238"
                    y="44"
                    width="12"
                    height="124"
                    rx="2"
                    fill="#e2e8f0"
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                  />

                  {/* Brush / applicator dot */}
                  <g className="silver-brush">
                    <rect x="252" y="42" width="16" height="10" rx="3" fill="#fde047" />
                    <line x1="268" y1="47" x2="294" y2="47" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
                  </g>

                  <rect x="302" y="84" width="144" height="52" rx="8" fill="#0f172a" stroke="#e2e8f0" />
                  <text x="374" y="105" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#f8fafc">
                    রুপালি প্রলেপ (পারা)
                  </text>
                  <text x="374" y="122" textAnchor="middle" fontSize="9.2" fill="#cbd5e1">
                    Silver / Aluminium প্রলেপ
                  </text>

                  <text x="235" y="204" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fde047">
                    কাচের পেছনের পৃষ্ঠে পারা লাগানোর প্রক্রিয়াকে বলে সিলভারিং (Silvering)!
                  </text>
                </g>
              )}

              {/* STEP 4: Protective red/dark paint layer */}
              {activeStep === 3 && (
                <g>
                  {/* Layer 1: Glass */}
                  <rect
                    x="202"
                    y="44"
                    width="28"
                    height="124"
                    rx="3"
                    fill="#38bdf8"
                    fillOpacity="0.24"
                    stroke="#7dd3fc"
                    strokeWidth="2"
                  />
                  {/* Layer 2: Silver / Parah */}
                  <rect
                    x="230"
                    y="44"
                    width="11"
                    height="124"
                    fill="#e2e8f0"
                    stroke="#94a3b8"
                    strokeWidth="1.2"
                  />
                  {/* Layer 3: Animated red protective paint */}
                  <rect
                    className="paint-coat-layer"
                    x="241"
                    y="44"
                    width="12"
                    height="124"
                    rx="2"
                    fill="#b91c1c"
                    stroke="#f87171"
                    strokeWidth="1.4"
                  />

                  <g className="paint-brush">
                    <rect x="255" y="42" width="16" height="10" rx="3" fill="#f87171" />
                    <line x1="271" y1="47" x2="296" y2="47" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
                  </g>

                  {/* 3 Layer legend on right */}
                  <rect x="304" y="54" width="146" height="102" rx="10" fill="#0f172a" stroke="#475569" />
                  <circle cx="322" cy="78" r="5" fill="#7dd3fc" />
                  <text x="334" y="82" fontSize="9.8" fontWeight="700" fill="#7dd3fc">১. স্বচ্ছ কাচের পাত</text>
                  <circle cx="322" cy="104" r="5" fill="#e2e8f0" />
                  <text x="334" y="108" fontSize="9.8" fontWeight="700" fill="#f1f5f9">২. রুপালি প্রলেপ (পারা)</text>
                  <circle cx="322" cy="130" r="5" fill="#ef4444" />
                  <text x="334" y="134" fontSize="9.8" fontWeight="700" fill="#fca5a5">৩. লাল সুরক্ষা আবরণ</text>

                  <text x="235" y="204" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fca5a5">
                    সুরক্ষা রঙটি আঁচড় বা ঘষা থেকে পারা প্রলেপটিকে নিরাপদ রাখে!
                  </text>
                </g>
              )}

              {/* STEP 5: Completed Plane Mirror reflecting 90-95% of light */}
              {activeStep === 4 && (
                <g>
                  {/* Source */}
                  <rect x="22" y="50" width="38" height="28" rx="6" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
                  <circle cx="62" cy="64" r="8" fill="#fde047" />
                  <text x="41" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fde68a">
                    আলো
                  </text>

                  {/* Incident & reflected dashed guides */}
                  {PHOTON_LANES.map((i) => (
                    <g key={i}>
                      <line
                        x1="64"
                        y1={56 + i * 14}
                        x2="236"
                        y2={92 + i * 12}
                        stroke="#facc15"
                        strokeOpacity="0.35"
                        strokeDasharray="4 4"
                        strokeWidth="1.5"
                      />
                      <line
                        x1="236"
                        y1={92 + i * 12}
                        x2="64"
                        y2={148 + i * 10}
                        stroke="#38bdf8"
                        strokeOpacity="0.4"
                        strokeDasharray="4 4"
                        strokeWidth="1.5"
                      />
                    </g>
                  ))}

                  {/* Complete 3-layer mirror */}
                  <rect x="210" y="42" width="26" height="128" rx="3" fill="#38bdf8" fillOpacity="0.24" stroke="#7dd3fc" strokeWidth="1.8" />
                  <rect x="236" y="42" width="10" height="128" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.2" />
                  <rect x="246" y="42" width="11" height="128" rx="2" fill="#b91c1c" stroke="#f87171" strokeWidth="1.4" />

                  <text x="234" y="30" textAnchor="middle" fontSize="10" fontWeight="800" fill="#6ee7b7">
                    সমতল আয়না (পারা লাগানো কাচ) ✓
                  </text>

                  {/* Animated bouncing photons */}
                  {PHOTON_LANES.map((i) => (
                    <circle
                      key={i}
                      className="ref-photon"
                      cx="64"
                      cy={56 + i * 14}
                      r="5.2"
                      fill="#facc15"
                      stroke="#ffffff"
                      strokeWidth="1.2"
                    />
                  ))}

                  {/* Right badge: 90-95% reflected */}
                  <rect x="284" y="80" width="160" height="58" rx="10" fill="#064e3b" stroke="#10b981" strokeWidth="1.8" />
                  <text x="364" y="104" textAnchor="middle" fontSize="12" fontWeight="800" fill="#6ee7b7">
                    ৯০% – ৯৫% আলো
                  </text>
                  <text x="364" y="122" textAnchor="middle" fontSize="10" fontWeight="700" fill="#dcfce7">
                    সুশৃঙ্খলভাবে ফিরে আসে ✓
                  </text>

                  <text x="235" y="204" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4ade80">
                    পারা প্রলেপেই ধাক্কা খেয়ে আলো ফিরে আসে — তাই স্পষ্ট প্রতিবিম্ব দেখি!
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
