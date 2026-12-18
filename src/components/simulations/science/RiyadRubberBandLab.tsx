"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";

gsap.registerPlugin(useGSAP);

export function RiyadRubberBandLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [prog, setProg] = useState(0); // 0..1
  const [isPlaying, setIsPlaying] = useState(true);

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.6,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: 7.5,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, revertOnUpdate: true }
  );

  function togglePlay() {
    const tl = tlRef.current;
    if (!tl) return;
    if (tl.paused()) {
      tl.resume();
      setIsPlaying(true);
    } else {
      tl.pause();
      setIsPlaying(false);
    }
  }

  function replay() {
    setProg(0);
    setIsPlaying(true);
    tlRef.current?.restart();
  }

  // 5 Phases:
  // 0.00..0.22: Phase 1 - Light pull
  // 0.22..0.46: Phase 2 - Stronger pull
  // 0.46..0.66: Phase 3 - Over-pull -> limit breaks -> Riyad loses balance and FALLS backward!
  // 0.66..0.84: Phase 4 - Riyad gets back up
  // 0.84..1.00: Phase 5 - Riyad stands and sees the rubber band stayed permanently longer!
  let stretch = 0;
  let restoringForce = 0;
  let stageLabel = "";
  let released = false;
  let overStretched = false;
  let effortShake = 0;
  let bandSag = 0;
  let leanDeg = 6;
  let hipDropY = 0; // lowers hip when fallen on ground
  let dustOpacity = 0;
  let surprised = false;

  if (prog < 0.22) {
    const t = prog / 0.22;
    const ease = t * (2 - t);
    stretch = ease * 0.35;
    restoringForce = ease * 0.42;
    leanDeg = 6 + ease * 8;
    stageLabel = "১. রিয়াদ হালকা টান দিল → রাবার বিপরীত দিকে টানছে";
  } else if (prog < 0.46) {
    const t = (prog - 0.22) / 0.24;
    const ease = t * (2 - t);
    stretch = 0.35 + ease * 0.37;
    restoringForce = 0.42 + ease * 0.53;
    leanDeg = 14 + ease * 10;
    stageLabel = "২. রিয়াদ আরও জোরে টানল → রাবারের বিপরীত টান আরও বেড়ে গেল!";
  } else if (prog < 0.66) {
    overStretched = true;
    const t = (prog - 0.46) / 0.2;
    if (t < 0.45) {
      // Final over-stretch strain before slipping
      const st = t / 0.45;
      stretch = 0.72 + st * 0.28;
      restoringForce = 0.95 - st * 0.75;
      leanDeg = 24 + st * 8;
      effortShake = Math.sin(st * Math.PI * 8) * 1.8;
      stageLabel = "৩. বেশি জোরে টানায় সীমা ভেঙে গেল! হঠাৎ রাবার ঢিলা হয়ে যাচ্ছে...";
    } else {
      // Slips and FALLS backward onto the ground!
      released = true;
      const ft = (t - 0.45) / 0.55;
      const fallEase = 1 - Math.pow(1 - ft, 2);
      stretch = 1.0 - fallEase * 0.62;
      bandSag = Math.sin(ft * Math.PI * 3) * (1 - ft) * 8 + fallEase * 6;
      leanDeg = 32 + fallEase * 52; // falls back to 84deg!
      hipDropY = fallEase * 16;
      dustOpacity = ft < 0.8 ? Math.sin(ft * Math.PI) * 0.9 : 0;
      stageLabel = "৩. হঠাৎ বিপরীত টান কমে যাওয়ায় রিয়াদ পেছনে ধপাস করে পড়ে গেল!";
    }
  } else if (prog < 0.84) {
    overStretched = true;
    released = true;
    const t = (prog - 0.66) / 0.18;
    const standEase = t * (2 - t);
    stretch = 0.38;
    bandSag = 6;
    leanDeg = 84 * (1 - standEase);
    hipDropY = 16 * (1 - standEase);
    stageLabel = "৪. রিয়াদ ধুলো ঝেড়ে আস্তে আস্তে উঠে দাঁড়াচ্ছে...";
  } else {
    overStretched = true;
    released = true;
    surprised = true;
    stretch = 0.38;
    bandSag = 6;
    leanDeg = 0;
    hipDropY = 0;
    stageLabel = "৫. উঠে এসে সে দেখল — রাবারটা স্থায়ীভাবে লম্বাই রয়ে গেছে!";
  }

  const postX = 82;
  const bandEndX = 205 + stretch * 165;
  const bandMidX = (postX + bandEndX) / 2;
  const bandThickness = overStretched ? 5.2 : 8 - stretch * 2.2;
  const pullArrowLen = released ? 0 : 22 + stretch * 34;
  const restoreArrowLen = released ? 0 : Math.max(10, restoringForce * 56);

  // Riyad body kinematics
  const riyadBaseX =
    prog >= 0.55 && prog < 0.84
      ? bandEndX + 58 + (hipDropY > 0 ? 12 : 0)
      : released
      ? bandEndX + 54
      : bandEndX + 34 + effortShake;
  const riyadBaseY = 148;
  const leanRad = (leanDeg * Math.PI) / 180;

  const hipX = riyadBaseX;
  const hipY = riyadBaseY - 22 + hipDropY;
  const shoulderX = hipX + Math.sin(leanRad) * 22;
  const shoulderY = hipY - Math.cos(leanRad) * 22;
  const headX = hipX + Math.sin(leanRad) * 36;
  const headY = hipY - Math.cos(leanRad) * 36;

  // Hand target
  const handX = released ? shoulderX - 10 : bandEndX;
  const handY = released ? shoulderY + 18 : 96;
  const elbowX = (shoulderX + handX) / 2 - 2;
  const elbowY = (shoulderY + handY) / 2 + 5;

  return (
    <div
      ref={containerRef}
      className="my-5 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-2.5">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · রিয়াদের রাবার ব্যান্ড পরীক্ষা
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            খুঁটিতে বাঁধা রাবার ব্যান্ড টানা, পড়ে যাওয়া ও স্থায়ীভাবে লম্বা হয়ে যাওয়া
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "থামান" : "চালান"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={replay}
            aria-label="আবার দেখান"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="space-y-3 p-4">
        <div
          className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
            overStretched
              ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
              : "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
          }`}
        >
          {stageLabel}
        </div>

        <svg
          viewBox="0 0 560 188"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="রিয়াদের রাবার ব্যান্ড টানা ও পড়ে যাওয়ার অ্যানিমেশন"
        >
          {/* Ground */}
          <line x1={30} y1={148} x2={530} y2={148} stroke="currentColor" strokeOpacity={0.3} strokeWidth={2} />

          {/* Wooden post (খুঁটি) */}
          <rect x={64} y={48} width={18} height={100} rx={3} fill="#92400e" fillOpacity={0.8} />
          <circle cx={82} cy={96} r={4} fill="#1e293b" />
          <text x={73} y={38} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="currentColor">
            খুঁটি
          </text>

          {/* Original unstretched end marker */}
          <line x1={205} y1={64} x2={205} y2={132} stroke="currentColor" strokeOpacity={0.28} strokeDasharray="4 3" />
          <text x={205} y={143} textAnchor="middle" fontSize={8.2} fill="currentColor" opacity={0.7}>
            আদি দৈর্ঘ্য
          </text>

          {/* Permanent elongation bracket when surprised (Phase 5) */}
          {surprised ? (
            <g>
              <line x1={205} y1={122} x2={bandEndX} y2={122} stroke="#d97706" strokeWidth={2} />
              <line x1={205} y1={117} x2={205} y2={127} stroke="#d97706" strokeWidth={2} />
              <line x1={bandEndX} y1={117} x2={bandEndX} y2={127} stroke="#d97706" strokeWidth={2} />
              <text x={(205 + bandEndX) / 2} y={136} textAnchor="middle" fontSize={8.8} fontWeight="bold" fill="#d97706">
                এতটুকু স্থায়ীভাবে লম্বা!
              </text>
            </g>
          ) : null}

          {/* Rubber band */}
          <path
            d={`M ${postX} 96 Q ${bandMidX} ${96 + bandSag} ${bandEndX} 96`}
            fill="none"
            stroke={overStretched ? "#d97706" : "#2563eb"}
            strokeWidth={bandThickness}
            strokeLinecap="round"
          />

          {/* Grip ring on band end */}
          <circle
            cx={bandEndX}
            cy={96}
            r={5}
            fill="#e11d48"
            fillOpacity={0.25}
            stroke="#e11d48"
            strokeWidth={1.8}
          />

          {/* Dust puff when Riyad falls */}
          {dustOpacity > 0 ? (
            <g opacity={dustOpacity}>
              <circle cx={hipX + 18} cy={145} r={7} fill="#94a3b8" fillOpacity={0.55} />
              <circle cx={hipX + 32} cy={143} r={9} fill="#94a3b8" fillOpacity={0.45} />
              <text x={hipX + 26} y={128} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#e11d48">
                ধপাস!
              </text>
            </g>
          ) : null}

          {/* Riyad character */}
          <g>
            {/* Back arm */}
            <path
              d={`M ${shoulderX} ${shoulderY} Q ${elbowX + 2} ${elbowY + 2} ${handX} ${handY}`}
              fill="none"
              stroke="#d97706"
              strokeWidth={3.5}
              strokeLinecap="round"
            />
            {/* Back leg */}
            <line
              x1={hipX}
              y1={hipY}
              x2={riyadBaseX + (released ? 8 : 15)}
              y2={riyadBaseY}
              stroke="#0f172a"
              strokeWidth={3.5}
              strokeLinecap="round"
            />
            {/* Front leg */}
            <line
              x1={hipX}
              y1={hipY}
              x2={riyadBaseX - (released ? 8 : 14)}
              y2={riyadBaseY}
              stroke="#1e293b"
              strokeWidth={3.8}
              strokeLinecap="round"
            />
            {/* Torso */}
            <line
              x1={hipX}
              y1={hipY}
              x2={shoulderX}
              y2={shoulderY}
              stroke="#2563eb"
              strokeWidth={11}
              strokeLinecap="round"
            />
            {/* Head */}
            <circle
              cx={headX}
              cy={headY}
              r={9.5}
              fill="#fbbf24"
              stroke="#92400e"
              strokeWidth={1.5}
            />
            {/* Eye */}
            <circle cx={headX - 3.5} cy={headY - 1} r={1.4} fill="#1e293b" />
            {/* Front arm */}
            <path
              d={`M ${shoulderX} ${shoulderY} Q ${elbowX} ${elbowY} ${handX} ${handY}`}
              fill="none"
              stroke="#fbbf24"
              strokeWidth={3.8}
              strokeLinecap="round"
            />
            {/* Hand circle */}
            <circle cx={handX} cy={handY} r={3.5} fill="#fbbf24" stroke="#92400e" strokeWidth={1} />
            {/* Name / Surprised speech */}
            <text x={headX} y={headY - 15} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="currentColor">
              {surprised ? "রিয়াদ: আরে, লম্বা হয়ে গেছে!" : "রিয়াদ"}
            </text>
          </g>

          {/* Riyad's pull arrow (rightward) */}
          {!released ? (
            <g>
              <line
                x1={riyadBaseX + 20}
                y1={96}
                x2={riyadBaseX + 20 + pullArrowLen}
                y2={96}
                stroke="#e11d48"
                strokeWidth={3}
              />
              <polygon
                points={`${riyadBaseX + 17 + pullArrowLen},91 ${riyadBaseX + 17 + pullArrowLen},101 ${riyadBaseX + 26 + pullArrowLen},96`}
                fill="#e11d48"
              />
              <text
                x={riyadBaseX + 22 + pullArrowLen / 2}
                y={84}
                textAnchor="middle"
                fontSize={9}
                fontWeight="bold"
                fill="#e11d48"
              >
                রিয়াদের টান
              </text>
            </g>
          ) : null}

          {/* Rubber's opposite restoring pull arrow (leftward) */}
          {!released ? (
            <g>
              <line
                x1={bandEndX - 10}
                y1={72}
                x2={bandEndX - 10 - restoreArrowLen}
                y2={72}
                stroke={overStretched ? "#d97706" : "#10b981"}
                strokeWidth={3}
              />
              <polygon
                points={`${bandEndX - 7 - restoreArrowLen},67 ${bandEndX - 7 - restoreArrowLen},77 ${bandEndX - 16 - restoreArrowLen},72`}
                fill={overStretched ? "#d97706" : "#10b981"}
              />
              <text
                x={bandEndX - 10 - restoreArrowLen / 2}
                y={60}
                textAnchor="middle"
                fontSize={9}
                fontWeight="bold"
                fill={overStretched ? "#d97706" : "#10b981"}
              >
                {overStretched ? "দুর্বল বিপরীত টান" : "রাবারের বিপরীত টান"}
              </text>
            </g>
          ) : null}
        </svg>
      </div>
    </div>
  );
}
