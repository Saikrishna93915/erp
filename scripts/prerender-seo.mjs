import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT_DIR, "dist");
const SEO_DIR = path.join(DIST_DIR, "_seo");
const SEO_CONFIG_PATH = path.join(ROOT_DIR, "src", "content", "seoRoutes.json");

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function replaceTag(html, regex, replacement, label) {
  if (!regex.test(html)) {
    throw new Error(`prerender-seo: Could not locate ${label} in dist/index.html`);
  }
  return html.replace(regex, replacement);
}

function buildPreRenderBody(route, navLinks) {
  const navHtml = navLinks
    .map((item) => `<a href="${escapeHtml(item.path)}">${escapeHtml(item.label)}</a>`)
    .join(" · ");

  return [
    `<div id="root"><main style="max-width:960px;margin:0 auto;padding:48px 24px;font-family:'Plus Jakarta Sans',system-ui,sans-serif;color:#0f172a">`,
    `<h1>${escapeHtml(route.h1)}</h1>`,
    `<p>${escapeHtml(route.description)}</p>`,
    `<nav aria-label="Primary">${navHtml}</nav>`,
    `</main></div>`,
  ].join("");
}

function applyRouteSeo(baseHtml, route, siteUrl, navLinks) {
  const canonicalPath = route.canonicalPath === "/" ? "/" : `/${route.canonicalPath.replace(/^\/+|\/+$/g, "")}`;
  const canonicalUrl = `${siteUrl}${canonicalPath}`;
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);
  const safeUrl = escapeHtml(canonicalUrl);

  let html = baseHtml;
  html = replaceTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`, "<title>");
  html = replaceTag(
    html,
    /<meta\s+name=["']description["'][\s\S]*?\/>/i,
    `<meta name="description" content="${safeDesc}" />`,
    'meta[name="description"]',
  );
  html = replaceTag(
    html,
    /<meta\s+property=["']og:title["'][\s\S]*?\/>/i,
    `<meta property="og:title" content="${safeTitle}" />`,
    'meta[property="og:title"]',
  );
  html = replaceTag(
    html,
    /<meta\s+property=["']og:description["'][\s\S]*?\/>/i,
    `<meta property="og:description" content="${safeDesc}" />`,
    'meta[property="og:description"]',
  );
  html = replaceTag(
    html,
    /<meta\s+property=["']og:url["'][\s\S]*?\/>/i,
    `<meta property="og:url" content="${safeUrl}" />`,
    'meta[property="og:url"]',
  );
  html = replaceTag(
    html,
    /<meta\s+name=["']twitter:title["'][\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`,
    'meta[name="twitter:title"]',
  );
  html = replaceTag(
    html,
    /<meta\s+name=["']twitter:description["'][\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`,
    'meta[name="twitter:description"]',
  );
  html = replaceTag(
    html,
    /<link\s+rel=["']canonical["'][\s\S]*?\/>/i,
    `<link rel="canonical" href="${safeUrl}" />`,
    'link[rel="canonical"]',
  );
  html = replaceTag(
    html,
    /<div\s+id=["']root["']><\/div>/i,
    buildPreRenderBody(route, navLinks),
    '<div id="root"></div>',
  );

  return html;
}

function main() {
  const indexHtmlPath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Missing built HTML at ${indexHtmlPath}. Run vite build first.`);
  }

  const config = JSON.parse(fs.readFileSync(SEO_CONFIG_PATH, "utf8"));
  const siteUrl = String(config.siteUrl || "https://erp.iepsolutions.in").replace(/\/$/, "");
  const routes = Array.isArray(config.routes) ? config.routes : [];
  const baseHtml = fs.readFileSync(indexHtmlPath, "utf8");

  const navLinks = routes
    .filter((r) => r.inSitemap)
    .map((r) => ({ path: r.path, label: r.h1 }));

  fs.mkdirSync(SEO_DIR, { recursive: true });

  let count = 0;
  for (const route of routes) {
    const outHtml = applyRouteSeo(baseHtml, route, siteUrl, navLinks);
    if (route.path === "/") {
      fs.writeFileSync(indexHtmlPath, outHtml, "utf8");
    } else {
      const targetPath = path.join(SEO_DIR, `${route.slug}.html`);
      fs.writeFileSync(targetPath, outHtml, "utf8");
    }
    count += 1;
  }

  console.log(`✅ [prerender-seo] Generated static SEO HTML shells for ${count} routes.`);
}

main();
