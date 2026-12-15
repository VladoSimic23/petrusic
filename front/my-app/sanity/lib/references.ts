import { cacheLife, cacheTag } from "next/cache";
import { defineQuery } from "next-sanity";
import { fallbackReferenceCities } from "../../app/content/references";
import { client } from "./client";
import { REFERENCE_CITY_PROJECTION } from "./reference-projection";

export type ReferencePhoto = {
  _key: string;
  src: string;
  width: number;
  height: number;
  alt?: string;
  altEn?: string;
  caption?: string;
  captionEn?: string;
  lqip?: string;
  hotspot?: { x: number; y: number };
};

export type ReferenceCity = {
  _id: string;
  city: string;
  cityEn?: string;
  slug: string;
  region?: string;
  regionEn?: string;
  intro?: string;
  introEn?: string;
  cover: ReferencePhoto;
  gallery: ReferencePhoto[];
  seo?: { title?: string; description?: string; image?: string };
};

type QueryPhoto = {
  _key?: string | null;
  src: string | null;
  width: number | null;
  height: number | null;
  lqip?: string | null;
  alt?: string | null;
  altEn?: string | null;
  caption?: string | null;
  captionEn?: string | null;
  hotspot?: { x: number | null; y: number | null } | null;
} | null;

export type CityQuery = {
  _id: string;
  city: string | null;
  cityEn: string | null;
  slug: string | null;
  region: string | null;
  regionEn: string | null;
  intro: string | null;
  introEn: string | null;
  cover: QueryPhoto;
  gallery: QueryPhoto[] | null;
  seo: { title: string | null; description: string | null; image: string | null } | null;
};

const REFERENCE_CITIES_QUERY = defineQuery(
  `*[_type == "referenceCity" && defined(slug.current) && count(gallery) > 0] | order(order asc, city asc) ${REFERENCE_CITY_PROJECTION}`,
);

function mapPhoto(photo: QueryPhoto, fallbackKey: string): ReferencePhoto | null {
  if (!photo?.src) return null;
  const { hotspot } = photo;
  return {
    _key: photo._key || fallbackKey,
    src: photo.src,
    width: photo.width || 1600,
    height: photo.height || 1067,
    lqip: photo.lqip ?? undefined,
    alt: photo.alt ?? undefined,
    altEn: photo.altEn ?? undefined,
    caption: photo.caption ?? undefined,
    captionEn: photo.captionEn ?? undefined,
    hotspot:
      hotspot?.x != null && hotspot.y != null
        ? { x: hotspot.x, y: hotspot.y }
        : undefined,
  };
}

export function mapReferenceCity(item: CityQuery | null): ReferenceCity | null {
  if (!item?._id || !item.city || !item.slug) return null;

  const gallery = (item.gallery ?? []).flatMap((photo, index) => {
    const mapped = mapPhoto(photo, `${item._id}-${index}`);
    return mapped ? [mapped] : [];
  });
  const cover = mapPhoto(item.cover, `${item._id}-cover`) ?? gallery[0];
  if (!cover || !gallery.length) return null;

  return {
    _id: item._id,
    city: item.city,
    cityEn: item.cityEn ?? undefined,
    slug: item.slug,
    region: item.region ?? undefined,
    regionEn: item.regionEn ?? undefined,
    intro: item.intro ?? undefined,
    introEn: item.introEn ?? undefined,
    cover,
    gallery,
    seo: item.seo
      ? {
          title: item.seo.title ?? undefined,
          description: item.seo.description ?? undefined,
          image: item.seo.image ?? undefined,
        }
      : undefined,
  };
}

export async function getReferenceCities(): Promise<ReferenceCity[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("sanity", "referenceCities");

  const data = await client.fetch<CityQuery[]>(REFERENCE_CITIES_QUERY);
  const cities = (data ?? []).flatMap((item) => {
    const mapped = mapReferenceCity(item);
    return mapped ? [mapped] : [];
  });

  // Dok u Sanityju nema gradova, prikazujemo lokalne fotografije iz public/reference.
  return cities.length ? cities : fallbackReferenceCities;
}

export async function getReferenceCityBySlug(
  slug: string,
): Promise<ReferenceCity | null> {
  const cities = await getReferenceCities();
  return cities.find((city) => city.slug === slug) ?? null;
}
