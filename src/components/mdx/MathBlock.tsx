import katex from "katex";
import { cn } from "@/lib/utils";

interface MathBlockProps {
  math: string;
  display?: boolean;
  label?: string;
  caption?: string;
  className?: string;
}

/**
 * Server-rendered KaTeX block for explicit equations, proofs, and annotated formulas inside MDX.
 */
export function MathBlock({
  math,
  display = true,
  label,
  caption,
  className,
}: MathBlockProps) {
  const html = katex.renderToString(math, {
    displayMode: display,
    throwOnError: false,
    strict: false,
  });

  if (!display) {
    return (
      <span
        className={cn("inline-block align-middle", className)}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <figure
      className={cn(
        "my-5 max-w-full overflow-hidden rounded-xl border border-border bg-surface px-3 py-3 shadow-xs sm:my-6 sm:px-5 sm:py-4",
        className
      )}
    >
      <div className="flex items-center justify-between gap-4 overflow-x-auto">
        <div
          className="min-w-0 flex-1 text-center"
          dangerouslySetInnerHTML={{ __html: html }}
        />
        {label ? (
          <span className="shrink-0 font-mono text-xs text-subtle">
            ({label})
          </span>
        ) : null}
      </div>
      {caption ? (
        <figcaption className="mt-2 border-t border-border/70 pt-2 text-center text-xs text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
