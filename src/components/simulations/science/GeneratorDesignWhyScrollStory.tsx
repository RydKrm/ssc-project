"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface WhyGenStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: WhyGenStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "স্লিপ-রিং বনাম স্প্লিট-রিং",
    title: "কেন পূর্ণ স্লিপ-রিং দেওয়া হয় (আর DC চাইলে কী বদলাবে)?",
    body: (
      <>
        <strong>AC জেনারেটরে</strong> দুটি পূর্ণ স্লিপ-রিং থাকে, যাতে কুণ্ডলীর
        প্রতিটি প্রান্ত সবসময় নিজের রিংয়ের সাথেই যুক্ত থাকে — ফলে প্রতি ১৮০°-এ
        বাইরে প্রবাহের দিক উল্টে গিয়ে <strong>AC</strong> তৈরি হয়! (আর AC-ই
        ট্রান্সফরমার দিয়ে সহজেই হাই-ভোল্টেজে বাড়িয়ে সারা দেশে পাঠানো যায়।)
        কিন্তু তোমার যদি <strong>DC (একমুখী প্রবাহ)</strong> দরকার হয়? তবে শুধু
        স্লিপ-রিং দুটি খুলে মোটরের মতো একটি <strong>স্প্লিট-রিং কমিউটেটর</strong>{" "}
        লাগিয়ে দিলেই সেটি হয়ে যাবে <strong>DC জেনারেটর!</strong>
      </>
    ),
    caption: "পূর্ণ স্লিপ-রিং ⇒ AC জেনারেটর · কাটা স্প্লিট-রিং ⇒ DC জেনারেটর ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "কার্বন ব্রাশ কেন?",
    title: "ঘূর্ণন থেকে স্পার্ক ও পেঁচানো ছাড়াই বিদ্যুৎ বের করা!",
    body: (
      <>
        স্লিপ-রিংয়ের সাথে তার ঝালাই করলে কয়েক সেকেন্ডেই তা পেঁচিয়ে ছিঁড়ে যেত!
        তাই স্থির <strong>কার্বন ব্রাশ</strong> দিয়ে কেবল আলতোভাবে ছুঁয়ে
        বিদ্যুৎ নেওয়া হয়। কার্বন বিদ্যুৎ পরিবাহী, নরম ও পিচ্ছিল হওয়ায় তামার
        রিং ক্ষয় করে না — আর দীর্ঘদিন পর ব্রাশ ক্ষয় হলে কম খরচেই বদলানো যায়।
      </>
    ),
    caption: "কার্বন ব্রাশ: তার পেঁচানো রোধ + কম ঘর্ষণ + সহজে বদলযোগ্য ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "বহু পাক ও নরম লোহা",
    title: "ফ্যারাডের সূত্রের সুবিধা নিতে শত শত পাক ও নরম লোহার মজ্জা!",
    body: (
      <>
        ফ্যারাডের সূত্র (<span className="font-mono text-[0.92em]">ℰ = −N ΔΦ/Δt</span>)
        অনুযায়ী একটি মাত্র তার দিয়ে মাত্র কয়েক মিলিভোল্ট বিদ্যুৎ পাওয়া যাবে!
        তাই আর্মেচারে <strong>শত শত পাক (N)</strong> এবং ভেতরে{" "}
        <strong>নরম লোহার মজ্জা (Φ বাড়াতে)</strong> দেওয়া হয় — ফলে একই
        গতিতে ঘোরালেও অনেক গুণ বেশি ভোল্টেজ ও ক্ষমতা উৎপন্ন হয়!
      </>
    ),
    caption: "বেশি পাক (N) + নরম লোহা (Φ ↑) + দ্রুত ঘূর্ণন (Δt ↓) ⇒ উচ্চ ভোল্টেজ ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "বাস্তব বিদ্যুৎকেন্দ্রের কৌশল!",
    title: "বড় বিদ্যুৎকেন্দ্রে কুণ্ডলী নয় — বরং ভেতরের চুম্বক ঘোরানো হয়!",
    body: (
      <>
        বাস্তব বিদ্যুৎকেন্দ্রের বিশাল জেনারেটরে (অল্টারনেটরে) শত শত মেগাওয়াট
        বিদ্যুৎ তৈরি হয় — এত বিশাল প্রবাহ <strong>কার্বন ব্রাশ</strong> দিয়ে
        বের করতে গেলে প্রচণ্ড স্পার্ক হয়ে ব্রাশ পুড়ে যাবে! তাই ইঞ্জিনিয়াররা
        চমৎকার এক উল্টো নকশা করেন: ভারী তামার <strong>কুণ্ডলীটিকে বাইরে
        স্থির (Stator)</strong> রেখে ভেতরের <strong>তাড়িতচুম্বকটিকে (Rotor)</strong>{" "}
        ঘোরান! এতে কোনো ব্রাশ ছাড়াই স্থির তার দিয়ে সরাসরি বিশাল বিদ্যুৎ গ্রিডে
        পাঠানো যায়!
      </>
    ),
    caption: "বাস্তব অল্টারনেটর: স্থির কুণ্ডলী (Stator) + ঘূর্ণায়মান চুম্বক (Rotor) ✓",
  },
];

export function GeneratorDesignWhyScrollStory() {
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
      data-generator-design-why-story="true"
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
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-amber-500 sm:text-[11px]">
                চিত্র · গঠনটি কেন উপযুক্ত · {current.badge}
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
              viewBox="0 0 470 218"
              className="h-auto w-full"
              role="img"
              aria-label="স্লিপ-রিং বনাম স্প্লিট-রিং, কার্বন ব্রাশ, বহু-পাকের আর্মেচার এবং বাস্তব বিদ্যুৎকেন্দ্রের ঘূর্ণায়মান রোটর"
            >
              {activeStep === 0 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#bae6fd" fontSize="11.2" fontWeight="700">
                    রিংয়ের ধরন বদলালেই আউটপুট বদলে যায়!
                  </text>
                  <rect x="26" y="54" width="198" height="132" rx="12" fill="#064e3b" stroke="#34d399" strokeWidth="2.2" />
                  <text x="125" y="84" textAnchor="middle" fill="#6ee7b7" fontSize="11.8" fontWeight="800">স্লিপ-রিং (AC)</text>
                  <ellipse cx="125" cy="118" rx="34" ry="12" fill="none" stroke="#34d399" strokeWidth="4" />
                  <text x="125" y="158" textAnchor="middle" fill="#a7f3d0" fontSize="9.8">ট্রান্সফরমারে সহজে ব্যবহার ✓</text>

                  <rect x="246" y="54" width="198" height="132" rx="12" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.2" />
                  <text x="345" y="84" textAnchor="middle" fill="#fde047" fontSize="11.8" fontWeight="800">স্প্লিট-রিং (DC)</text>
                  <path d="M 311 118 A 34 12 0 0 1 341 106" fill="none" stroke="#f59e0b" strokeWidth="4" />
                  <path d="M 349 106 A 34 12 0 0 1 379 118" fill="none" stroke="#38bdf8" strokeWidth="4" />
                  <text x="345" y="158" textAnchor="middle" fill="#fde68a" fontSize="9.8">একমুখী প্রবাহ (DC) তৈরি ✓</text>
                </g>
              )}

              {activeStep === 1 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#bae6fd" fontSize="11.2" fontWeight="700">
                    কেন স্থির কার্বন ব্রাশ?
                  </text>
                  <rect x="34" y="62" width="126" height="104" rx="12" fill="#1e293b" stroke="#34d399" strokeWidth="2" />
                  <text x="97" y="102" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="800">তার পেঁচায় না</text>
                  <text x="97" y="128" textAnchor="middle" fill="#cbd5e1" fontSize="9.4">নিরবচ্ছিন্ন যোগাযোগ</text>

                  <rect x="172" y="62" width="126" height="104" rx="12" fill="#1e293b" stroke="#fde047" strokeWidth="2" />
                  <text x="235" y="102" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="800">কম ঘর্ষণ</text>
                  <text x="235" y="128" textAnchor="middle" fill="#cbd5e1" fontSize="9.4">রিং ক্ষয় করে না</text>

                  <rect x="310" y="62" width="126" height="104" rx="12" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
                  <text x="373" y="102" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="800">সহজে বদলযোগ্য</text>
                  <text x="373" y="128" textAnchor="middle" fill="#cbd5e1" fontSize="9.4">খরচ খুবই কম ✓</text>
                </g>
              )}

              {activeStep === 2 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#fde68a" fontSize="11.4" fontWeight="700">
                    ℰ = −N · (ΔΦ / Δt) ⇒ বেশি পাক + নরম লোহা = বেশি ভোল্টেজ!
                  </text>
                  <rect x="44" y="68" width="150" height="86" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                  <text x="119" y="108" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="700">১ পাক (বাতাস)</text>
                  <text x="119" y="132" textAnchor="middle" fill="#fca5a5" fontSize="10">খুব কম ভোল্টেজ</text>

                  <text x="235" y="116" textAnchor="middle" fill="#4ade80" fontSize="22" fontWeight="800">⇒</text>

                  <rect x="276" y="68" width="150" height="86" rx="10" fill="#064e3b" stroke="#34d399" strokeWidth="2.4" />
                  <text x="351" y="108" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="700">বহু পাক + লোহা</text>
                  <text x="351" y="132" textAnchor="middle" fill="#6ee7b7" fontSize="10">উচ্চ ভোল্টেজ ✓</text>
                </g>
              )}

              {activeStep === 3 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#a7f3d0" fontSize="11.2" fontWeight="700">
                    বাস্তব বিদ্যুৎকেন্দ্র (অল্টারনেটর): কুণ্ডলী স্থির, চুম্বক ঘোরে!
                  </text>
                  {/* Outer stationary stator ring */}
                  <circle cx="235" cy="116" r="66" fill="#1e293b" stroke="#f59e0b" strokeWidth="8" />
                  <text x="235" y="46" textAnchor="middle" fill="#fde047" fontSize="9.4" fontWeight="700">
                    স্থির তামার কুণ্ডলী (Stator) — ব্রাশ লাগে না!
                  </text>
                  {/* Rotating inner magnet */}
                  <rect x="193" y="100" width="42" height="32" rx="4" fill="#e11d48" />
                  <rect x="235" y="100" width="42" height="32" rx="4" fill="#2563eb" />
                  <text x="214" y="121" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">N</text>
                  <text x="256" y="121" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">S</text>
                  <text x="235" y="204" textAnchor="middle" fill="#86efac" fontSize="9.8" fontWeight="700">
                    স্থির তার দিয়ে নিরাপদে মেগাওয়াট বিদ্যুৎ গ্রিডে পাঠানো যায় ✓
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
