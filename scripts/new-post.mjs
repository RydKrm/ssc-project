#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token.startsWith("--")) {
      const key = token.slice(2);
      const next = argv[i + 1];
      if (next && !next.startsWith("--")) {
        args[key] = next;
        i += 1;
      } else {
        args[key] = "true";
      }
    }
  }
  return args;
}

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/['’"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function titleCase(slug) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function collectSlugs(dir, seen = new Set()) {
  if (!fs.existsSync(dir)) return seen;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectSlugs(full, seen);
    } else if (entry.isFile() && entry.name.endsWith(".mdx")) {
      const clean = entry.name.replace(/\.mdx$/, "").replace(/^\d+-/, "");
      seen.add(slugify(clean));
    }
  }
  return seen;
}

const args = parseArgs(process.argv.slice(2));
const category = slugify(args.category || "physics");
const track = args.track || "01-mechanics";
const title = args.title;
const level = args.level || "HSC";
const postSlug = slugify(args.slug || title || "");

if (!title || !postSlug) {
  console.error(
    'Usage: npm run new-post -- --category physics --track 01-mechanics --level HSC --slug projectile-motion --title "পাঠের শিরোনাম"'
  );
  process.exit(1);
}

const blogRoot = path.join(process.cwd(), "src", "content", "blog");
const trackDir = path.join(blogRoot, category, track);
fs.mkdirSync(trackDir, { recursive: true });

// Ensure _track.json exists
const trackJsonPath = path.join(trackDir, "_track.json");
if (!fs.existsSync(trackJsonPath)) {
  const match = /^(\d+)-(.+)$/.exec(track);
  const trackOrder = match ? parseInt(match[1], 10) : 99;
  const trackName = titleCase(match ? match[2] : track);
  fs.writeFileSync(
    trackJsonPath,
    JSON.stringify(
      {
        title: trackName,
        description: `${trackName} ট্র্যাকের ধারাবাহিক পাঠ।`,
        order: trackOrder,
      },
      null,
      2
    ) + "\n",
    "utf-8"
  );
}

const existingSlugs = collectSlugs(blogRoot);
if (existingSlugs.has(postSlug)) {
  console.error(`Error: slug "${postSlug}" already exists under src/content/blog.`);
  process.exit(1);
}

const existingNumbers = fs
  .readdirSync(trackDir)
  .map((name) => /^(\d+)-/.exec(name))
  .filter(Boolean)
  .map((m) => parseInt(m[1], 10));
const nextNum =
  existingNumbers.length > 0 ? Math.max(...existingNumbers) + 1 : 1;
const prefix = String(nextNum).padStart(3, "0");

const today = new Date().toISOString().slice(0, 10);
const filePath = path.join(trackDir, `${prefix}-${postSlug}.mdx`);

const template = `---
title: "${title.replace(/"/g, '\\"')}"
description: "${title.replace(/"/g, '\\"')} — অ্যানিমেশন ও সিমুলেশনের মাধ্যমে সহজ ব্যাখ্যা।"
date: "${today}"
category: "${category}"
level: "${level}"
chapter: "অধ্যায় ১"
tags: ["${category}", "${level.toLowerCase()}"]
featured: false
published: true
math: true
interactive: true
---

এখানে পাঠের মূল আলোচনা লিখুন...
`;

fs.writeFileSync(filePath, template, "utf-8");
console.log(`Created ${path.relative(process.cwd(), filePath)}`);
console.log(`URL: /blog/${postSlug}`);
