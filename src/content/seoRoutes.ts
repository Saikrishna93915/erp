import seoConfig from "./seoRoutes.json";

export interface SeoRouteMeta {
  key: string;
  path: string;
  slug: string;
  title: string;
  description: string;
  h1: string;
  canonicalPath: string;
  inSitemap: boolean;
}

const byKey = new Map<string, SeoRouteMeta>();
for (const entry of seoConfig.routes as SeoRouteMeta[]) {
  byKey.set(entry.key, entry);
}

function requireRoute(key: string): SeoRouteMeta {
  const found = byKey.get(key);
  if (!found) throw new Error(`Missing SEO route entry: ${key}`);
  return found;
}

export const SEO_ROUTES = {
  home: requireRoute("home"),
  schoolManagementSystem: requireRoute("schoolManagementSystem"),
  freeSchoolErp: requireRoute("freeSchoolErp"),
  fedenaAlternative: requireRoute("fedenaAlternative"),
  features: requireRoute("features"),
  pricing: requireRoute("pricing"),
  solutions: requireRoute("solutions"),
  applications: requireRoute("applications"),
  hosting: requireRoute("hosting"),
  tutorials: requireRoute("tutorials"),
  customize: requireRoute("customize"),
  about: requireRoute("about"),
  contact: requireRoute("contact"),
  faq: requireRoute("faq"),
} as const;
