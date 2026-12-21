import { loadArticles } from "./contentLoaders";
import { hasMarkdownVersion, markdownVersionPath } from "./markdownVersion";
import type { ArticleFrontmatter } from "./types";
import { GLOBAL } from "./variables";

const SITE_URL = GLOBAL.rootUrl.replace(/\/$/, "");

const cleanText = (value: string | undefined) =>
  (value ?? "Sin descripción disponible.")
    .replace(/\s+/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/([\\[\]])/g, "\\$1")
    .trim();

// llms.txt v2.1: site links are relative and resolve against the `Base URL:` line.
const relativeUrl = (path: string) =>
  new URL(path, `${SITE_URL}/`).pathname.replace(/^\//, "").replace(/\(/g, "%28").replace(/\)/g, "%29") || "./";

// Articles link to their Markdown version (llms.txt v2), served at `<page>.md`.
const articleLine = (article: ArticleFrontmatter) =>
  `- [${cleanText(article.title)}](${relativeUrl(markdownVersionPath(article.filename))}): ${cleanText(article.description)}`;

const articleSection = (title: string, summary: string, articles: ArticleFrontmatter[]) => {
  if (articles.length === 0) return "";
  return [`## ${title}`, "", summary, "", ...articles.map(articleLine), ""].join("\n");
};

export async function generateLlmsTxt() {
  const articles = (await loadArticles()).filter(
    (article) => hasMarkdownVersion(article) && article.title && article.filename,
  );

  const spanishEditorial = articles.filter(
    (article) => article.lang !== "en" && article.source !== "agentic",
  );
  const englishEditorial = articles.filter(
    (article) => article.lang === "en" && article.source !== "agentic",
  );
  const agenticEntries = articles.filter((article) => article.source === "agentic");

  const navigation = [
    "## Navegación principal",
    "",
    "Páginas HTML del sitio, útiles para entender su estructura.",
    "",
    `- [Inicio](${relativeUrl("/")}): Perfil profesional y contenido destacado.`,
    `- [Blog](${relativeUrl("/blog")}): Índice web de artículos en español.`,
    `- [Blog en inglés](${relativeUrl("/en/blog")}): Índice web de artículos en inglés.`,
    `- [Proyectos](${relativeUrl("/projects")}): Proyectos de software e inteligencia artificial.`,
    `- [Acerca de](${relativeUrl("/about")}): Información sobre el autor.`,
    `- [Sitemap](${relativeUrl("/sitemap-index.xml")}): Mapa XML generado durante el build.`,
  ].join("\n");

  return [
    "# Jaime Hernández — Blog de ingeniería de software e inteligencia artificial",
    "> Artículos técnicos en español e inglés sobre agentes de IA, LLM, RAG, backend, microservicios, cloud y arquitectura de software.",
    `Base URL: ${SITE_URL}/`,
    "Autor: Jaime Hernández (devjaime), ingeniero de software en Chile. Cada artículo enlaza a su versión en Markdown; la página HTML canónica está en la misma URL sin la extensión `.md`.",
    navigation,
    articleSection(
      "Artículos editoriales en español",
      "Artículos escritos y revisados por el autor, del más reciente al más antiguo.",
      spanishEditorial,
    ),
    articleSection(
      "Editorial articles in English",
      "Articles written and reviewed by the author, newest first.",
      englishEditorial,
    ),
    articleSection(
      "Contenido automatizado y reportes",
      "Notas breves y reportes generados de forma automatizada, separados del contenido editorial.",
      agenticEntries,
    ),
  ]
    .filter(Boolean)
    .join("\n\n")
    .replace(/\n{3,}/g, "\n\n")
    .trimEnd()
    .concat("\n");
}

export const llmsTextResponse = async () =>
  new Response(await generateLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
