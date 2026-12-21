"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface MediumStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const MEDIUM_STEPS: MediumStep[] = [
  {
    id: 0,
    badge: "তরঙ্গ",
    tag: "তড়িৎচুম্বকীয় তরঙ্গ",
    title: "আলো একটি তড়িৎচুম্বকীয় তরঙ্গ",
    body: (
      <>
        আলো আসলে একটি <strong>তড়িৎচুম্বকীয় তরঙ্গ (Electromagnetic Wave)</strong>
        , যেখানে বৈদ্যুতিক ও চৌম্বক ক্ষেত্র স্পন্দিত হয়ে সামনে অগ্রসর হয়।{" "}
        <strong>শূন্যস্থানে</strong> কোনো পদার্থ বা চার্জ নেই বলে এর বৈদ্যুতিক
        ক্ষেত্র কোনো মিথস্ক্রিয়া ছাড়াই সর্বোচ্চ বেগে চলে — প্রতি সেকেন্ডে প্রায়{" "}
        <strong>৩ লক্ষ কিলোমিটার</strong> (
        <span className="font-mono text-[0.92em]">c ≈ 3 × 10⁸ m/s</span>)।
      </>
    ),
    caption: "শূন্যস্থানে কোনো চার্জ নেই — তাই আলোকতরঙ্গ সর্বোচ্চ বেগে (c) অগ্রসর হয় →",
  },
  {
    id: 1,
    badge: "বায়ু",
    tag: "নগণ্য মিথস্ক্রিয়া",
    title: "বায়ু মাধ্যমে চার্জের সঙ্গে মিথস্ক্রিয়া খুবই কম",
    body: (
      <>
        <strong>বায়ু</strong> খুব পাতলা মাধ্যম — প্রতি একক আয়তনে এখানে পরমাণু ও
        অণুর সংখ্যা কম। ফলে আলোর <strong>বৈদ্যুতিক ক্ষেত্র</strong> বায়ুর
        অণুগুলোর চার্জের সঙ্গে খুবই সামান্য মিথস্ক্রিয়া করে। এজন্য বায়ুতে আলোর
        প্রচারের বৈশিষ্ট্য ও <strong>ফেজ বেগ</strong> প্রায় শূন্যস্থানের মতোই
        থাকে (প্রায়{" "}
        <span className="font-mono text-[0.92em]">3 × 10⁸ m/s</span>,{" "}
        <span className="font-mono text-[0.92em]">n ≈ 1.0003</span>)।
      </>
    ),
    caption: "বায়ুতে চার্জের মিথস্ক্রিয়া নগণ্য — তাই ফেজ বেগ ও তরঙ্গদৈর্ঘ্য প্রায় অপরিবর্তিত →",
  },
  {
    id: 2,
    badge: "পানি",
    tag: "চার্জের মিথস্ক্রিয়া",
    title: "পানিতে বৈদ্যুতিক ক্ষেত্র চার্জের সঙ্গে মিথস্ক্রিয়া করে",
    body: (
      <>
        আলো যখন <strong>পানির</strong> মতো স্বচ্ছ মাধ্যমে প্রবেশ করে, তখন এর{" "}
        <strong>বৈদ্যুতিক ক্ষেত্র</strong> পানির পরমাণু ও অণুর চার্জকে (বিশেষ
        করে ইলেকট্রনকে) একই কম্পাঙ্কে দোলায়িত করে। এই{" "}
        <strong>মিথস্ক্রিয়ার কারণে</strong> মাধ্যমের মধ্যে আলোর প্রচারের
        বৈশিষ্ট্য পরিবর্তিত হয় — ফলে আলো <strong>থেমে না গিয়ে একটানা</strong>{" "}
        চলে, কিন্তু এর <strong>ফেজ বেগ</strong> কমে দাঁড়ায় প্রায়{" "}
        <strong>২.২৫ লক্ষ কিমি/সেকেন্ড</strong> (
        <span className="font-mono text-[0.92em]">2.25 × 10⁸ m/s</span>)!
      </>
    ),
    caption: "বৈদ্যুতিক ক্ষেত্রের সাথে চার্জের দোলন → পানিতে ফেজ বেগ ও তরঙ্গদৈর্ঘ্য কমে যায়।",
  },
  {
    id: 3,
    badge: "তুলনা",
    tag: "বায়ু বনাম পানি",
    title: "পাশাপাশি দেখো: বায়ুতে ফেজ বেগ বেশি, পানিতে কম!",
    body: (
      <>
        একই কম্পাঙ্কের (<span className="font-mono text-[0.92em]">f</span>)
        আলোকতরঙ্গ একই সময়ে <strong>বায়ু</strong> ও <strong>পানির</strong>{" "}
        ভেতর দিয়ে পাঠালে কী ঘটে দেখো: নিচের <strong>পানি মাধ্যমে</strong>{" "}
        মিথস্ক্রিয়ার কারণে তরঙ্গদৈর্ঘ্য (
        <span className="font-mono text-[0.92em]">λ</span>) ছোট হয়ে যায় এবং
        তরঙ্গশীর্ষ (wave crest) ধীরে এগোয়। কিন্তু দুটি তরঙ্গই{" "}
        <strong>একটানা</strong> চলে — কোথাও থামে না!
      </>
    ),
    caption: "একই কম্পাঙ্কে বায়ুতে বড় λ ও বেশি ফেজ বেগ, পানিতে ছোট λ ও কম ফেজ বেগ ✓",
  },
  {
    id: 4,
    badge: "মূল কথা",
    tag: "প্রচলিত ভুল সংশোধন",
    title: "ফোটন থেমে থেমে চলে না — কমে যায় আলোর ফেজ বেগ!",
    body: (
      <>
        একটি প্রচলিত সরলীকৃত ব্যাখ্যায় বলা হয় যে ফোটন অণুতে গিয়ে শোষিত হয়ে
        থেমে থাকে এবং পরে আবার বের হয় — <strong>বাস্তবে এটি ঘটে না।</strong>{" "}
        আসল কারণ হলো: আলোর বৈদ্যুতিক ক্ষেত্র ও পদার্থের পরমাণু-অণুর চার্জের{" "}
        <strong>নিরবচ্ছিন্ন মিথস্ক্রিয়া</strong>। এর ফলে মাধ্যমে প্রচারিত{" "}
        <strong>লব্ধি তরঙ্গের</strong> ফেজ বেগ (
        <span className="font-mono text-[0.92em]">v = c/n</span>) শূন্যস্থানের
        চেয়ে কমে যায়।
      </>
    ),
    caption: "ড্যাশ রেখা (শূন্যস্থান) বনাম নীল তরঙ্গ (পানি) — বিরতি নয়, ফেজ বেগ কম ✓",
  },
];

// Wave constants (exact same angular frequency omega across both media!)
const LAMBDA_AIR = 84; // px
const N_WATER = 1.3333; // ~4/3
const LAMBDA_WATER = LAMBDA_AIR / N_WATER; // 63 px (exact ratio v_w / v_a = 0.75)
const K_AIR = (2 * Math.PI) / LAMBDA_AIR;
const K_WATER = (2 * Math.PI) / LAMBDA_WATER;
const OMEGA = (2 * Math.PI) / 1.6; // 1 oscillation every 1.6s in both media

// Helper: build smooth sine path from x1 to x2
function buildWavePath(
  x1: number,
  x2: number,
  yCenter: number,
  amp: number,
  k: number,
  phase: number,
  step = 3
) {
  let d = "";
  for (let x = x1; x <= x2; x += step) {
    const y = yCenter - amp * Math.sin(k * (x - x1) - phase);
    d += x === x1 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  const yEnd = yCenter - amp * Math.sin(k * (x2 - x1) - phase);
  d += ` L ${x2.toFixed(1)} ${yEnd.toFixed(1)}`;
  return d;
}

// Sparse molecules for Air (Step 1)
const AIR_ATOMS = [
  { x: 118, y: 104 },
  { x: 242, y: 104 },
  { x: 366, y: 104 },
];

// Molecules for Water (Step 2) - evenly spaced along wave axis
const WATER_ATOMS = [98, 152, 206, 260, 314, 368, 408];

// Oscillating charge atoms for Step 4
const NET_ATOMS = [104, 158, 212, 266, 320, 374];

export function PhotonMediumSpeedScrollStory() {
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

      const sim = { t: 0 };

      // Step 0 (Vacuum) & Step 1 (Air)
      if (activeStep === 0 || activeStep === 1) {
        const wavePath = root.querySelector<SVGPathElement>(".em-free-wave");
        const fieldLines =
          root.querySelectorAll<SVGLineElement>(".em-free-vec");
        const crestDot = root.querySelector<SVGCircleElement>(".em-free-crest");
        const electronClouds =
          root.querySelectorAll<SVGCircleElement>(".em-air-charge");

        const x1 = 62;
        const x2 = 424;
        const yMid = 104;
        const amp = 28;
        const k = activeStep === 0 ? K_AIR : K_AIR * 1.005;
        const lambda = (2 * Math.PI) / k;

        const render = () => {
          const phase = sim.t * OMEGA;
          wavePath?.setAttribute(
            "d",
            buildWavePath(x1, x2, yMid, amp, k, phase)
          );

          // E-field oscillation vectors along the axis
          fieldLines.forEach((line, idx) => {
            const x = x1 + 14 + idx * 24;
            const ey = amp * Math.sin(k * (x - x1) - phase);
            line.setAttribute("x1", x.toFixed(1));
            line.setAttribute("x2", x.toFixed(1));
            line.setAttribute("y1", yMid.toFixed(1));
            line.setAttribute("y2", (yMid - ey).toFixed(1));
          });

          // Track one wave crest continuously
          const crestOffset =
            ((phase / (2 * Math.PI)) * lambda) % (x2 - x1);
          const cx = x1 + crestOffset;
          crestDot?.setAttribute("cx", cx.toFixed(1));
          crestDot?.setAttribute("cy", (yMid - amp).toFixed(1));

          // Air molecules barely polarize in sync with the passing electric field
          electronClouds.forEach((cloud, idx) => {
            const atom = AIR_ATOMS[idx];
            if (!atom) return;
            const eField = Math.sin(k * (atom.x - x1) - phase);
            cloud.setAttribute("cy", (atom.y + eField * 2.2).toFixed(1));
          });
        };

        render();
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 6.4,
          duration: 6.4,
          ease: "none",
          onUpdate: render,
        });
        return;
      }

      // Step 2 (Water: continuous EM wave driving oscillating charges)
      if (activeStep === 2) {
        const wavePath = root.querySelector<SVGPathElement>(".em-water-wave");
        const fieldLines =
          root.querySelectorAll<SVGLineElement>(".em-water-vec");
        const chargeDots =
          root.querySelectorAll<SVGCircleElement>(".em-water-charge");
        const dipoleLines =
          root.querySelectorAll<SVGLineElement>(".em-water-dipole");
        const crestDot =
          root.querySelector<SVGCircleElement>(".em-water-crest");

        const x1 = 62;
        const x2 = 424;
        const yMid = 104;
        const amp = 26;

        const render = () => {
          const phase = sim.t * OMEGA;
          wavePath?.setAttribute(
            "d",
            buildWavePath(x1, x2, yMid, amp, K_WATER, phase)
          );

          fieldLines.forEach((line, idx) => {
            const x = x1 + 12 + idx * 24;
            const ey = amp * Math.sin(K_WATER * (x - x1) - phase);
            line.setAttribute("x1", x.toFixed(1));
            line.setAttribute("x2", x.toFixed(1));
            line.setAttribute("y1", yMid.toFixed(1));
            line.setAttribute("y2", (yMid - ey).toFixed(1));
          });

          // Track a single wave crest continuously (NO pauses!)
          const crestOffset =
            ((phase / (2 * Math.PI)) * LAMBDA_WATER) % (x2 - x1);
          const cx = x1 + crestOffset;
          crestDot?.setAttribute("cx", cx.toFixed(1));
          crestDot?.setAttribute("cy", (yMid - amp).toFixed(1));

          // Charges in water oscillate smoothly with local E-field (driven dipoles)
          WATER_ATOMS.forEach((ax, idx) => {
            const localE = Math.sin(K_WATER * (ax - x1) - phase);
            const dy = localE * 8.5;
            const charge = chargeDots[idx];
            const dip = dipoleLines[idx];
            charge?.setAttribute("cy", (yMid + dy).toFixed(1));
            if (dip) {
              dip.setAttribute("y1", yMid.toFixed(1));
              dip.setAttribute("y2", (yMid + dy).toFixed(1));
            }
          });
        };

        render();
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 6.4,
          duration: 6.4,
          ease: "none",
          onUpdate: render,
        });
        return;
      }

      // Step 3 (Side-by-side wave crest race: Air vs Water at same frequency)
      if (activeStep === 3) {
        const airWave = root.querySelector<SVGPathElement>(".em-race-air-wave");
        const waterWave =
          root.querySelector<SVGPathElement>(".em-race-water-wave");
        const airCrest =
          root.querySelector<SVGCircleElement>(".em-race-air-crest");
        const waterCrest =
          root.querySelector<SVGCircleElement>(".em-race-water-crest");
        const airBar = root.querySelector<SVGRectElement>(".em-race-air-bar");
        const waterBar =
          root.querySelector<SVGRectElement>(".em-race-water-bar");
        const winnerBadge = root.querySelector<SVGGElement>(".em-race-win");

        const xStart = 72;
        const xFinish = 418;
        const dist = xFinish - xStart;
        const airDuration = 2.6; // seconds for air crest to cross track

        const render = () => {
          const cycle = sim.t % 4.8;
          const runT = Math.min(cycle, 3.8);
          const phase = sim.t * OMEGA;

          // Continuous waves at exact same frequency f, different lambda!
          airWave?.setAttribute(
            "d",
            buildWavePath(xStart, xFinish, 67, 13, K_AIR, phase)
          );
          waterWave?.setAttribute(
            "d",
            buildWavePath(xStart, xFinish, 143, 13, K_WATER, phase)
          );

          // Highlighted crest moving continuously at phase velocity v_air vs v_water (0.75 * v_air)
          const airP = Math.min(1, runT / airDuration);
          const waterP = Math.min(1, (runT / airDuration) * (1 / N_WATER));

          const ax = xStart + airP * dist;
          const wx = xStart + waterP * dist;

          airCrest?.setAttribute("cx", ax.toFixed(1));
          waterCrest?.setAttribute("cx", wx.toFixed(1));
          airBar?.setAttribute("width", (airP * dist).toFixed(1));
          waterBar?.setAttribute("width", (waterP * dist).toFixed(1));

          if (winnerBadge) {
            winnerBadge.setAttribute("opacity", airP >= 1 ? "1" : "0");
          }
        };

        render();
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 4.8,
          duration: 4.8,
          ease: "none",
          onUpdate: render,
        });
        return;
      }

      // Step 4 (Clarification: continuous resultant wave vs vacuum reference + dipole oscillation)
      const vacRef = root.querySelector<SVGPathElement>(".em-cmp-vac-wave");
      const netWave = root.querySelector<SVGPathElement>(".em-cmp-net-wave");
      const vacDot = root.querySelector<SVGCircleElement>(".em-cmp-vac-dot");
      const netDot = root.querySelector<SVGCircleElement>(".em-cmp-net-dot");
      const charges = root.querySelectorAll<SVGCircleElement>(".em-cmp-charge");

      const x1 = 58;
      const x2 = 420;
      const yMid = 104;
      const ampVac = 25;
      const ampNet = 23;

      const render = () => {
        const phase = sim.t * OMEGA;

        // Reference vacuum wave (dashed, longer wavelength, faster phase speed)
        vacRef?.setAttribute(
          "d",
          buildWavePath(x1, x2, yMid, ampVac, K_AIR, phase)
        );
        // Resultant wave in water (solid, continuous, shorter wavelength, slower phase speed)
        netWave?.setAttribute(
          "d",
          buildWavePath(x1, x2, yMid, ampNet, K_WATER, phase)
        );

        // Moving phase-crest comparison markers (starting together at x1 each cycle)
        const cycle = (sim.t % 3.6) / 2.6;
        const pVac = Math.min(1, cycle);
        const pNet = Math.min(1, cycle / N_WATER);
        const xv = x1 + pVac * (x2 - x1);
        const xn = x1 + pNet * (x2 - x1);

        vacDot?.setAttribute("cx", xv.toFixed(1));
        netDot?.setAttribute("cx", xn.toFixed(1));

        // Oscillating charges in medium driven smoothly by the resultant field
        NET_ATOMS.forEach((ax, idx) => {
          const e = Math.sin(K_WATER * (ax - x1) - phase);
          charges[idx]?.setAttribute("cy", (yMid + e * 7).toFixed(1));
        });
      };

      render();
      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        t: 3.6,
        duration: 3.6,
        ease: "none",
        onUpdate: render,
      });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = MEDIUM_STEPS[activeStep] ?? MEDIUM_STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    const el = stepRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  return (
    <div
      data-photon-medium-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: scrolling step cards */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {MEDIUM_STEPS.map((step, idx) => {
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
          {/* Header */}
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
                অ্যানিমেশন · মাধ্যমভেদে আলোর ফেজ বেগ
              </div>
              <div className="mt-0.5 truncate text-xs font-semibold text-foreground sm:text-sm">
                {current.title}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1 pt-1">
              {MEDIUM_STEPS.map((s, idx) => (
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

          {/* SVG Stage */}
          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg
              viewBox="0 0 470 218"
              className="h-auto w-full"
              role="img"
              aria-label="শূন্যস্থান, বায়ু ও পানি মাধ্যমে তড়িৎচুম্বকীয় তরঙ্গের প্রচার এবং ফেজ বেগ পরিবর্তন"
            >
              <defs>
                <pattern
                  id="pmGrid"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="0.6"
                  />
                </pattern>
                <filter
                  id="pmGlow"
                  x="-60%"
                  y="-60%"
                  width="220%"
                  height="220%"
                >
                  <feGaussianBlur stdDeviation="2.5" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <rect x="0" y="0" width="470" height="218" fill="url(#pmGrid)" />

              {/* STEP 0: Vacuum EM wave */}
              {activeStep === 0 && (
                <g>
                  <rect
                    x="56"
                    y="52"
                    width="374"
                    height="104"
                    rx="12"
                    fill="#0f172a"
                    stroke="#334155"
                    strokeWidth="1.2"
                  />
                  <text
                    x="243"
                    y="38"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="12"
                    fontWeight="600"
                  >
                    শূন্যস্থান — তড়িৎচুম্বকীয় তরঙ্গ (কোনো চার্জ নেই)
                  </text>

                  {/* Torch / wave emitter */}
                  <rect
                    x="20"
                    y="88"
                    width="36"
                    height="32"
                    rx="6"
                    fill="#334155"
                    stroke="#64748b"
                    strokeWidth="1.2"
                  />
                  <circle cx="54" cy="104" r="6" fill="#fde047" opacity="0.85" />

                  {/* Propagation axis */}
                  <line
                    x1="62"
                    y1="104"
                    x2="424"
                    y2="104"
                    stroke="#475569"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />

                  {/* E-field oscillation arrows */}
                  {Array.from({ length: 15 }, (_, i) => (
                    <line
                      key={i}
                      className="em-free-vec"
                      stroke="#facc15"
                      strokeOpacity="0.45"
                      strokeWidth="1.3"
                    />
                  ))}

                  <path
                    className="em-free-wave"
                    fill="none"
                    stroke="#fde047"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    filter="url(#pmGlow)"
                  />

                  <circle
                    className="em-free-crest"
                    r="4.2"
                    fill="#ffffff"
                    stroke="#facc15"
                    strokeWidth="1.6"
                  />

                  <rect
                    x="122"
                    y="170"
                    width="242"
                    height="28"
                    rx="8"
                    fill="#1e293b"
                    stroke="#facc15"
                    strokeOpacity="0.4"
                  />
                  <text
                    x="243"
                    y="188"
                    textAnchor="middle"
                    fill="#fde047"
                    fontSize="11.2"
                    fontWeight="600"
                  >
                    বেগ c ≈ 3 × 10⁸ m/s (সর্বোচ্চ বেগ)
                  </text>
                </g>
              )}

              {/* STEP 1: Air medium */}
              {activeStep === 1 && (
                <g>
                  <rect
                    x="56"
                    y="52"
                    width="374"
                    height="104"
                    rx="12"
                    fill="#0c2238"
                    fillOpacity="0.7"
                    stroke="#38bdf8"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  <text
                    x="243"
                    y="38"
                    textAnchor="middle"
                    fill="#7dd3fc"
                    fontSize="12"
                    fontWeight="600"
                  >
                    বায়ু মাধ্যম — চার্জের মিথস্ক্রিয়া নগণ্য
                  </text>

                  <line
                    x1="62"
                    y1="104"
                    x2="424"
                    y2="104"
                    stroke="#38bdf8"
                    strokeOpacity="0.3"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />

                  {/* Sparse air molecules */}
                  {AIR_ATOMS.map((m, i) => (
                    <g key={i}>
                      <circle
                        className="em-air-charge"
                        cx={m.x}
                        cy={m.y}
                        r="11"
                        fill="#38bdf8"
                        fillOpacity="0.16"
                        stroke="#7dd3fc"
                        strokeWidth="1"
                        strokeDasharray="2 2"
                      />
                      <circle cx={m.x} cy={m.y} r="3" fill="#bae6fd" />
                    </g>
                  ))}

                  <rect
                    x="20"
                    y="88"
                    width="36"
                    height="32"
                    rx="6"
                    fill="#334155"
                    stroke="#64748b"
                    strokeWidth="1.2"
                  />
                  <circle cx="54" cy="104" r="6" fill="#fde047" opacity="0.85" />

                  {Array.from({ length: 15 }, (_, i) => (
                    <line
                      key={i}
                      className="em-free-vec"
                      stroke="#facc15"
                      strokeOpacity="0.35"
                      strokeWidth="1.2"
                    />
                  ))}

                  <path
                    className="em-free-wave"
                    fill="none"
                    stroke="#fde047"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    filter="url(#pmGlow)"
                  />

                  <circle
                    className="em-free-crest"
                    r="4"
                    fill="#ffffff"
                    stroke="#facc15"
                    strokeWidth="1.5"
                  />

                  <rect
                    x="114"
                    y="170"
                    width="258"
                    height="28"
                    rx="8"
                    fill="#082f49"
                    stroke="#38bdf8"
                    strokeOpacity="0.5"
                  />
                  <text
                    x="243"
                    y="188"
                    textAnchor="middle"
                    fill="#bae6fd"
                    fontSize="11.2"
                    fontWeight="600"
                  >
                    বায়ুতে ফেজ বেগ ≈ 3 × 10⁸ m/s (n ≈ 1.0003)
                  </text>
                </g>
              )}

              {/* STEP 2: Water medium — continuous wave + oscillating dipoles */}
              {activeStep === 2 && (
                <g>
                  <rect
                    x="56"
                    y="52"
                    width="374"
                    height="104"
                    rx="12"
                    fill="#042f2e"
                    fillOpacity="0.82"
                    stroke="#2dd4bf"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />
                  <text
                    x="243"
                    y="38"
                    textAnchor="middle"
                    fill="#5eead4"
                    fontSize="11.8"
                    fontWeight="600"
                  >
                    পানি মাধ্যম — বৈদ্যুতিক ক্ষেত্র ও চার্জের মিথস্ক্রিয়া
                  </text>

                  <line
                    x1="62"
                    y1="104"
                    x2="424"
                    y2="104"
                    stroke="#2dd4bf"
                    strokeOpacity="0.3"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />

                  {/* Oscillating bound charges (dipoles) driven by wave E-field */}
                  {WATER_ATOMS.map((ax, i) => (
                    <g key={i}>
                      <line
                        className="em-water-dipole"
                        x1={ax}
                        x2={ax}
                        y1="104"
                        y2="104"
                        stroke="#fb923c"
                        strokeWidth="1.6"
                        strokeOpacity="0.7"
                      />
                      <circle cx={ax} cy="104" r="2.8" fill="#99f6e4" />
                      <circle
                        className="em-water-charge"
                        cx={ax}
                        cy="104"
                        r="8"
                        fill="#14b8a6"
                        fillOpacity="0.24"
                        stroke="#5eead4"
                        strokeWidth="1.1"
                      />
                    </g>
                  ))}

                  <rect
                    x="20"
                    y="88"
                    width="36"
                    height="32"
                    rx="6"
                    fill="#334155"
                    stroke="#64748b"
                    strokeWidth="1.2"
                  />
                  <circle cx="54" cy="104" r="6" fill="#38bdf8" opacity="0.9" />

                  {Array.from({ length: 15 }, (_, i) => (
                    <line
                      key={i}
                      className="em-water-vec"
                      stroke="#38bdf8"
                      strokeOpacity="0.4"
                      strokeWidth="1.2"
                    />
                  ))}

                  <path
                    className="em-water-wave"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2.7"
                    strokeLinecap="round"
                    filter="url(#pmGlow)"
                  />

                  <circle
                    className="em-water-crest"
                    r="4.2"
                    fill="#ffffff"
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                  />

                  <rect
                    x="92"
                    y="170"
                    width="302"
                    height="28"
                    rx="8"
                    fill="#134e4a"
                    stroke="#2dd4bf"
                    strokeOpacity="0.55"
                  />
                  <text
                    x="243"
                    y="188"
                    textAnchor="middle"
                    fill="#ccfbf1"
                    fontSize="11"
                    fontWeight="600"
                  >
                    একটানা চলে — ফেজ বেগ ≈ 2.25 × 10⁸ m/s (λ ছোট)
                  </text>
                </g>
              )}

              {/* STEP 3: Side-by-side continuous wave race */}
              {activeStep === 3 && (
                <g>
                  <text
                    x="245"
                    y="26"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.5"
                    fontWeight="600"
                  >
                    একই কম্পাঙ্ক (f) — একই সময়ে তরঙ্গশীর্ষের দৌড়!
                  </text>

                  {/* Start / Finish lines */}
                  <line
                    x1="72"
                    y1="38"
                    x2="72"
                    y2="178"
                    stroke="#94a3b8"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                  <line
                    x1="418"
                    y1="38"
                    x2="418"
                    y2="178"
                    stroke="#4ade80"
                    strokeDasharray="3 3"
                    strokeWidth="1.2"
                  />
                  <text
                    x="72"
                    y="192"
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="9.5"
                  >
                    শুরু
                  </text>
                  <text
                    x="418"
                    y="192"
                    textAnchor="middle"
                    fill="#4ade80"
                    fontSize="9.5"
                  >
                    শেষ
                  </text>

                  {/* Air lane */}
                  <rect
                    x="62"
                    y="44"
                    width="366"
                    height="50"
                    rx="9"
                    fill="#0c2238"
                    stroke="#38bdf8"
                    strokeOpacity="0.45"
                  />
                  <text
                    x="52"
                    y="72"
                    textAnchor="end"
                    fill="#7dd3fc"
                    fontSize="11"
                    fontWeight="700"
                  >
                    বায়ু
                  </text>
                  <rect
                    className="em-race-air-bar"
                    x="72"
                    y="84"
                    width="0"
                    height="4"
                    rx="2"
                    fill="#fde047"
                    opacity="0.7"
                  />
                  <path
                    className="em-race-air-wave"
                    fill="none"
                    stroke="#fde047"
                    strokeWidth="2.1"
                    strokeOpacity="0.9"
                  />
                  <circle
                    className="em-race-air-crest"
                    cy="67"
                    r="5.2"
                    fill="#fde047"
                    stroke="#ffffff"
                    strokeWidth="1.2"
                    filter="url(#pmGlow)"
                  />

                  {/* Water lane */}
                  <rect
                    x="62"
                    y="120"
                    width="366"
                    height="50"
                    rx="9"
                    fill="#042f2e"
                    stroke="#2dd4bf"
                    strokeOpacity="0.5"
                  />
                  <text
                    x="52"
                    y="148"
                    textAnchor="end"
                    fill="#5eead4"
                    fontSize="11"
                    fontWeight="700"
                  >
                    পানি
                  </text>
                  <rect
                    className="em-race-water-bar"
                    x="72"
                    y="160"
                    width="0"
                    height="4"
                    rx="2"
                    fill="#38bdf8"
                    opacity="0.7"
                  />
                  <path
                    className="em-race-water-wave"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2.1"
                    strokeOpacity="0.92"
                  />
                  <circle
                    className="em-race-water-crest"
                    cy="143"
                    r="5.2"
                    fill="#38bdf8"
                    stroke="#ffffff"
                    strokeWidth="1.2"
                    filter="url(#pmGlow)"
                  />

                  {/* Winner label */}
                  <g className="em-race-win" opacity="0">
                    <rect
                      x="306"
                      y="49"
                      width="104"
                      height="19"
                      rx="9.5"
                      fill="#14532d"
                      stroke="#4ade80"
                      strokeWidth="0.9"
                    />
                    <text
                      x="358"
                      y="62"
                      textAnchor="middle"
                      fill="#bbf7d0"
                      fontSize="9.5"
                      fontWeight="700"
                    >
                      আগে পৌঁছে গেল ✓
                    </text>
                  </g>

                  <text
                    x="245"
                    y="207"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="10.1"
                  >
                    বায়ু: বড় λ, v ≈ 3 × 10⁸ m/s · পানি: ছোট λ, v ≈ 2.25 × 10⁸ m/s
                  </text>
                </g>
              )}

              {/* STEP 4: Vacuum reference vs continuous resultant wave in water */}
              {activeStep === 4 && (
                <g>
                  <text
                    x="235"
                    y="26"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.6"
                    fontWeight="600"
                  >
                    থেমে থেমে নয় — একটানা লব্ধি তরঙ্গের ফেজ বেগ কমে!
                  </text>

                  {/* Legend */}
                  <g fontSize="9.5" fontWeight="600">
                    <line
                      x1="66"
                      y1="44"
                      x2="88"
                      y2="44"
                      stroke="#fde047"
                      strokeDasharray="4 3"
                      strokeWidth="2"
                    />
                    <text x="93" y="47" fill="#fef08a">
                      শূন্যস্থান (তুলনা): v = c
                    </text>
                    <line
                      x1="242"
                      y1="44"
                      x2="264"
                      y2="44"
                      stroke="#38bdf8"
                      strokeWidth="2.5"
                    />
                    <text x="269" y="47" fill="#7dd3fc">
                      পানিতে লব্ধি তরঙ্গ: v = c/n
                    </text>
                  </g>

                  <rect
                    x="50"
                    y="58"
                    width="378"
                    height="96"
                    rx="12"
                    fill="#042f2e"
                    fillOpacity="0.65"
                    stroke="#2dd4bf"
                    strokeOpacity="0.45"
                  />

                  {/* Axis */}
                  <line
                    x1="58"
                    y1="104"
                    x2="420"
                    y2="104"
                    stroke="#334155"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />

                  {/* Oscillating charges along axis */}
                  {NET_ATOMS.map((ax, i) => (
                    <g key={i}>
                      <circle cx={ax} cy="104" r="2.2" fill="#99f6e4" />
                      <circle
                        className="em-cmp-charge"
                        cx={ax}
                        cy="104"
                        r="7"
                        fill="#14b8a6"
                        fillOpacity="0.2"
                        stroke="#5eead4"
                        strokeWidth="0.9"
                      />
                    </g>
                  ))}

                  {/* Reference vacuum wave (dashed) */}
                  <path
                    className="em-cmp-vac-wave"
                    fill="none"
                    stroke="#fde047"
                    strokeWidth="1.9"
                    strokeOpacity="0.7"
                    strokeDasharray="5 4"
                  />

                  {/* Continuous resultant wave in water (solid) */}
                  <path
                    className="em-cmp-net-wave"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    filter="url(#pmGlow)"
                  />

                  {/* Moving phase marker comparison bars */}
                  <line
                    x1="58"
                    y1="168"
                    x2="420"
                    y2="168"
                    stroke="#334155"
                    strokeWidth="2"
                  />
                  <circle
                    className="em-cmp-vac-dot"
                    cy="168"
                    r="4.5"
                    fill="#fde047"
                  />
                  <line
                    x1="58"
                    y1="184"
                    x2="420"
                    y2="184"
                    stroke="#334155"
                    strokeWidth="2"
                  />
                  <circle
                    className="em-cmp-net-dot"
                    cy="184"
                    r="4.5"
                    fill="#38bdf8"
                  />
                  <text
                    x="48"
                    y="171"
                    textAnchor="end"
                    fill="#fef08a"
                    fontSize="8.8"
                  >
                    শূন্য
                  </text>
                  <text
                    x="48"
                    y="187"
                    textAnchor="end"
                    fill="#7dd3fc"
                    fontSize="8.8"
                  >
                    পানি
                  </text>

                  <text
                    x="239"
                    y="207"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="10.2"
                    fontWeight="600"
                  >
                    কোনো বিরতি নয় — চার্জের মিথস্ক্রিয়ায় ফেজ বেগ (v = c/n) কমে
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div className="mt-2.5 hidden rounded-xl bg-slate-50 px-3 py-2 text-center text-[11.5px] font-medium text-muted sm:block dark:bg-slate-800/60">
            {current.caption}
          </div>
        </div>
      </div>
    </div>
  );
}
