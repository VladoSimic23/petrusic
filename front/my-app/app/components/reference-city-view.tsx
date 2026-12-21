"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReferenceCity } from "../../sanity/lib/references";
import { useLanguage } from "./language-provider";
import { ReferencesClosing } from "./references-archive";
import ReferenceGallery from "./reference-gallery";
import { photoLabel } from "./reference-utils";

export default function ReferenceCityView({
  city,
  others,
}: {
  city: ReferenceCity;
  others: ReferenceCity[];
}) {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const name = isEnglish ? city.cityEn || city.city : city.city;
  const region = isEnglish ? city.regionEn || city.region : city.region;
  const intro = isEnglish ? city.introEn || city.intro : city.intro;
  const { hotspot } = city.cover;

  return (
    <main className="ref-page ref-city">
      <section className="ref-city__hero" aria-labelledby="ref-city-title">
        <Image
          className="ref-city__hero-image"
          src={city.cover.src}
          alt={(isEnglish ? city.cover.altEn : city.cover.alt) || name}
          fill
          priority
          sizes="100vw"
          placeholder={city.cover.lqip ? "blur" : "empty"}
          blurDataURL={city.cover.lqip}
          style={
            hotspot
              ? { objectPosition: `${hotspot.x * 100}% ${hotspot.y * 100}%` }
              : undefined
          }
        />
        <div className="ref-city__hero-inner">
          <Link className="sale-page__back" href="/izgradeni-objekti">
            <span aria-hidden="true">←</span>{" "}
            {isEnglish ? "All references" : "Sve reference"}
          </Link>
          <p className="eyebrow">
            {isEnglish ? "References" : "Reference"}
            {region ? ` · ${region}` : ""}
          </p>
          <h1 id="ref-city-title">{name}</h1>
          {intro ? <p className="ref-city__lead">{intro}</p> : null}
          <div className="ref-city__actions">
            <span className="ref-city__badge">{photoLabel(city.gallery.length, isEnglish)}</span>
            <a className="project-detail__ghost" href="#galerija">
              {isEnglish ? "View gallery" : "Pogledaj galeriju"}{" "}
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      <section className="ref-chapter" id="galerija" aria-labelledby="ref-gallery-title">
        <header className="ref-chapter__head ref-chapter__head--compact">
          <div className="ref-chapter__name">
            <p className="ref-chapter__region">{isEnglish ? "Gallery" : "Galerija"}</p>
            <h2 id="ref-gallery-title">
              {isEnglish ? "Take a closer look" : "Pogledajte izbliza"}
            </h2>
          </div>
          <div className="ref-chapter__text">
            <p>
              {isEnglish
                ? "Click any photo to view it in full size and browse the whole gallery."
                : "Kliknite na fotografiju za prikaz u punoj veličini i pregled cijele galerije."}
            </p>
          </div>
        </header>
        <ReferenceGallery photos={city.gallery} city={city.city} cityEn={city.cityEn} />
      </section>

      {others.length ? (
        <section className="ref-others" aria-labelledby="ref-others-title">
          <p className="eyebrow eyebrow--dark">
            {isEnglish ? "Explore more" : "Istražite još"}
          </p>
          <h2 id="ref-others-title">
            {isEnglish ? "Other towns" : "Ostali gradovi"}
          </h2>
          <ul>
            {others.map((other) => {
              const otherName = isEnglish ? other.cityEn || other.city : other.city;
              const otherRegion = isEnglish ? other.regionEn || other.region : other.region;
              return (
                <li key={other._id}>
                  <Link href={`/izgradeni-objekti/${other.slug}`} className="ref-others__card">
                    <Image
                      src={other.cover.src}
                      alt={(isEnglish ? other.cover.altEn : other.cover.alt) || otherName}
                      fill
                      sizes="(max-width: 700px) 100vw, 50vw"
                    />
                    <span className="ref-others__badge">
                      {photoLabel(other.gallery.length, isEnglish)}
                    </span>
                    <span className="ref-others__arrow" aria-hidden="true">
                      ↗
                    </span>
                    <span className="ref-others__body">
                      {otherRegion ? <small>{otherRegion}</small> : null}
                      <strong>{otherName}</strong>
                      <em>
                        {isEnglish ? "Explore the town" : "Istražite grad"}
                        <span aria-hidden="true">→</span>
                      </em>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <ReferencesClosing />
    </main>
  );
}
