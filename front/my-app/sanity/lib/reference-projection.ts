const PHOTO_PROJECTION = `{
  _key,
  "src": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height,
  "lqip": asset->metadata.lqip,
  alt,
  altEn,
  caption,
  captionEn,
  "hotspot": hotspot{x, y}
}`;

export const REFERENCE_CITY_PROJECTION = `{
  _id,
  city,
  cityEn,
  "slug": slug.current,
  region,
  regionEn,
  intro,
  introEn,
  "cover": coverImage${PHOTO_PROJECTION},
  "gallery": gallery[]${PHOTO_PROJECTION},
  "seo": seo{title, description, "image": image.asset->url}
}`;
