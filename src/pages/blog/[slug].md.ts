import type { APIRoute, GetStaticPaths, MarkdownInstance } from "astro";
import { buildMarkdownVersion, hasMarkdownVersion } from "../../lib/markdownVersion";
import type { ArticleFrontmatter } from "../../lib/types";

export const prerender = true;

const articleModules = import.meta.glob<MarkdownInstance<ArticleFrontmatter>>("/src/pages/blog/*.md");

// Serves /blog/<slug>.md, the Markdown version of each article (llms.txt v2).
export const getStaticPaths = (async () => {
  const entries = await Promise.all(
    Object.entries(articleModules).map(async ([file, load]) => {
      const article = await load();
      const slug = file.split("/").pop()!.replace(/\.md$/, "");
      return { slug, article };
    }),
  );

  return entries
    .filter(({ article }) => hasMarkdownVersion(article.frontmatter))
    .map(({ slug, article }) => ({
      params: { slug },
      props: { markdown: buildMarkdownVersion(article.frontmatter, slug, article.rawContent()) },
    }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(props.markdown as string, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
