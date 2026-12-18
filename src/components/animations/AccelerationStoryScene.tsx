"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface StepConfig {
  dots: number[];
  startX: number;
  endX: number;
  ease: string;
  vStartScale: number;
  vEndScale: number;
  ax: number;
  label: string;
}

const STEP_CONFIGS: StepConfig[] = [
  {
    dots: [44, 104, 164, 224, 284],
    startX: 44,
    endX: 284,
    ease: "none",
    vStartScale: 0.9,
    vEndScale: 0.9,
    ax: 0,
    label: "প্রতি সেকেন্ডে দূরত্ব সমান (a = ০)",
  },
  {
    dots: [40, 56, 94, 158, 250],
    startX: 40,
    endX: 250,
    ease: "power2.in",
    vStartScale: 0.3,
    vEndScale: 1.45,
    ax: 38,
    label: "বিন্দুগুলোর ফাঁক বড় হচ্ছে (v⃗ ও a⃗ একই দিকে)",
  },
  {
    dots: [40, 128, 198, 248, 276],
    startX: 40,
    endX: 276,
    ease: "power2.out",
    vStartScale: 1.45,
    vEndScale: 0.12,
    ax: -42,
    label: "গাড়ি ডানে যাচ্ছে (v⃗), কিন্তু ত্বরণ বামে (a⃗ < ০)",
  },
];

export function AccelerationStoryScene({ stepIndex }: { stepIndex: number }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (stepIndex === 3) {
        gsap.to(".story-orbit-arm", {
          rotation: 360,
          transformOrigin: "0px 0px",
          duration: 3.8,
          repeat: -1,
          ease: "none",
        });
        gsap.to(".story-ac-pulse", {
          scale: 1.15,
          opacity: 1,
          duration: 0.65,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        return;
      }

      const cfg = STEP_CONFIGS[stepIndex] ?? STEP_CONFIGS[0];
      const totalDur = 2.6;

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.65 });

      gsap.set(".story-car", { x: cfg.startX, y: 112 });
      gsap.set(".story-v-vec", { scaleX: cfg.vStartScale, transformOrigin: "0px 0px" });
      gsap.set(".story-dot", { scale: 0, opacity: 0, transformOrigin: "center center" });

      // Car travel + velocity vector scaling + wheel spin
      tl.to(".story-car", {
        x: cfg.endX,
        duration: totalDur,
        ease: cfg.ease,
      })
        .to(
          ".story-v-vec",
          {
            scaleX: cfg.vEndScale,
            duration: totalDur,
            ease: "none",
          },
          "<"
        )
        .to(
          ".story-wheel",
          {
            rotation: 720,
            transformOrigin: "center center",
            duration: totalDur,
            ease: cfg.ease,
          },
          "<"
        );

      // Pop each strobe dot at t = 0, 0.25, 0.5, 0.75, 1.0 of totalDur
      cfg.dots.forEach((_, idx) => {
        const at = (idx / (cfg.dots.length - 1)) * totalDur;
        tl.fromTo(
          `.story-dot-${idx}`,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.24, ease: "back.out(2)" },
          at
        );
      });
    },
    { scope: containerRef, dependencies: [stepIndex] }
  );

  if (stepIndex === 3) {
    return (
      <div ref={containerRef}>
        <svg
          viewBox="0 0 340 190"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="GSAP বৃত্তাকার পথে কেন্দ্রমুখী ত্বরণ অ্যানিমেশন"
        >
          <g transform="translate(170, 96)">
            <circle
              r={56}
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.25}
              strokeDasharray="4 4"
              strokeWidth={1.75}
            />
            <circle r={4} fill="currentColor" opacity={0.55} />
            <g className="story-orbit-arm">
              <g transform="translate(56, 0)">
                {/* Tangential velocity vector */}
                <line x1={0} y1={0} x2={0} y2={-38} stroke="#2563eb" strokeWidth={2.5} />
                <polygon points="0,-43 -4,-35 4,-35" fill="#2563eb" />
                <text x={7} y={-28} fontSize={10} fill="#2563eb" fontWeight={700}>
                  v⃗
                </text>

                {/* Centripetal acceleration vector */}
                <g className="story-ac-pulse">
                  <line x1={0} y1={0} x2={-32} y2={0} stroke="#f59e0b" strokeWidth={2.5} />
                  <polygon points="-37,0 -29,-4 -29,4" fill="#f59e0b" />
                  <text x={-26} y={13} fontSize={10} fill="#f59e0b" fontWeight={700}>
                    a_c
                  </text>
                </g>

                <circle r={7} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />
              </g>
            </g>
          </g>
          <text x="20" y="22" fontSize="10.5" fill="currentColor" opacity={0.75}>
            দ্রুতি সমান, কিন্তু দিক বদলাচ্ছে ⇒ কেন্দ্রমুখী ত্বরণ
          </text>
        </svg>
      </div>
    );
  }

  const cfg = STEP_CONFIGS[stepIndex] ?? STEP_CONFIGS[0];

  return (
    <div ref={containerRef}>
      <svg
        viewBox="0 0 340 190"
        className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
        role="img"
        aria-label="GSAP স্ট্রোব বিন্দু ও বেগ-ত্বরণ ভেক্টর অ্যানিমেশন"
      >
        {/* Track */}
        <line
          x1="24"
          y1="132"
          x2="316"
          y2="132"
          stroke="currentColor"
          strokeOpacity={0.28}
          strokeWidth={2}
        />

        {/* Strobe dots */}
        {cfg.dots.map((dx, i) => (
          <g key={i} className={`story-dot story-dot-${i}`}>
            <circle cx={dx} cy={132} r={4.5} fill="#64748b" />
            <text
              x={dx}
              y={152}
              textAnchor="middle"
              fontSize={9.5}
              fill="currentColor"
              opacity={0.7}
            >
              {toBanglaDigits(i)}s
            </text>
          </g>
        ))}

        {/* Moving Car + Vectors */}
        <g className="story-car">
          {/* Velocity vector (scales smoothly with GSAP) */}
          <g transform="translate(0, -18)" className="story-v-vec">
            <line x1={0} y1={0} x2={42} y2={0} stroke="#2563eb" strokeWidth={2.5} />
            <polygon points="47,0 39,-4 39,4" fill="#2563eb" />
            <text x={49} y={4} fontSize={10} fill="#2563eb" fontWeight={700}>
              v⃗
            </text>
          </g>

          {/* Acceleration vector */}
          {cfg.ax !== 0 ? (
            <g transform="translate(0, -38)">
              <line
                x1={0}
                y1={0}
                x2={cfg.ax}
                y2={0}
                stroke={cfg.ax > 0 ? "#10b981" : "#ef4444"}
                strokeWidth={2.5}
              />
              <polygon
                points={
                  cfg.ax > 0
                    ? `${cfg.ax + 5},0 ${cfg.ax - 3},-4 ${cfg.ax - 3},4`
                    : `${cfg.ax - 5},0 ${cfg.ax + 3},-4 ${cfg.ax + 3},4`
                }
                fill={cfg.ax > 0 ? "#10b981" : "#ef4444"}
              />
              <text
                x={cfg.ax > 0 ? cfg.ax + 7 : cfg.ax - 17}
                y={4}
                fontSize={10}
                fill={cfg.ax > 0 ? "#10b981" : "#ef4444"}
                fontWeight={700}
              >
                a⃗
              </text>
            </g>
          ) : null}

          {/* Car body & spinning wheels */}
          <rect x={-14} y={-2} width={28} height={14} rx={4} fill="#2563eb" />
          {cfg.ax < 0 ? (
            <circle cx={-13} cy={4} r={2.8} fill="#ef4444" />
          ) : null}
          <circle className="story-wheel" cx={-8} cy={13} r={3.5} fill="currentColor" />
          <circle className="story-wheel" cx={8} cy={13} r={3.5} fill="currentColor" />
        </g>

        <text x="24" y="24" fontSize="10.5" fill="currentColor" opacity={0.75}>
          {cfg.label}
        </text>
      </svg>
    </div>
  );
}
