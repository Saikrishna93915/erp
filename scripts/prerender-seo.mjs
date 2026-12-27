import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT_DIR, "dist");
const SEO_DIR = path.join(DIST_DIR, "_seo");
const SSR_DIR = path.join(ROOT_DIR, "node_modules", ".prerender");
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

function applyRouteSeo(baseHtml, route, siteUrl, rendered) {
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
    () => `<div id="root" data-prerendered="${escapeHtml(route.path)}">${rendered.html}</div>`,
    '<div id="root"></div>',
  );

  const schemas = rendered.schemas
    .map(
      (json) =>
        `<script type="application/ld+json" data-prerendered-schema>${json.replace(/</g, "\\u003c")}</script>`,
    )
    .join("");
  return html.replace("</head>", () => `${schemas}</head>`);
}

async function main() {
  const indexHtmlPath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Missing built HTML at ${indexHtmlPath}. Run vite build first.`);
  }

  const config = JSON.parse(fs.readFileSync(SEO_CONFIG_PATH, "utf8"));
  const siteUrl = String(config.siteUrl || "https://erp.iepsolutions.in").replace(/\/$/, "");
  const routes = Array.isArray(config.routes) ? config.routes : [];
  const baseHtml = fs.readFileSync(indexHtmlPath, "utf8");

  const { render } = await import(pathToFileURL(path.join(SSR_DIR, "entry-server.js")).href);

  fs.mkdirSync(SEO_DIR, { recursive: true });

  let count = 0;
  for (const route of routes) {
    const rendered = await render(route.path);
    if (!rendered.html.includes("<h1")) {
      throw new Error(`prerender-seo: ${route.path} rendered without an <h1>`);
    }
    const outHtml = applyRouteSeo(baseHtml, route, siteUrl, rendered);
    if (route.path === "/") {
      fs.writeFileSync(indexHtmlPath, outHtml, "utf8");
    } else {
      const targetPath = path.join(SEO_DIR, `${route.slug}.html`);
      fs.writeFileSync(targetPath, outHtml, "utf8");
    }
    count += 1;
  }

  const notFoundRoute = {
    path: "/404",
    canonicalPath: "/",
    title: "Page not found | IEP Schools",
    description: "The page you requested could not be found.",
  };
  const notFoundHtml = applyRouteSeo(baseHtml, notFoundRoute, siteUrl, await render("/404"))
    .replace(/<link rel="canonical"[^>]*>/, "")
    .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow" />');
  fs.writeFileSync(path.join(SEO_DIR, "_not-found.html"), notFoundHtml, "utf8");

  console.log(`✅ [prerender-seo] Prerendered ${count} routes and the 404 page.`);
}

await main();
