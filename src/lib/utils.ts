import { siteConfig } from "@/config/site";

/**
 * Joins truthy class name strings into a single space-delimited class list.
 */
export function cn(
  ...inputs: Array<string | number | boolean | null | undefined>
): string {
  return inputs
    .filter((value) => typeof value === "string" && value.trim().length > 0)
    .join(" ");
}

/**
 * Formats an ISO date string (YYYY-MM-DD) into a readable Bangla editorial date.
 */
export function formatDate(dateString: string): string {
  const parsed = new Date(`${dateString}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return dateString;
  }

  return new Intl.DateTimeFormat("bn-BD", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

/**
 * Converts Latin digits to Bangla digits for UI counters and badges.
 */
export function toBanglaDigits(value: number | string): string {
  const digits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(value).replace(/\d/g, (d) => digits[Number(d)] ?? d);
}

/**
 * Converts a label into a URL-safe ASCII kebab-case slug.
 */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/['’"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Converts a slug into a readable title-cased label.
 */
export function deslugify(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

/**
 * Estimates reading time in minutes at ~190 words per minute, accounting for math & labs.
 */
export function calculateReadingTime(content: string): {
  minutes: number;
  words: number;
  label: string;
} {
  const cleaned = content
    .replace(/```[\s\S]*?```/g, " codeblock ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " equation ")
    .replace(/\$[^$\n]+\$/g, " expr ");

  const words = cleaned.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 190));

  return {
    minutes,
    words,
    label: `${toBanglaDigits(minutes)} মিনিট পাঠ`,
  };
}

/**
 * Resolves a site-relative path to a canonical absolute URL.
 */
export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url.replace(/\/$/, "")}${normalized}`;
}
