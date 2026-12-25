import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import GithubSlugger from "github-slugger";
import matter from "gray-matter";
import { z } from "zod";
import { siteConfig } from "@/config/site";
import { calculateReadingTime, deslugify, slugify } from "@/lib/utils";

const BLOG_CONTENT_DIR = path.join(process.cwd(), "src", "content", "blog");

const FrontmatterSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.string().min(1),
  updated: z.string().optional(),
  slug: z.string().min(1).optional(),
  category: z.string().min(1).optional(),
  level: z.enum(["SSC", "HSC", "SSC ও HSC"]).default("SSC ও HSC"),
  chapter: z.string().optional(),
  order: z.number().int().nonnegative().optional(),
  tags: z.array(z.string()).default([]),
  image: z.string().optional(),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  math: z.boolean().default(false),
  interactive: z.boolean().default(false),
});

const TrackMetaSchema = z.object({
  title: z.string().min(1),
  description: z.string().default(""),
  order: z.number().int().nonnegative().default(999),
});

export type PostFrontmatter = z.infer<typeof FrontmatterSchema>;

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface PostSummary extends Omit<PostFrontmatter, "slug" | "category"> {
  slug: string;
  filePath: string;
  order: number;
  categorySlug: string;
  categoryName: string;
  categoryAccent: string;
  trackSlug: string | null;
  trackTitle: string | null;
  trackDescription: string | null;
  trackOrder: number;
  readingTime: string;
  readingMinutes: number;
  wordCount: number;
  headings: TocHeading[];
}

export interface Post extends PostSummary {
  content: string;
}

export interface TrackGroup {
  slug: string;
  title: string;
  description: string;
  order: number;
  categorySlug: string;
  categoryName: string;
  posts: PostSummary[];
}

export interface TrackContext {
  track: TrackGroup | null;
  indexInTrack: number;
  totalInTrack: number;
  prevPost: PostSummary | null;
  nextPost: PostSummary | null;
}

export interface SidebarPost {
  slug: string;
  title: string;
  order: number;
  level: PostSummary["level"];
  interactive: boolean;
}

export interface SidebarTrack {
  slug: string;
  title: string;
  order: number;
  posts: SidebarPost[];
}

export interface SidebarSubject {
  slug: string;
  name: string;
  englishName: string;
  accent: string;
  count: number;
  tracks: SidebarTrack[];
}

function parseLeadingNumber(segment: string): {
  num: number | null;
  clean: string;
} {
  const match = /^(\d+)-(.+)$/.exec(segment);
  if (!match) {
    return { num: null, clean: segment };
  }
  return {
    num: parseInt(match[1], 10),
    clean: match[2],
  };
}

/**
 * Extracts h2 and h3 markdown headings while ignoring fenced code blocks,
 * producing stable anchor IDs matching rehype-slug conventions.
 */
export function extractHeadings(markdown: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const slugger = new GithubSlugger();
  const lines = markdown.split(/\r?\n/);
  let inCodeBlock = false;

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = /^(#{2,3})\s+(.+?)\s*#*$/.exec(line);
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const rawText = match[2]
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .trim();

    if (!rawText) continue;

    const id = slugger.slug(rawText);

    headings.push({ id, text: rawText, level });
  }

  return headings;
}

function resolveCategoryMeta(categorySlug: string): {
  name: string;
  accent: string;
} {
  const known =
    siteConfig.categories[categorySlug as keyof typeof siteConfig.categories];
  return known
    ? { name: known.name, accent: known.accent }
    : { name: deslugify(categorySlug), accent: "#2563eb" };
}

function readTrackMeta(trackDir: string, folderName: string) {
  const parsedFolder = parseLeadingNumber(folderName);
  const trackJsonPath = path.join(trackDir, "_track.json");

  if (fs.existsSync(trackJsonPath)) {
    const rawJson = JSON.parse(fs.readFileSync(trackJsonPath, "utf-8"));
    const meta = TrackMetaSchema.parse(rawJson);
    return {
      slug: slugify(parsedFolder.clean),
      title: meta.title,
      description: meta.description,
      order: meta.order ?? parsedFolder.num ?? 999,
    };
  }

  return {
    slug: slugify(parsedFolder.clean),
    title: deslugify(parsedFolder.clean),
    description: "",
    order: parsedFolder.num ?? 999,
  };
}

function collectMdxFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];

  const results: string[] = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectMdxFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".mdx")) {
      results.push(fullPath);
    }
  }

  return results;
}

function parsePostAtPath(fullPath: string): Post | null {
  const relativePath = path.relative(BLOG_CONTENT_DIR, fullPath);
  const segments = relativePath.split(path.sep);
  const fileName = segments[segments.length - 1];
  const baseName = fileName.replace(/\.mdx$/, "");
  const parsedFile = parseLeadingNumber(baseName);

  const raw = fs.readFileSync(fullPath, "utf-8");
  const { data, content } = matter(raw);
  const result = FrontmatterSchema.safeParse(data);

  if (!result.success) {
    console.warn(
      `[posts] Skipping "${relativePath}" due to invalid/missing frontmatter.`
    );
    return null;
  }

  const parsed = result.data;

  if (!parsed.published) {
    return null;
  }

  // Infer category from top-level folder when nested: <category>/<track>/<file>.mdx
  const topFolder = segments.length >= 2 ? segments[0] : "physics";
  const categorySlug = slugify(parsed.category ?? topFolder) || topFolder;
  const categoryMeta = resolveCategoryMeta(categorySlug);

  // Infer track from immediate parent folder when nested: <category>/.../<track>/<file>.mdx
  let trackSlug: string | null = null;
  let trackTitle: string | null = null;
  let trackDescription: string | null = null;
  let trackOrder = 999;

  if (segments.length >= 3) {
    const trackFolder = segments[segments.length - 2];
    const trackDir = path.dirname(fullPath);
    const trackMeta = readTrackMeta(trackDir, trackFolder);
    trackSlug = trackMeta.slug;
    trackTitle = trackMeta.title;
    trackDescription = trackMeta.description;
    trackOrder = trackMeta.order;
  }

  const slug = slugify(parsed.slug ?? parsedFile.clean);
  const order = parsed.order ?? parsedFile.num ?? 9999;
  const reading = calculateReadingTime(content);
  const headings = extractHeadings(content);

  return {
    title: parsed.title,
    description: parsed.description,
    date: parsed.date,
    updated: parsed.updated,
    level: parsed.level,
    chapter: parsed.chapter,
    tags: parsed.tags,
    image: parsed.image,
    featured: parsed.featured,
    published: parsed.published,
    math: parsed.math,
    interactive: parsed.interactive,
    slug,
    filePath: relativePath.replace(/\\/g, "/"),
    order,
    categorySlug,
    categoryName: categoryMeta.name,
    categoryAccent: categoryMeta.accent,
    trackSlug,
    trackTitle,
    trackDescription,
    trackOrder,
    readingTime: reading.label,
    readingMinutes: reading.minutes,
    wordCount: reading.words,
    headings,
    content,
  };
}

const loadAllPostsWithContent = cache((): Post[] => {
  const files = collectMdxFiles(BLOG_CONTENT_DIR);
  const posts: Post[] = [];
  const seenSlugs = new Map<string, string>();

  for (const filePath of files) {
    const post = parsePostAtPath(filePath);
    if (!post) continue;

    const existing = seenSlugs.get(post.slug);
    if (existing) {
      throw new Error(
        `Duplicate blog post slug "${post.slug}" found in "${post.filePath}" and "${existing}". Slugs must be globally unique.`
      );
    }

    seenSlugs.set(post.slug, post.filePath);
    posts.push(post);
  }

  return posts;
});

function toSummary(post: Post): PostSummary {
  const { content: _content, ...summary } = post;
  void _content;
  return summary;
}

/**
 * Returns all published blog posts sorted newest-first (for chronological feeds & RSS).
 */
export const getAllPosts = cache((): PostSummary[] => {
  return loadAllPostsWithContent()
    .map(toSummary)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
});

/**
 * Returns a single published blog post including raw MDX source, or null if missing.
 */
export const getPostBySlug = cache((slug: string): Post | null => {
  const normalized = slugify(slug);
  return (
    loadAllPostsWithContent().find((post) => post.slug === normalized) ?? null
  );
});

/**
 * Returns all published posts in a category ordered by track order -> lesson order -> date.
 */
export const getPostsByCategory = cache((categorySlug: string): PostSummary[] => {
  const normalized = slugify(categorySlug);
  return loadAllPostsWithContent()
    .filter((post) => post.categorySlug === normalized)
    .map(toSummary)
    .sort((a, b) => {
      if (a.trackOrder !== b.trackOrder) return a.trackOrder - b.trackOrder;
      if (a.order !== b.order) return a.order - b.order;
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    });
});

/**
 * Groups posts in a category into ordered curriculum tracks.
 */
export const getTracksByCategory = cache((categorySlug: string): TrackGroup[] => {
  const posts = getPostsByCategory(categorySlug);
  const map = new Map<string, TrackGroup>();

  for (const post of posts) {
    const slug = post.trackSlug ?? "standalone";
    const existing = map.get(slug);
    if (existing) {
      existing.posts.push(post);
    } else {
      map.set(slug, {
        slug,
        title: post.trackTitle ?? "একক পাঠ",
        description: post.trackDescription ?? "",
        order: post.trackOrder,
        categorySlug: post.categorySlug,
        categoryName: post.categoryName,
        posts: [post],
      });
    }
  }

  return Array.from(map.values()).sort((a, b) => a.order - b.order);
});

/**
 * Returns all curriculum tracks across every category.
 */
export const getAllTracks = cache((): TrackGroup[] => {
  const categories = getAllCategories();
  return categories.flatMap((cat) => getTracksByCategory(cat.slug));
});

/**
 * Resolves the sequential reading context (syllabus + previous/next lesson) for a post.
 */
export const getTrackContext = cache((post: PostSummary): TrackContext => {
  const categoryTracks = getTracksByCategory(post.categorySlug);
  const trackKey = post.trackSlug ?? "standalone";
  const trackIndex = categoryTracks.findIndex((t) => t.slug === trackKey);
  const track = trackIndex >= 0 ? categoryTracks[trackIndex] : null;

  if (!track) {
    return {
      track: null,
      indexInTrack: 0,
      totalInTrack: 0,
      prevPost: null,
      nextPost: null,
    };
  }

  const indexInTrack = track.posts.findIndex((p) => p.slug === post.slug);
  const prevInTrack = indexInTrack > 0 ? track.posts[indexInTrack - 1] : null;
  const nextInTrack =
    indexInTrack >= 0 && indexInTrack < track.posts.length - 1
      ? track.posts[indexInTrack + 1]
      : null;

  // Cross track boundaries cleanly within the same category
  const prevFromPriorTrack =
    !prevInTrack && trackIndex > 0
      ? categoryTracks[trackIndex - 1].posts.at(-1) ?? null
      : null;
  const nextFromFollowingTrack =
    !nextInTrack && trackIndex < categoryTracks.length - 1
      ? categoryTracks[trackIndex + 1].posts[0] ?? null
      : null;

  return {
    track,
    indexInTrack,
    totalInTrack: track.posts.length,
    prevPost: prevInTrack ?? prevFromPriorTrack,
    nextPost: nextInTrack ?? nextFromFollowingTrack,
  };
});

/**
 * Returns all configured categories plus any custom categories with published posts, with counts.
 */
export const getAllCategories = cache(() => {
  const counts = new Map<
    string,
    {
      slug: string;
      name: string;
      englishName: string;
      count: number;
      description: string;
      accent: string;
      levels: string;
    }
  >();

  for (const meta of Object.values(siteConfig.categories)) {
    counts.set(meta.slug, {
      slug: meta.slug,
      name: meta.name,
      englishName: meta.englishName,
      count: 0,
      description: meta.description,
      accent: meta.accent,
      levels: meta.levels,
    });
  }

  for (const post of getAllPosts()) {
    const existing = counts.get(post.categorySlug);
    if (existing) {
      existing.count += 1;
    } else {
      counts.set(post.categorySlug, {
        slug: post.categorySlug,
        name: post.categoryName,
        englishName: deslugify(post.categorySlug),
        count: 1,
        description: `${post.categoryName} বিষয়ের অ্যানিমেটেড পাঠ ও ইন্টারেক্টিভ সিমুলেশন।`,
        accent: post.categoryAccent,
        levels: "SSC ও HSC",
      });
    }
  }

  return Array.from(counts.values());
});

/**
 * Returns a lightweight subject -> chapter -> post navigation tree for the blog sidebar.
 */
export const getNavigationTree = cache((): SidebarSubject[] => {
  const categories = getAllCategories();

  return categories.map((cat) => {
    const tracks = getTracksByCategory(cat.slug)
      .slice()
      .sort((a, b) => {
        if (a.order !== b.order) return a.order - b.order;
        return a.slug.localeCompare(b.slug);
      })
      .map((track) => ({
        slug: track.slug,
        title: track.title,
        order: track.order,
        posts: track.posts.map((post) => ({
          slug: post.slug,
          title: post.title,
          order: post.order,
          level: post.level,
          interactive: post.interactive,
        })),
      }));

    return {
      slug: cat.slug,
      name: cat.name,
      englishName: cat.englishName,
      accent: cat.accent,
      count: cat.count,
      tracks,
    };
  });
});
