"use client";

import { useRef, useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeBlockProps extends React.HTMLAttributes<HTMLPreElement> {
  "data-language"?: string;
  "data-theme"?: string;
  rawCode?: string;
  title?: string;
}

export function CodeBlock({
  children,
  className,
  title,
  rawCode,
  ...props
}: CodeBlockProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const language = props["data-language"] ?? "";

  async function handleCopy() {
    const text = rawCode ?? preRef.current?.innerText ?? "";
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard write may be blocked in insecure contexts
    }
  }

  return (
    <div className="group relative my-6 overflow-hidden rounded-xl border border-border bg-[var(--code-bg)] shadow-xs">
      <div className="flex items-center justify-between border-b border-border/80 bg-surface-muted/70 px-4 py-2 text-xs text-muted">
        <div className="flex items-center gap-2 font-mono">
          <Terminal className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
          <span>{title || language || "code"}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="কোড কপি করুন"
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2 py-1 font-mono text-[11px] text-muted transition-colors hover:border-border-strong hover:text-foreground"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
              <span>কপি হয়েছে</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" aria-hidden="true" />
              <span>কপি</span>
            </>
          )}
        </button>
      </div>
      <pre
        ref={preRef}
        className={cn("overflow-x-auto py-3.5 text-[13.5px] leading-relaxed", className)}
        {...props}
      >
        {children}
      </pre>
    </div>
  );
}
