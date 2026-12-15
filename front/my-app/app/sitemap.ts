import type { MetadataRoute } from "next";
import { getAktualnosti } from "../sanity/lib/aktualnosti";
import { getReferenceCities } from "../sanity/lib/references";
import { getProjectsForSale } from "../sanity/lib/projects";
import { siteUrl } from "./site";

type SitemapPage = {
  path: string;
  changeFrequency: NonNullable<
    MetadataRoute.Sitemap[number]["changeFrequency"]
  >;
  priority: number;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, cities, news] = await Promise.all([
    getProjectsForSale(),
    getReferenceCities(),
    getAktualnosti(),
  ]);

  const pages: SitemapPage[] = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    { path: "/prodaja-stanova", changeFrequency: "weekly", priority: 0.9 },
    { path: "/izgradeni-objekti", changeFrequency: "monthly", priority: 0.8 },
    { path: "/aktualnosti", changeFrequency: "weekly", priority: 0.8 },
    { path: "/o-nama", changeFrequency: "monthly", priority: 0.7 },
    ...projects.map((project) => ({
      path: `/prodaja-stanova/${project.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...cities.map((city) => ({
      path: `/izgradeni-objekti/${city.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...news.map((item) => ({
      path: `/aktualnosti/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  return pages.map((page) => ({
    url: new URL(page.path, siteUrl).toString(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
