"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface PhotonStep {
  id: number;
  badge: string;
  title: string;
  body: React.ReactNode;
  caption: string;
  stageLabel: string;
}

const PHOTON_STEPS: PhotonStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    title: "আলো আসলে কী দিয়ে তৈরি?",
    body: (
      <>
        আলো জিনিসটা আসলে কী দিয়ে তৈরি? একদম সহজ কথায় বললে: আলো আসলে অসংখ্য ছোট
        ছোট <strong>ফোটন (Photon) কণা</strong> দিয়ে তৈরি, যারা শক্তিকে এক জায়গা
        থেকে অন্য জায়গায় বয়ে নিয়ে যায়!
      </>
    ),
    caption: "প্রতিটি উজ্জ্বল কণাই হলো এক একটি ফোটন — আলোর সবচেয়ে ছোট শক্তির একক।",
    stageLabel: "ফোটন কণার পরিচয়",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    title: "বাগানের পানির পাইপের মতো উপমা",
    body: (
      <>
        ভাবো তো, একটি <strong>বাগানে পানি দেওয়ার পাইপের</strong> কথা। পাইপের নল
        খুললে যেমন অসংখ্য পানির ফোঁটা বের হয়ে সামনে ছড়িয়ে পড়ে — ঠিক তেমনি আলোও
        অসংখ্য ক্ষুদ্র ফোটন কণার স্রোত!
      </>
    ),
    caption: "পানির পাইপ থেকে ফোঁটা বের হওয়ার মতোই আলোক উৎস থেকে ফোটন কণা বের হয়।",
    stageLabel: "পানির ফোঁটার সাথে তুলনা",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    title: "টর্চ জ্বালালেই কোটি কোটি ফোটন ছড়িয়ে পড়ে",
    body: (
      <>
        তুমি যখন কোনো একটি দিকে <strong>টর্চলাইট ধরো</strong> বা ঘরের{" "}
        <strong>বাল্ব জ্বালাও</strong>, তখন আসলে সেই লাইট থেকে একসাথে কোটি
        কোটি ফোটন কণা বের হয়ে চারদিকে ছড়িয়ে পড়ে!
      </>
    ),
    caption: "টর্চ চালু করলে অসংখ্য হলুদ ফোটন কণা চারদিকে ছুটে যাচ্ছে।",
    stageLabel: "টর্চ থেকে ফোটনের বিস্তার",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    title: "প্রতিটি ফোটন এক একটি শক্তির প্যাকেট",
    body: (
      <>
        প্রতিটি ফোটন কণাই হলো এক একটি ছোট্ট{" "}
        <strong>&ldquo;শক্তির প্যাকেট&rdquo;</strong>। এরা চোখের পলকে ছুটে গিয়ে
        যে জিনিসের গায়ে পড়ে, সেখানেই নিজেদের বয়ে আনা শক্তিটুকু পৌঁছে দেয় — এজন্যই
        রোদে দাঁড়ালে <strong>গা গরম লাগে</strong>, আর{" "}
        <strong>সোলার প্যানেলে</strong> সূর্যের আলো পড়লে{" "}
        <strong>বিদ্যুৎ তৈরি হয়</strong>!
      </>
    ),
    caption: "ফোটন কণা সোলার প্যানেলে আঘাত করে শক্তি পৌঁছে দিচ্ছে → বিদ্যুৎ তৈরি হচ্ছে!",
    stageLabel: "শক্তি পৌঁছে দেওয়া",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    title: "বস্তু থেকে ফিরে চোখে ঢুকলেই দেখা যায়",
    body: (
      <>
        আর এই ছুটে আসা ফোটন কণাগুলো কোনো বস্তুর গায়ে ধাক্কা খেয়ে ফিরে এসে যখন
        আমাদের <strong>চোখে</strong> ঢোকে, তখনই আমরা সেই বস্তুটি পরিষ্কার দেখতে
        পাই!
      </>
    ),
    caption: "ফোটন বস্তুতে ধাক্কা খেয়ে প্রতিফলিত হয়ে চোখে ঢুকলেই আমরা বস্তু দেখি ✓",
    stageLabel: "দেখার অনুভূতি তৈরি",
  },
];

// Fixed deterministic angles/offsets so photons fan out smoothly with zero jitter
const PHOTON_FAN = Array.from({ length: 24 }, (_, i) => {
  const spread = (i - 11.5) / 11.5;
  return {
    dx: 325 + (i % 3) * 14,
    dy: spread * 86,
    delay: (i % 6) * 0.24,
    duration: 1.5 + (i % 3) * 0.2,
    radius: i % 2 === 0 ? 4.8 : 3.6,
  };
});

const WATER_DROPS = Array.from({ length: 18 }, (_, i) => {
  const spread = ((i % 6) - 2.5) / 2.5;
  return {
    dx: 270 + (i % 4) * 18,
    dy: spread * 46 + (i % 2 === 0 ? -4 : 6),
    delay: (i % 6) * 0.22,
    duration: 1.35 + (i % 3) * 0.15,
    r: i % 2 === 0 ? 5 : 3.8,
  };
});

export function PhotonScrollStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState(0);

  // Sync active step with viewport scroll position
  useEffect(() => {
    let rafId = 0;

    function updateStepFromScroll() {
      const vh = window.innerHeight;
      const isDesktop = window.innerWidth >= 768;
      // Reading focal line sits around mid-screen on desktop, lower on mobile below sticky stage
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

  // Run the GSAP animation corresponding to the active step
  useGSAP(
    () => {
      const container = stageRef.current;
      if (!container) return;

      if (activeStep === 0) {
        // Gentle floating energy packet pulse
        gsap.to(".single-photon-glow", {
          scale: 1.32,
          opacity: 0.55,
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "center center",
        });
        gsap.to(".single-photon-core", {
          y: -10,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".photon-ring", {
          scale: 1.45,
          opacity: 0,
          duration: 1.8,
          repeat: -1,
          ease: "power2.out",
          transformOrigin: "center center",
        });
      }

      if (activeStep === 1) {
        // Continuous water hose droplet spray
        const drops = container.querySelectorAll(".water-drop");
        drops.forEach((el, i) => {
          const cfg = WATER_DROPS[i % WATER_DROPS.length];
          gsap.fromTo(
            el,
            { x: 0, y: 0, opacity: 0.95, scale: 0.9 },
            {
              x: cfg.dx,
              y: cfg.dy,
              opacity: 0.15,
              scale: 1.15,
              duration: cfg.duration,
              delay: cfg.delay,
              repeat: -1,
              ease: "power1.out",
            }
          );
        });
      }

      if (activeStep === 2) {
        // Torch cone fanning out 24 photon particles
        const photons = container.querySelectorAll(".fan-photon");
        photons.forEach((el, i) => {
          const cfg = PHOTON_FAN[i % PHOTON_FAN.length];
          gsap.fromTo(
            el,
            { x: 0, y: 0, opacity: 1, scale: 0.85 },
            {
              x: cfg.dx,
              y: cfg.dy,
              opacity: 0.25,
              scale: 1.15,
              duration: cfg.duration,
              delay: cfg.delay,
              repeat: -1,
              ease: "none",
            }
          );
        });
      }

      if (activeStep === 3) {
        // Energy packets flying straight to leaf & solar panel
        const solarPackets = container.querySelectorAll(".energy-packet-solar");
        solarPackets.forEach((el, i) => {
          gsap.fromTo(
            el,
            { x: 0, y: 0, opacity: 1 },
            {
              x: 242,
              y: 36 + (i % 2 === 0 ? -6 : 6),
              opacity: 0,
              duration: 1.35,
              delay: i * 0.34,
              repeat: -1,
              ease: "power1.in",
            }
          );
        });

        const leafPackets = container.querySelectorAll(".energy-packet-leaf");
        leafPackets.forEach((el, i) => {
          gsap.fromTo(
            el,
            { x: 0, y: 0, opacity: 1 },
            {
              x: 242,
              y: -38 + (i % 2 === 0 ? -4 : 4),
              opacity: 0,
              duration: 1.35,
              delay: i * 0.34 + 0.15,
              repeat: -1,
              ease: "power1.in",
            }
          );
        });

        gsap.to(".solar-bulb-glow", {
          opacity: 0.85,
          scale: 1.25,
          duration: 0.75,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "center center",
        });

        gsap.to(".leaf-warm-glow", {
          opacity: 0.45,
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (activeStep === 4) {
        // Photon travels Torch -> Object -> bounces into Human Eye
        const bounce = gsap.timeline({ repeat: -1, repeatDelay: 0.25 });
        bounce
          .set(".bounce-photon-1", { x: 0, y: 0, opacity: 1, fill: "#fde047" })
          .set(".bounce-photon-2", { x: 0, y: 0, opacity: 0, fill: "#38bdf8" })
          .to(".bounce-photon-1", {
            x: 146,
            y: 26,
            duration: 0.85,
            ease: "none",
          })
          .set(".bounce-photon-1", { opacity: 0 })
          .set(".bounce-photon-2", { opacity: 1 })
          .to(".bounce-photon-2", {
            x: 144,
            y: -76,
            duration: 0.85,
            ease: "none",
          })
          .to(".eye-highlight", {
            opacity: 0.65,
            scale: 1.2,
            duration: 0.28,
            yoyo: true,
            repeat: 1,
            transformOrigin: "center center",
          })
          .set(".bounce-photon-2", { opacity: 0 });
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = PHOTON_STEPS[activeStep] ?? PHOTON_STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      ref={sectionRef}
      data-photon-scroll-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-start md:gap-8"
    >
      {/* Left column: scrolling step-by-step text */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-14 md:py-8">
        {PHOTON_STEPS.map((step, idx) => {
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
                "block w-full cursor-pointer rounded-2xl border border-l-4 px-4 py-3.5 text-left sm:px-5 sm:py-5 transition-all duration-300",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-border-strong"
              )}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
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
                  {step.badge} / {toBanglaDigits(PHOTON_STEPS.length)}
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
                  "mt-2 text-sm leading-relaxed transition-colors duration-300",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {step.body}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right column: sticky live animation synced to active step */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Stage header */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-3 py-2 sm:px-4 sm:py-3 dark:border-slate-800">
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                লাইভ স্ক্রল অ্যানিমেশন · {current.badge}
              </div>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {current.title}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5" aria-label="অ্যানিমেশন ধাপ">
              {PHOTON_STEPS.map((s, idx) => (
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

          {/* Animated SVG stage */}
          <div className="bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg
              viewBox="0 0 470 220"
              className="w-full"
              role="img"
              aria-label={current.title}
            >
              {/* STEP 1: Single glowing photon energy packet */}
              {activeStep === 0 && (
                <g>
                  <circle cx="235" cy="100" r="64" fill="#fde047" opacity="0.06" />
                  <g className="single-photon-core">
                    <circle
                      className="photon-ring"
                      cx="235"
                      cy="100"
                      r="34"
                      fill="none"
                      stroke="#fde047"
                      strokeWidth="2"
                      opacity="0.7"
                    />
                    <circle
                      className="single-photon-glow"
                      cx="235"
                      cy="100"
                      r="32"
                      fill="#f59e0b"
                      opacity="0.3"
                    />
                    <circle
                      cx="235"
                      cy="100"
                      r="17"
                      fill="#fde047"
                      stroke="#fef08a"
                      strokeWidth="2.5"
                    />
                    <text
                      x="235"
                      y="104"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="800"
                      fill="#78350f"
                    >
                      ফোটন
                    </text>
                  </g>

                  {/* Tiny orbiting companion photons to hint "অসংখ্য" */}
                  {[
                    { cx: 132, cy: 66, r: 5 },
                    { cx: 342, cy: 70, r: 4.5 },
                    { cx: 158, cy: 146, r: 4.2 },
                    { cx: 318, cy: 142, r: 5 },
                    { cx: 94, cy: 112, r: 3.5 },
                    { cx: 382, cy: 112, r: 3.5 },
                  ].map((dot, i) => (
                    <circle
                      key={i}
                      cx={dot.cx}
                      cy={dot.cy}
                      r={dot.r}
                      fill="#fde047"
                      opacity="0.45"
                    />
                  ))}

                  <rect x="128" y="164" width="214" height="30" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.2" />
                  <text x="235" y="183" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fde047">
                    ১টি ফোটন = ছোট্ট &ldquo;শক্তির প্যাকেট&rdquo;
                  </text>
                </g>
              )}

              {/* STEP 2: Water hose droplet analogy */}
              {activeStep === 1 && (
                <g>
                  {/* Hose body */}
                  <rect x="20" y="96" width="84" height="22" rx="6" fill="#0f766e" stroke="#2dd4bf" strokeWidth="1.8" />
                  <rect x="102" y="92" width="18" height="30" rx="4" fill="#115e59" stroke="#5eead4" strokeWidth="1.8" />
                  <text x="64" y="140" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#5eead4">
                    পানির পাইপ
                  </text>

                  {/* Soft spray cone */}
                  <polygon points="120,96 430,44 430,170 120,118" fill="#38bdf8" opacity="0.09" />

                  {/* Animated water droplets */}
                  {WATER_DROPS.map((drop, i) => (
                    <circle
                      key={i}
                      className="water-drop"
                      cx="124"
                      cy="107"
                      r={drop.r}
                      fill="#38bdf8"
                      stroke="#bae6fd"
                      strokeWidth="1.1"
                    />
                  ))}

                  {/* Comparison badge */}
                  <rect x="112" y="18" width="268" height="28" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
                  <text x="246" y="36" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#7dd3fc">
                    পানির ফোঁটার ঝাঁক ≈ আলোর ফোটন কণার স্রোত
                  </text>

                  <text x="255" y="198" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#94a3b8">
                    নল খুললে যেমন আলাদা আলাদা ফোঁটা ছোটে, আলোও তেমনি কণা হয়ে ছোটে →
                  </text>
                </g>
              )}

              {/* STEP 3: Torch ON fanning out 24 photons */}
              {activeStep === 2 && (
                <g>
                  {/* Beam cone */}
                  <polygon points="94,94 450,14 450,202 94,122" fill="#fde047" opacity="0.11" />

                  {/* Torch on left */}
                  <rect x="20" y="94" width="52" height="28" rx="6" fill="#475569" stroke="#94a3b8" strokeWidth="1.8" />
                  <polygon points="72,94 92,84 92,132 72,122" fill="#64748b" stroke="#cbd5e1" strokeWidth="1.8" />
                  <rect x="90" y="86" width="6" height="44" rx="2" fill="#fde047" />
                  <rect x="40" y="90" width="14" height="5" rx="2" fill="#f59e0b" />
                  <text x="56" y="150" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#cbd5e1">
                    টর্চলাইট চালু
                  </text>

                  {/* 24 fan-out photons */}
                  {PHOTON_FAN.map((p, i) => (
                    <circle
                      key={i}
                      className="fan-photon"
                      cx="98"
                      cy="108"
                      r={p.radius}
                      fill="#fde047"
                      stroke="#f59e0b"
                      strokeWidth="1.2"
                      opacity="0"
                    />
                  ))}

                  <text x="255" y="206" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fde047">
                    একসাথে কোটি কোটি ফোটন কণা বের হয়ে চারদিকে ছড়িয়ে পড়ছে →
                  </text>
                </g>
              )}

              {/* STEP 4: Energy delivery to Leaf & Solar Panel */}
              {activeStep === 3 && (
                <g>
                  {/* Torch / Sun source on left */}
                  <circle cx="64" cy="108" r="28" fill="#f59e0b" opacity="0.22" />
                  <circle cx="64" cy="108" r="20" fill="#fde047" stroke="#f59e0b" strokeWidth="2.5" />
                  <text x="64" y="112" textAnchor="middle" fontSize="10" fontWeight="800" fill="#78350f">
                    আলো
                  </text>
                  <text x="64" y="150" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde68a">
                    উৎস
                  </text>

                  {/* Guide paths */}
                  <line x1="86" y1="100" x2="318" y2="62" stroke="#f59e0b" strokeOpacity="0.25" strokeDasharray="4 4" strokeWidth="1.5" />
                  <line x1="86" y1="116" x2="318" y2="146" stroke="#fde047" strokeOpacity="0.25" strokeDasharray="4 4" strokeWidth="1.5" />

                  {/* Moving energy packets */}
                  {[0, 1, 2, 3].map((i) => (
                    <circle
                      key={`leaf-${i}`}
                      className="energy-packet-leaf"
                      cx="84"
                      cy="102"
                      r="5"
                      fill="#fde047"
                      stroke="#f59e0b"
                      strokeWidth="1.4"
                    />
                  ))}
                  {[0, 1, 2, 3].map((i) => (
                    <circle
                      key={`solar-${i}`}
                      className="energy-packet-solar"
                      cx="84"
                      cy="114"
                      r="5"
                      fill="#fde047"
                      stroke="#f59e0b"
                      strokeWidth="1.4"
                    />
                  ))}

                  {/* Leaf / warm surface (top right) */}
                  <circle className="leaf-warm-glow" cx="352" cy="64" r="30" fill="#fb923c" opacity="0.18" />
                  <rect x="318" y="42" width="70" height="44" rx="10" fill="#16a34a" stroke="#86efac" strokeWidth="1.8" />
                  <text x="353" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
                    গাছ / শরীর
                  </text>
                  <text x="353" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fef08a">
                    তাপ শক্তি ↑
                  </text>

                  {/* Solar panel (bottom right) */}
                  <rect x="318" y="122" width="70" height="48" rx="6" fill="#0369a1" stroke="#38bdf8" strokeWidth="2" />
                  <line x1="341" y1="122" x2="341" y2="170" stroke="#7dd3fc" strokeWidth="1" opacity="0.6" />
                  <line x1="365" y1="122" x2="365" y2="170" stroke="#7dd3fc" strokeWidth="1" opacity="0.6" />
                  <line x1="318" y1="146" x2="388" y2="146" stroke="#7dd3fc" strokeWidth="1" opacity="0.6" />
                  <text x="353" y="185" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7dd3fc">
                    সোলার প্যানেল
                  </text>

                  {/* Wire to glowing bulb */}
                  <line x1="388" y1="146" x2="418" y2="146" stroke="#38bdf8" strokeWidth="2.5" />
                  <circle className="solar-bulb-glow" cx="434" cy="146" r="22" fill="#fde047" opacity="0.3" />
                  <circle cx="434" cy="146" r="12" fill="#fde047" stroke="#f59e0b" strokeWidth="2" />
                  <text x="434" y="150" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#78350f">
                    বিদ্যুৎ
                  </text>

                  <text x="235" y="208" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fde047">
                    ফোটন আঘাত করে তাপ ও বিদ্যুৎ শক্তিতে রূপান্তরিত হচ্ছে!
                  </text>
                </g>
              )}

              {/* STEP 5: Photon bounces off object into Human Eye */}
              {activeStep === 4 && (
                <g>
                  {/* Torch on left */}
                  <rect x="20" y="96" width="46" height="24" rx="5" fill="#475569" stroke="#94a3b8" strokeWidth="1.6" />
                  <polygon points="66,96 84,88 84,128 66,120" fill="#64748b" stroke="#cbd5e1" strokeWidth="1.6" />
                  <rect x="82" y="90" width="5" height="36" rx="2" fill="#fde047" />
                  <text x="52" y="146" textAnchor="middle" fontSize="10" fontWeight="700" fill="#cbd5e1">
                    টর্চলাইট
                  </text>

                  {/* Incident and reflected dashed guides */}
                  <line x1="88" y1="108" x2="234" y2="134" stroke="#fde047" strokeOpacity="0.4" strokeDasharray="4 4" strokeWidth="1.8" />
                  <line x1="234" y1="134" x2="378" y2="58" stroke="#38bdf8" strokeOpacity="0.45" strokeDasharray="4 4" strokeWidth="1.8" />

                  {/* Object (Book) */}
                  <rect x="206" y="132" width="56" height="36" rx="6" fill="#0ea5e9" stroke="#bae6fd" strokeWidth="2" />
                  <text x="234" y="154" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                    বস্তু/বই
                  </text>

                  {/* Human eye */}
                  <circle className="eye-highlight" cx="398" cy="58" r="28" fill="#38bdf8" opacity="0.16" />
                  <path
                    d="M368,58 Q398,32 428,58 Q398,84 368,58 Z"
                    fill="#ffffff"
                    stroke="#0284c7"
                    strokeWidth="2.5"
                  />
                  <circle cx="394" cy="58" r="10" fill="#0284c7" />
                  <circle cx="394" cy="58" r="4.5" fill="#0f172a" />
                  <text x="398" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#7dd3fc">
                    মানুষের চোখ
                  </text>

                  {/* Bouncing photon packets */}
                  <circle className="bounce-photon-1" cx="88" cy="108" r="6" fill="#fde047" stroke="#ffffff" strokeWidth="1.4" />
                  <circle className="bounce-photon-2" cx="234" cy="134" r="6" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.4" opacity="0" />

                  <text x="235" y="198" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4ade80">
                    বস্তু থেকে ফিরে আসা ফোটন চোখে ঢুকলেই বস্তু পরিষ্কার দেখা যায় ✓
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Caption bar */}
          <div className="hidden border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs sm:block font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            {current.caption}
          </div>
        </div>
      </div>
    </div>
  );
}
