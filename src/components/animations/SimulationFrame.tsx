"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface SimulationFrameProps {
  title: string;
  subtitle?: string;
  badge?: string;
  accentColor?: string;
  isPlaying?: boolean;
  onTogglePlay?: () => void;
  onReset?: () => void;
  speed?: number;
  onSpeedChange?: (speed: number) => void;
  telemetry?: Array<{ label: string; value: string; highlight?: boolean }>;
  children: ReactNode;
  className?: string;
}

const SPEEDS = [
  { value: 0.25, label: "০.২৫×" },
  { value: 0.5, label: "০.৫×" },
  { value: 1, label: "১×" },
];

export function SimulationFrame({
  title,
  subtitle,
  badge = "অ্যানিমেটেড সিমুলেশন",
  isPlaying,
  onTogglePlay,
  onReset,
  speed,
  onSpeedChange,
  telemetry,
  children,
  className,
}: SimulationFrameProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "my-8 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs",
        className
      )}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-muted/50 px-5 py-3.5">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-accent">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{badge}</span>
          </div>
          <h3 className="text-base font-bold tracking-tight text-foreground sm:text-lg">
            {title}
          </h3>
          {subtitle ? (
            <p className="text-xs text-muted">{subtitle}</p>
          ) : null}
        </div>

        {(onTogglePlay || onReset || onSpeedChange) && (
          <div className="flex flex-wrap items-center gap-2">
            {onSpeedChange && speed !== undefined ? (
              <div
                className="flex items-center rounded-lg border border-border bg-surface p-0.5 text-[11px]"
                role="group"
                aria-label="অ্যানিমেশনের গতি"
              >
                {SPEEDS.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => onSpeedChange(s.value)}
                    className={cn(
                      "rounded-md px-2 py-1 font-medium transition-colors",
                      speed === s.value
                        ? "bg-accent text-white"
                        : "text-muted hover:text-foreground"
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            ) : null}

            {onTogglePlay ? (
              <button
                type="button"
                onClick={onTogglePlay}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>থামান</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>চালান</span>
                  </>
                )}
              </button>
            ) : null}

            {onReset ? (
              <button
                type="button"
                onClick={onReset}
                aria-label="রিসেট করুন"
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>রিসেট</span>
              </button>
            ) : null}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="p-4 sm:p-5">{children}</div>

      {/* Live Telemetry Strip */}
      {telemetry && telemetry.length > 0 ? (
        <div className="grid grid-cols-2 gap-px border-t border-border bg-border sm:grid-cols-4 lg:grid-cols-6">
          {telemetry.map((item) => (
            <div key={item.label} className="bg-surface-muted/60 px-3.5 py-2.5">
              <div className="text-[11px] text-subtle">{item.label}</div>
              <div
                className={cn(
                  "mt-0.5 font-mono text-xs font-semibold sm:text-sm",
                  item.highlight ? "text-accent" : "text-foreground"
                )}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </motion.section>
  );
}
