import { cacheLife } from "next/cache";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { getSingletonHighlighter } from "shiki";
import { mdxComponents } from "@/components/mdx/MDXComponents";

const getSharedHighlighter: NonNullable<PrettyCodeOptions["getHighlighter"]> = (
  options
) => getSingletonHighlighter(options);

/**
 * Compiles raw MDX source into cached React Server Component output with
 * GFM, KaTeX math, singleton Shiki highlighting, and interactive simulations.
 */
export async function renderPostMDX(source: string) {
  "use cache";
  cacheLife("max");

  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      parseFrontmatter: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm, remarkMath],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypeAutolinkHeadings,
            {
              behavior: "wrap",
              properties: {
                className: ["heading-anchor"],
              },
            },
          ],
          [
            rehypePrettyCode,
            {
              theme: {
                light: "github-light",
                dark: "github-dark-dimmed",
              },
              keepBackground: false,
              getHighlighter: getSharedHighlighter,
            } satisfies PrettyCodeOptions,
          ],
          rehypeKatex,
        ],
      },
    },
  });

  return content;
}
