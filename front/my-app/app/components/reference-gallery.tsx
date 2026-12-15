"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import type { ReferencePhoto } from "../../sanity/lib/references";
import { useLanguage } from "./language-provider";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export default function ReferenceGallery({
  photos,
  city,
  cityEn,
  label,
}: {
  photos: ReferencePhoto[];
  city: string;
  cityEn?: string;
  label?: string;
}) {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const name = isEnglish ? cityEn || city : city;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const swipeRef = useRef<number | null>(null);
  const count = photos.length;
  const isOpen = openIndex !== null;
  const active = openIndex !== null ? photos[openIndex] : undefined;

  const step = (direction: 1 | -1) =>
    setOpenIndex((index) =>
      index === null ? index : (index + direction + count) % count,
    );

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenIndex(null);
      if (event.key === "ArrowRight") {
        setOpenIndex((index) => (index === null ? index : (index + 1) % count));
      }
      if (event.key === "ArrowLeft") {
        setOpenIndex((index) =>
          index === null ? index : (index - 1 + count) % count,
        );
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      previouslyFocused?.focus?.();
    };
  }, [count, isOpen]);

  if (!count) return null;

  const altFor = (photo: ReferencePhoto, index: number) =>
    (isEnglish ? photo.altEn || photo.alt : photo.alt) ||
    `${name} – ${isEnglish ? "photo" : "fotografija"} ${index + 1}`;
  const captionFor = (photo: ReferencePhoto) =>
    isEnglish ? photo.captionEn || photo.caption : photo.caption;

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    swipeRef.current = event.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = swipeRef.current;
    const end = event.changedTouches[0]?.clientX;
    swipeRef.current = null;
    if (start == null || end == null || count < 2) return;
    if (Math.abs(end - start) > 50) step(end < start ? 1 : -1);
  };

  return (
    <>
      <ul
        className="ref-masonry"
        aria-label={label ?? (isEnglish ? `Photos – ${name}` : `Fotografije – ${name}`)}
      >
        {photos.map((photo, index) => (
          <li
            className="ref-masonry__item"
            key={photo._key}
            data-orientation={photo.height > photo.width ? "portrait" : "landscape"}
          >
            <button
              type="button"
              className="ref-masonry__card"
              onClick={() => setOpenIndex(index)}
              aria-label={
                isEnglish
                  ? `Open photo ${index + 1} of ${count}`
                  : `Otvori fotografiju ${index + 1} od ${count}`
              }
            >
              <Image
                src={photo.src}
                alt={altFor(photo, index)}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 460px"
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
              <span className="ref-masonry__index" aria-hidden="true">
                {pad(index + 1)}
              </span>
              <span className="ref-masonry__zoom" aria-hidden="true">
                ⤢
              </span>
            </button>
          </li>
        ))}
      </ul>

      {active && openIndex !== null ? (
        <div
          className="project-lightbox ref-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${name} — ${isEnglish ? "photo gallery" : "galerija fotografija"}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpenIndex(null);
          }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            ref={closeRef}
            type="button"
            className="project-lightbox__close"
            onClick={() => setOpenIndex(null)}
            aria-label={isEnglish ? "Close gallery" : "Zatvori galeriju"}
          >
            <span aria-hidden="true">×</span>
          </button>
          {count > 1 ? (
            <>
              <button
                type="button"
                className="project-lightbox__arrow project-lightbox__arrow--previous"
                aria-label={isEnglish ? "Previous photo" : "Prethodna fotografija"}
                onClick={() => step(-1)}
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                className="project-lightbox__arrow project-lightbox__arrow--next"
                aria-label={isEnglish ? "Next photo" : "Sljedeća fotografija"}
                onClick={() => step(1)}
              >
                <span aria-hidden="true">→</span>
              </button>
            </>
          ) : null}
          <div className="project-lightbox__image" key={active._key}>
            <Image
              src={active.src}
              alt={altFor(active, openIndex)}
              fill
              sizes="(max-width: 760px) 100vw, 1500px"
            />
          </div>
          <p className="ref-lightbox__meta">
            <span>{name}</span>
            <strong>
              {pad(openIndex + 1)} / {pad(count)}
            </strong>
          </p>
          {captionFor(active) ? (
            <p className="project-lightbox__caption">{captionFor(active)}</p>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
