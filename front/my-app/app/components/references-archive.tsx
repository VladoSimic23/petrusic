"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReferenceCity } from "../../sanity/lib/references";
import { useLanguage } from "./language-provider";
import { cityLabel, photoLabel } from "./reference-utils";

const PRINCIPLES = [
  {
    hr: [
      "Gradnja koja traje",
      "Provjereni materijali i pažljiva izvedba zbog kojih zgrade i nakon mnogo godina izgledaju uredno i pouzdano.",
    ],
    en: [
      "Built to last",
      "Proven materials and careful workmanship keep our buildings looking neat and dependable years later.",
    ],
  },
  {
    hr: [
      "Prostori za život",
      "Svijetli stanovi, prostrani balkoni i funkcionalni rasporedi prilagođeni svakodnevici obitelji.",
    ],
    en: [
      "Spaces for living",
      "Bright apartments, generous balconies and practical layouts designed around everyday family life.",
    ],
  },
  {
    hr: [
      "Uređen okoliš",
      "Parkirališta, zelene površine i pristupi koji zgradu čine dijelom ugodnog susjedstva.",
    ],
    en: [
      "Thoughtful surroundings",
      "Parking, green areas and easy access that make each building part of a pleasant neighbourhood.",
    ],
  },
] as const;

export default function ReferencesArchive({
  cities,
}: {
  cities: ReferenceCity[];
}) {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const totalPhotos = cities.reduce(
    (sum, city) => sum + city.gallery.length,
    0,
  );
  const names = cities.map((city) =>
    isEnglish ? city.cityEn || city.city : city.city,
  );
  const featuredCity = cities[0];
  const featuredName = featuredCity
    ? isEnglish
      ? featuredCity.cityEn || featuredCity.city
      : featuredCity.city
    : "";
  const featuredRegion = featuredCity
    ? isEnglish
      ? featuredCity.regionEn || featuredCity.region
      : featuredCity.region
    : undefined;

  return (
    <main className="ref-page">
      <header className="ref-hero">
        <div className="ref-hero__copy">
          <Link className="sale-page__back" href="/#arhiva">
            <span aria-hidden="true">←</span> {isEnglish ? "Home" : "Naslovna"}
          </Link>
          <p className="eyebrow eyebrow--dark">
            {isEnglish ? "Our references" : "Naše reference"}
          </p>
          <h1 className="ref-hero__title">
            {isEnglish ? "Homes that " : "Domovi koji "}
            <em>
              {isEnglish ? "speak for themselves" : "govore sami za sebe"}
            </em>
          </h1>
          <p className="ref-hero__lead">
            {isEnglish
              ? `For more than thirty years we have been building homes where people live today. Instead of long descriptions, we let the photographs speak – buildings in ${joinNames(names, "and")}, captured as they are now: lived in, well kept and part of their residents' everyday lives.`
              : `Više od trideset godina gradimo domove u kojima ljudi danas žive. Umjesto dugih opisa, pustili smo da govore fotografije – zgrade u ${joinNames(names, "i", true)}, snimljene onakve kakve su danas: naseljene, održavane i dio svakodnevice svojih stanara.`}
          </p>
          <dl className="ref-hero__stats">
            <div>
              <dt>{cityLabel(cities.length, isEnglish)}</dt>
              <dd>{cities.length}</dd>
            </div>
            <div>
              <dt>{isEnglish ? "photographs" : "fotografija"}</dt>
              <dd>{totalPhotos}</dd>
            </div>
            <div>
              <dt>{isEnglish ? "years of building" : "godina gradnje"}</dt>
              <dd>30+</dd>
            </div>
          </dl>
        </div>
        {featuredCity ? (
          <Link
            className="ref-hero__visual"
            href={`/izgradeni-objekti/${featuredCity.slug}`}
            aria-label={
              isEnglish
                ? `View references from ${featuredName}`
                : `Pogledajte reference: ${featuredName}`
            }
          >
            <Image
              className="ref-hero__image"
              src={featuredCity.cover.src}
              alt={
                (isEnglish
                  ? featuredCity.cover.altEn
                  : featuredCity.cover.alt) || featuredName
              }
              fill
              priority
              sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1000px) calc(100vw - 48px), 40vw"
              placeholder={featuredCity.cover.lqip ? "blur" : "empty"}
              blurDataURL={featuredCity.cover.lqip}
              style={
                featuredCity.cover.hotspot
                  ? {
                      objectPosition: `${featuredCity.cover.hotspot.x * 100}% ${featuredCity.cover.hotspot.y * 100}%`,
                    }
                  : undefined
              }
            />
            <span className="ref-hero__visual-shade" aria-hidden="true" />
            <span className="ref-hero__visual-caption">
              <span>{featuredRegion || (isEnglish ? "Our work" : "Naše reference")}</span>
              <strong>{featuredName}</strong>
              <span>{photoLabel(featuredCity.gallery.length, isEnglish)}</span>
            </span>
            <span className="ref-hero__visual-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        ) : null}
      </header>

      <ul
        className="ref-principles"
        aria-label={isEnglish ? "What we stand for" : "Naša načela"}
      >
        {PRINCIPLES.map((item, index) => {
          const [title, text] = isEnglish ? item.en : item.hr;
          return (
            <li key={item.hr[0]}>
              <span className="ref-principles__number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2>{title}</h2>
              <p>{text}</p>
            </li>
          );
        })}
      </ul>

      {cities.length > 1 ? (
        <nav
          className="ref-filter"
          aria-label={isEnglish ? "Filter by town" : "Odaberite grad"}
        >
          {cities.map((city) => (
            <Link
              key={city._id}
              href={`/izgradeni-objekti/${city.slug}`}
            >
              {isEnglish ? city.cityEn || city.city : city.city}
              <span>{city.gallery.length}</span>
            </Link>
          ))}
        </nav>
      ) : null}

      {cities.map((city) => {
        const index = cities.indexOf(city);
        const name = isEnglish ? city.cityEn || city.city : city.city;
        const region = isEnglish ? city.regionEn || city.region : city.region;
        const intro = isEnglish ? city.introEn || city.intro : city.intro;
        const previewPhotos =
          city.gallery.filter((photo) => photo.src !== city.cover.src).slice(0, 3);
        const galleryPreview = previewPhotos.length
          ? previewPhotos
          : [city.cover];

        return (
          <section
            className="ref-chapter"
            key={city._id}
            id={city.slug}
            aria-labelledby={`ref-${city.slug}-title`}
          >
            <header className="ref-chapter__head">
              <span className="ref-chapter__number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="ref-chapter__name">
                {region ? (
                  <p className="ref-chapter__region">{region}</p>
                ) : null}
                <h2 id={`ref-${city.slug}-title`}>{name}</h2>
              </div>
              <div className="ref-chapter__text">
                <p>
                  {intro ||
                    (isEnglish
                      ? `A selection of residential buildings we have completed in ${name}.`
                      : `Izbor stambenih zgrada koje smo izgradili u gradu ${name}.`)}
                </p>
                <Link
                  className="ref-chapter__link"
                  href={`/izgradeni-objekti/${city.slug}`}
                >
                  {photoLabel(city.gallery.length, isEnglish)}
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </header>
            <Link
              className="ref-chapter__preview"
              href={`/izgradeni-objekti/${city.slug}`}
              aria-label={
                isEnglish
                  ? `View the ${city.gallery.length}-photo gallery for ${name}`
                  : `Pogledajte galeriju fotografija: ${name}`
              }
            >
              {galleryPreview.map((photo) => (
                <span className="ref-chapter__preview-image" key={photo._key}>
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="(max-width: 760px) calc((100vw - 48px) / 2), 34vw"
                    placeholder={photo.lqip ? "blur" : "empty"}
                    blurDataURL={photo.lqip}
                    style={
                      photo.hotspot
                        ? {
                            objectPosition: `${photo.hotspot.x * 100}% ${photo.hotspot.y * 100}%`,
                          }
                        : undefined
                    }
                  />
                </span>
              ))}
              <span className="ref-chapter__preview-label">
                {isEnglish ? "Open gallery" : "Otvori galeriju"}{" "}
                <span aria-hidden="true">↗</span>
              </span>
            </Link>
          </section>
        );
      })}

      <ReferencesClosing />
    </main>
  );
}

export function ReferencesClosing() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  return (
    <section className="ref-closing" aria-labelledby="ref-closing-title">
      <p className="eyebrow eyebrow--dark">
        {isEnglish
          ? "The same dedication, new homes"
          : "Ista posvećenost, novi domovi"}
      </p>
      <h2 id="ref-closing-title">
        {isEnglish
          ? "Your future home could be next in this gallery."
          : "Vaš budući dom mogao bi biti sljedeći u ovoj galeriji."}
      </h2>
      <p>
        {isEnglish
          ? "We build every new project to the same standards you see in these photographs. Explore the apartments currently for sale or learn more about us."
          : "Svaki novi projekt gradimo prema istim standardima koje vidite na ovim fotografijama. Pogledajte stanove koji su trenutno u prodaji ili saznajte više o nama."}
      </p>
      <div className="ref-closing__actions">
        <Link className="button button--primary" href="/prodaja-stanova">
          {isEnglish ? "Apartments for sale" : "Stanovi u prodaji"}{" "}
          <span aria-hidden="true">↗</span>
        </Link>
        <Link className="project-detail__ghost" href="/o-nama">
          {isEnglish ? "About us" : "O nama"}
        </Link>
      </div>
    </section>
  );
}

function joinNames(names: string[], conjunction: string, locative = false) {
  const list = locative ? names.map(toLocative) : names;
  if (list.length <= 1) return list[0] ?? "";
  return `${list.slice(0, -1).join(", ")} ${conjunction} ${list[list.length - 1]}`;
}

// Gramatički oblik za "u ..." – pokriva česte nastavke, ostalo ostavlja nepromijenjeno.
function toLocative(name: string) {
  if (/ki$/.test(name)) return name.replace(/ki$/, "kom");
  if (/a$/.test(name)) return name.replace(/a$/, "oj");
  if (/[bcčćdđfghjklmnprsštvzž]$/i.test(name)) return `${name}u`;
  return name;
}
