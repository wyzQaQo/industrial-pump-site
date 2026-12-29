import type { MetadataRoute } from "next";
import { pumpModels } from "@/data/pumps";
import { SUPPORTED_LOCALES } from "@/lib/i18n";
import { buildAbsoluteUrl } from "@/lib/seo";

const STATIC_INDEXABLE_PATHS = [
  "/",
  "/pumps/",
  "/parts/",
  "/solutions/",
  "/industries/",
  "/resources/",
  "/about/",
  "/factory/",
  "/contact/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const allPaths = [
    ...STATIC_INDEXABLE_PATHS,
    ...pumpModels.map((model) => `/pumps/${model.slug}/`),
  ];

  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const routePath of allPaths) {
    const languages: Record<string, string> = {};
    for (const loc of SUPPORTED_LOCALES) {
      languages[loc] = buildAbsoluteUrl(loc, routePath);
    }
    languages["x-default"] = buildAbsoluteUrl("en", routePath);

    for (const loc of SUPPORTED_LOCALES) {
      entries.push({
        url: buildAbsoluteUrl(loc, routePath),
        lastModified: now,
        changeFrequency: routePath === "/" ? "weekly" : "monthly",
        priority: routePath === "/" ? 1.0 : routePath.startsWith("/pumps/") ? 0.85 : 0.8,
        alternates: {
          languages,
        },
      });
    }
  }

  return entries;
}
