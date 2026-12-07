import type { MetadataRoute } from "next";
import { getAktualnosti } from "../sanity/lib/aktualnosti";
import { getCompletedBuildings } from "../sanity/lib/buildings";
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
  const [projects, buildings, news] = await Promise.all([
    getProjectsForSale(),
    getCompletedBuildings(),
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
    ...buildings.map((building) => ({
      path: `/izgradeni-objekti/${building.slug}`,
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
