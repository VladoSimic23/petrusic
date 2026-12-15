"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { ReferenceCity } from "../../sanity/lib/references";
import { useLanguage } from "./language-provider";
import { photoLabel } from "./reference-utils";

export type ReferencesContent = {
  eyebrow?: string;
  eyebrowEn?: string;
  title: string;
  titleEn?: string;
  description?: string;
  descriptionEn?: string;
  viewAllLink: { label: string; href: string };
  cities: ReferenceCity[];
};

const DEFAULT_DESCRIPTION =
  "Zgrade koje smo izgradili i danas su dom brojnim obiteljima. Odaberite grad i pogledajte ih izbliza.";
const DEFAULT_DESCRIPTION_EN =
  "The buildings we have completed are home to many families today. Choose a town and take a closer look.";

export default function ReferencesSection({
  eyebrow,
  eyebrowEn,
  title,
  titleEn,
  description,
  descriptionEn,
  viewAllLink,
  cities,
}: ReferencesContent) {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const [activeId, setActiveId] = useState<string | null>(null);
  const stageRef = useRef<HTMLUListElement>(null);
  const count = cities.length;

  useEffect(() => {
    if (!activeId) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!stageRef.current?.contains(event.target as Node)) setActiveId(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeId]);

  if (!count) return null;

  const lead = isEnglish
    ? descriptionEn || (description ? undefined : DEFAULT_DESCRIPTION_EN)
    : description || DEFAULT_DESCRIPTION;

  return (
    <section
      className="references-section content-section"
      id="arhiva"
      aria-labelledby="references-title"
    >
      <div className="section-heading">
        <div>
          {eyebrow || eyebrowEn ? (
            <p className="eyebrow eyebrow--dark">
              {isEnglish ? eyebrowEn || "Our references" : eyebrow}
            </p>
          ) : null}
          <h2 id="references-title">
            {isEnglish ? titleEn || "Our work" : title}
          </h2>
          {lead ? <p className="references-section__lead">{lead}</p> : null}
        </div>
      </div>

      <ul
        ref={stageRef}
        className="reference-stage"
        data-active={activeId ? "true" : "false"}
        style={{ "--n": count } as CSSProperties}
      >
        {cities.map((city, index) => {
          const { hotspot } = city.cover;
          const isActive = city._id === activeId;
          const isLast = index === count - 1;
          const x = count > 1 ? (index * 50) / (count - 1) : 20;
          const origin =
            count === 1
              ? "center"
              : index === 0
                ? "left center"
                : isLast
                  ? "right center"
                  : "center";
          const name = isEnglish ? city.cityEn || city.city : city.city;
          const region = isEnglish ? city.regionEn || city.region : city.region;
          const intro = isEnglish ? city.introEn || city.intro : city.intro;
          const photos = city.gallery.length;
          const thumbs = city.gallery
            .filter((photo) => photo.src !== city.cover.src)
            .slice(0, 3);

          return (
            <li
              className="reference-step"
              data-active={isActive}
              data-last={isLast}
              key={city._id}
              style={
                {
                  "--i": index,
                  "--x": `${x}%`,
                  "--y": `${index * 120}px`,
                  "--origin": origin,
                } as CSSProperties
              }
            >
              <button
                type="button"
                className="reference-step__toggle"
                aria-pressed={isActive}
                aria-label={`${name}${region ? `, ${region}` : ""}`}
                onClick={() => setActiveId(isActive ? null : city._id)}
              >
                <Image
                  className="reference-step__image"
                  src={city.cover.src}
                  alt={
                    (isEnglish ? city.cover.altEn : city.cover.alt) || name
                  }
                  fill
                  sizes="(max-width: 900px) 100vw, 56vw"
                  style={
                    hotspot
                      ? { objectPosition: `${hotspot.x * 100}% ${hotspot.y * 100}%` }
                      : undefined
                  }
                />
                <span className="reference-step__shade" aria-hidden="true" />
              </button>

              <div className="reference-step__content">
                <span className="reference-step__year">
                  {photoLabel(photos, isEnglish)}
                </span>
                {region ? (
                  <span className="reference-step__location">{region}</span>
                ) : null}
                <h3 className="reference-step__title">{name}</h3>

                <div className="reference-step__details">
                  {intro ? (
                    <p className="reference-step__description">{intro}</p>
                  ) : null}
                  <div className="reference-step__meta">
                    <span className="reference-step__thumbs" aria-hidden="true">
                      {thumbs.map((photo) => (
                        <span key={photo._key}>
                          <Image src={photo.src} alt="" fill sizes="56px" />
                        </span>
                      ))}
                      {photos > thumbs.length + 1 ? (
                        <em>+{photos - thumbs.length - 1}</em>
                      ) : null}
                    </span>
                    <Link
                      className="reference-step__link"
                      href={`/izgradeni-objekti/${city.slug}`}
                    >
                      {isEnglish ? "Open gallery" : "Otvori galeriju"}{" "}
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="references-section__footer">
        <Link className="references-section__cta" href={viewAllLink.href}>
          {isEnglish ? "View all references" : viewAllLink.label}{" "}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
