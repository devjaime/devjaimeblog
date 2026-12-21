import type { ArticleFrontmatter } from "./types";
import { GLOBAL } from "./variables";

const SITE_URL = GLOBAL.rootUrl.replace(/\/$/, "");

const singleLine = (value: string | undefined) => (value ?? "").replace(/\s+/g, " ").trim();

/** Drafts are not listed in llms.txt, so they get no Markdown version either. */
export const hasMarkdownVersion = (frontmatter: Pick<ArticleFrontmatter, "draft" | "reviewStatus">) =>
  frontmatter.draft !== true && frontmatter.reviewStatus !== "draft";

/** Path of the Markdown version of an article page, per llms.txt v2 (`page.md`). */
export const markdownVersionPath = (pagePath: string) => `${pagePath.replace(/\/$/, "")}.md`;

/**
 * Builds the LLM-friendly Markdown version of an article: a small header with
 * the title, summary and canonical URL, followed by the original Markdown body.
 */
export const buildMarkdownVersion = (frontmatter: ArticleFrontmatter, slug: string, body: string) => {
  const isEnglish = frontmatter.lang === "en";
  const canonicalUrl = `${SITE_URL}/blog/${slug}`;
  const title = singleLine(frontmatter.title);
  const description = singleLine(frontmatter.description);
  const published = singleLine(frontmatter.timestamp ?? frontmatter.publishDate);

  const header = [
    `# ${title}`,
    description && `> ${description}`,
    [
      `${isEnglish ? "Canonical URL" : "URL canónica"}: ${canonicalUrl}`,
      published && `${isEnglish ? "Published" : "Publicado"}: ${published}`,
      `${isEnglish ? "Author" : "Autor"}: Jaime Hernández`,
    ]
      .filter(Boolean)
      .join("\n"),
  ].filter(Boolean);

  return [...header, body.trim()].join("\n\n").concat("\n");
};
