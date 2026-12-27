import { useEffect } from "react";
import { site } from "@/content/site";

interface PageMeta {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

const siteUrl =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, "") ||
  "https://erp.iepsolutions.in";

function normalizeCanonicalUrl(path: string): string {
  const cleanPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  return `${siteUrl}${cleanPath}`;
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  const existing = document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]');
  if (existing.length > 1) {
    for (let i = 1; i < existing.length; i += 1) {
      existing[i].remove();
    }
  }
  let el = existing[0];
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function usePageMeta({ title, description, path, noIndex = false }: PageMeta) {
  useEffect(() => {
    const fullTitle = title.includes(site.name)
      ? title
      : `${title} | ${site.name}`;
    document.title = fullTitle;

    upsertMeta("name", "description", description);
    upsertMeta("property", "og:site_name", "IEP Schools");
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", "website");
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "robots", noIndex ? "noindex, nofollow" : "index, follow");

    if (siteUrl) {
      const url = normalizeCanonicalUrl(path);
      upsertMeta("property", "og:url", url);
      upsertCanonical(url);
    }

    return () => {
      upsertMeta("name", "robots", "index, follow");
    };
  }, [title, description, path, noIndex]);
}

/** JSON-LD collected while prerendering; drained per page by entry-server.tsx. */
export const prerenderedSchemas = new Set<string>();

export function useStructuredData(data: Record<string, unknown> | null) {
  if (import.meta.env.SSR && data) prerenderedSchemas.add(JSON.stringify(data));

  useEffect(() => {
    // The live page now owns its structured data; drop the prerendered copy.
    document.head
      .querySelectorAll("script[data-prerendered-schema]")
      .forEach((node) => node.remove());
    if (!data) return;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(data);
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [data]);
}
