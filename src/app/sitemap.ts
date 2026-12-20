import type { MetadataRoute } from "next";
import { getCases } from "@/lib/cases";
import { getAllNews } from "@/lib/news";
import { SITE } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cases, news] = await Promise.all([
    getCases(),
    Promise.resolve(getAllNews()),
  ]);

  const staticRoutes = ["", "/cases", "/news", "/series", "/about", "/contact", "/links"].map(
    (route) => ({
      url: `${SITE.url}${route}`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: route === "" ? 1 : 0.8,
    })
  );

  const caseRoutes = cases.map((c) => ({
    url: `${SITE.url}/cases/${c.slug}`,
    lastModified: new Date(c.publishedAt),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const newsRoutes = news.map((n) => ({
    url: `${SITE.url}/news/${n.slug}`,
    lastModified: new Date(n.publishedAt),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...caseRoutes, ...newsRoutes];
}
