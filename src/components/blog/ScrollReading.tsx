"use client";

import { useEffect, useRef } from "react";

interface ScrollReadingProps {
  children: React.ReactNode;
}

interface TokenEntry {
  el: HTMLElement;
  preserveColor: boolean;
  pos: number;
  lastBucket: number;
}

const PROSE_BLOCK_SELECTOR = "p, h2, h3, h4, ul, ol, blockquote, table";
const TRANSITION_BAND_PX = 160;
const BUCKET_STEPS = 24;

function unwrapScrollTokens(container: HTMLElement) {
  const parents = new Set<Node>();
  const spans = container.querySelectorAll<HTMLElement>("span[data-sr-word]");
  for (const span of spans) {
    const parent = span.parentNode;
    if (!parent) continue;
    parent.replaceChild(document.createTextNode(span.textContent ?? ""), span);
    parents.add(parent);
  }
  for (const parent of parents) {
    parent.normalize();
  }

  const atomicTokens = container.querySelectorAll<HTMLElement>("[data-sr-atomic]");
  for (const el of atomicTokens) {
    el.removeAttribute("data-sr-atomic");
    el.style.color = "";
  }
}

function collectTokens(container: HTMLElement): Array<{
  el: HTMLElement;
  preserveColor: boolean;
}> {
  const tokens: Array<{ el: HTMLElement; preserveColor: boolean }> = [];

  function walk(node: Node, insidePreservedColor: boolean) {
    if (node.nodeType === Node.TEXT_NODE) {
      const value = node.textContent ?? "";
      if (!value.trim()) return;

      const parent = node.parentElement;
      if (!parent || parent.hasAttribute("data-sr-word")) return;

      const fragment = document.createDocumentFragment();
      const parts = value.split(/(\s+)/);

      for (const part of parts) {
        if (!part) continue;
        if (/^\s+$/.test(part)) {
          fragment.appendChild(document.createTextNode(part));
        } else {
          const span = document.createElement("span");
          span.setAttribute("data-sr-word", "1");
          span.textContent = part;
          fragment.appendChild(span);
          tokens.push({ el: span, preserveColor: insidePreservedColor });
        }
      }

      parent.replaceChild(fragment, node);
      return;
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as HTMLElement;

    // Never mutate inside code blocks, SVGs, or interactive controls
    if (el.matches("svg, button, input, select, textarea, pre")) {
      return;
    }

    if (el.classList.contains("katex") || el.tagName === "CODE") {
      el.setAttribute("data-sr-atomic", "1");
      tokens.push({ el, preserveColor: el.tagName === "CODE" });
      return;
    }

    const preserve =
      insidePreservedColor ||
      (el.tagName === "A" && !el.classList.contains("heading-anchor"));

    const children = Array.from(el.childNodes);
    for (const child of children) {
      walk(child, preserve);
    }
  }

  for (const child of Array.from(container.childNodes)) {
    if (child.nodeType === Node.TEXT_NODE) {
      walk(child, false);
    } else if (
      child instanceof HTMLElement &&
      child.matches(PROSE_BLOCK_SELECTOR)
    ) {
      walk(child, false);
    }
  }

  return tokens;
}

export function ScrollReading({ children }: ScrollReadingProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const rawTokens = collectTokens(root);
    if (rawTokens.length === 0) return;

    const entries: TokenEntry[] = rawTokens.map((t) => ({
      el: t.el,
      preserveColor: t.preserveColor,
      pos: 0,
      lastBucket: -1,
    }));

    function measurePositions() {
      if (!root) return;
      const rootRect = root.getBoundingClientRect();
      const rootWidth = Math.max(1, rootRect.width);
      const scrollY = window.scrollY;
      const scrollX = window.scrollX;

      for (const entry of entries) {
        const rect = entry.el.getBoundingClientRect();
        const docY = rect.top + scrollY + rect.height / 2;
        const relX = Math.max(
          0,
          Math.min(
            1,
            (rect.left + scrollX - (rootRect.left + scrollX)) / rootWidth
          )
        );
        // Add a slight horizontal offset so words on the same line reveal left-to-right
        entry.pos = docY + relX * 26;
      }
    }

    function applyScrollColors() {
      const vh = window.innerHeight;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - vh
      );

      // Reading focal line sits near 54% of viewport height and eases down to 100% near page end
      const bottomBuffer = 280;
      const remaining = Math.max(0, maxScroll - scrollY);
      const endEase =
        remaining < bottomBuffer ? 1 - remaining / bottomBuffer : 0;
      const focusRatio = 0.54 + 0.46 * endEase;
      const focusY = scrollY + vh * focusRatio;

      for (const entry of entries) {
        const rawT = (focusY - entry.pos) / TRANSITION_BAND_PX;
        const t = rawT <= 0 ? 0 : rawT >= 1 ? 1 : rawT;
        const bucket = Math.round(t * BUCKET_STEPS);

        if (bucket === entry.lastBucket) continue;
        entry.lastBucket = bucket;

        const progress = bucket / BUCKET_STEPS;

        if (entry.preserveColor) {
          continue;
        }

        if (bucket === 0) {
          entry.el.style.color = "";
        } else if (bucket === BUCKET_STEPS) {
          entry.el.style.color = "var(--accent)";
        } else {
          const accentPct = Math.round(progress * 100);
          entry.el.style.color = `color-mix(in srgb, var(--accent) ${accentPct}%, var(--fg))`;
        }
      }
    }

    let rafId = 0;
    function scheduleUpdate() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        applyScrollColors();
      });
    }

    measurePositions();
    applyScrollColors();

    const resizeObserver = new ResizeObserver(() => {
      measurePositions();
      scheduleUpdate();
    });
    resizeObserver.observe(root);

    const settleTimer = window.setTimeout(() => {
      measurePositions();
      scheduleUpdate();
    }, 350);

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (cancelled) return;
        measurePositions();
        scheduleUpdate();
      });
    }

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      unwrapScrollTokens(root);
    };
  }, []);

  return (
    <div ref={rootRef} data-scroll-reading="active">
      {children}
    </div>
  );
}
