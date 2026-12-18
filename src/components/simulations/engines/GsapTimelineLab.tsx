"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SimulationFrame } from "@/components/animations/SimulationFrame";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const LABELS = [
  { id: "start", label: "শুরু" },
  { id: "accelerate", label: "ত্বরণ ধাপ" },
  { id: "peak", label: "শীর্ষ অবস্থান" },
  { id: "settle", label: "স্থিতি" },
];

export function GsapTimelineLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [activeLabel, setActiveLabel] = useState("start");
  const [reversed, setReversed] = useState(false);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.5,
        onUpdate: () => {
          setProgress(tl.progress());
          setActiveLabel(tl.currentLabel() || "start");
        },
      });

      tl.addLabel("start")
        .fromTo(
          ".gsap-puck",
          { x: 0, y: 0, scale: 1, backgroundColor: "#2563eb" },
          { x: 140, duration: 1.0, ease: "power2.in" }
        )
        .addLabel("accelerate")
        .to(".gsap-puck", {
          x: 290,
          y: -62,
          scale: 1.18,
          backgroundColor: "#10b981",
          duration: 1.1,
          ease: "power1.out",
        })
        .addLabel("peak")
        .to(".gsap-vector", { opacity: 1, scaleX: 1.25, duration: 0.45 }, "<")
        .to(".gsap-puck", {
          x: 420,
          y: 0,
          scale: 1,
          backgroundColor: "#f59e0b",
          duration: 1.0,
          ease: "bounce.out",
        })
        .addLabel("settle")
        .to(".gsap-vector", { opacity: 0.3, scaleX: 0.7, duration: 0.4 }, "<");

      tlRef.current = tl;
    },
    { scope: containerRef }
  );

  function handleTogglePlay() {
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

  function handleReverse() {
    const tl = tlRef.current;
    if (!tl) return;
    const nextRev = !tl.reversed();
    tl.reversed(nextRev);
    if (tl.paused()) {
      tl.resume();
      setIsPlaying(true);
    }
    setReversed(nextRev);
  }

  function handleSeekLabel(labelId: string) {
    const tl = tlRef.current;
    if (!tl) return;
    tl.pause();
    tl.seek(labelId);
    setProgress(tl.progress());
    setActiveLabel(labelId);
    setIsPlaying(false);
  }

  function handleScrub(nextProg: number) {
    const tl = tlRef.current;
    if (!tl) return;
    tl.pause();
    tl.progress(nextProg);
    setProgress(nextProg);
    setActiveLabel(tl.currentLabel() || "start");
    setIsPlaying(false);
  }

  return (
    <SimulationFrame
      title="GSAP টাইমলাইন সিকোয়েন্স ল্যাব"
      subtitle="Timeline, Labels, Pause/Resume, Reverse এবং Progress স্ক্রাবিংয়ের মাধ্যমে ধাপে ধাপে গতি অ্যানিমেশন।"
      badge="ইঞ্জিন ১ · GSAP Timeline"
      isPlaying={isPlaying}
      onTogglePlay={handleTogglePlay}
      onReset={() => {
        const tl = tlRef.current;
        if (!tl) return;
        tl.reversed(false);
        setReversed(false);
        tl.restart();
        setIsPlaying(true);
      }}
      telemetry={[
        { label: "অগ্রগতি (Progress)", value: `${toBanglaDigits(Math.round(progress * 100))}%`, highlight: true },
        { label: "সক্রিয় লেবেল", value: LABELS.find((l) => l.id === activeLabel)?.label ?? activeLabel },
        { label: "দিক", value: reversed ? "উল্টো (Reverse)" : "সামনে (Forward)" },
      ]}
    >
      <div ref={containerRef} className="space-y-4">
        {/* Stage */}
        <div className="relative h-40 overflow-hidden rounded-xl border border-border bg-surface-muted/40 px-6">
          <div className="absolute inset-x-6 bottom-8 h-0.5 bg-border-strong" />
          <div className="gsap-puck absolute bottom-8 left-8 flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white shadow-sm">
            m
            <div className="gsap-vector ml-10 h-1 w-10 origin-left rounded-full bg-accent opacity-50" />
          </div>
          <p className="pt-3 text-xs text-muted">
            লেবেল বা স্লাইডার ব্যবহার করে যেকোনো ধাপে সরাসরি লাফ দিন।
          </p>
        </div>

        {/* Timeline Controls */}
        <div className="space-y-3 rounded-xl border border-border bg-surface-muted/40 p-4">
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-foreground">টাইমলাইন স্ক্রাবার (Progress)</span>
              <span className="font-mono text-accent">
                {toBanglaDigits((progress * 100).toFixed(0))}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={progress}
              onChange={(e) => handleScrub(Number(e.target.value))}
              aria-label="টাইমলাইন অগ্রগতি"
              className="w-full accent-accent"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {LABELS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSeekLabel(item.id)}
                  className={cn(
                    "rounded-lg border px-2.5 py-1 text-xs transition-colors",
                    activeLabel === item.id
                      ? "border-accent bg-accent/10 font-medium text-accent"
                      : "border-border bg-surface text-muted hover:text-foreground"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleReverse}
              className="rounded-lg border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-border-strong"
            >
              {reversed ? "সোজা চালান (Forward)" : "উল্টো চালান (Reverse)"}
            </button>
          </div>
        </div>
      </div>
    </SimulationFrame>
  );
}
