"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useLanguage } from "./language-provider";
import { useMotionDisabled } from "./motion-preference";

export type CallToAction = {
  label: string;
  href: string;
};

export type HeroContent = {
  eyebrow?: string;
  title: string;
  highlightedTitle?: string;
  description?: string;
  primaryCta?: CallToAction;
  backgroundImage: {
    src: string;
    alt?: string;
    hotspot?: { x: number; y: number };
  };
  stat?: {
    value?: string;
    label?: string;
  };
  footerNote?: string;
  english?: Partial<Omit<HeroContent, "backgroundImage" | "english">>;
};

export default function Hero({
  eyebrow,
  title,
  highlightedTitle,
  description,
  primaryCta,
  backgroundImage,
  stat,
  footerNote,
  english,
}: HeroContent) {
  const { language } = useLanguage();
  const motionDisabled = useMotionDisabled();
  const scanProgress = useMotionValue(0);
  const eyebrowOpacity = useTransform(scanProgress, [0.14, 0.31], [0, 1]);
  const eyebrowY = useTransform(scanProgress, [0.14, 0.31], [14, 0]);
  const titleOpacity = useTransform(scanProgress, [0.28, 0.5], [0, 1]);
  const titleY = useTransform(scanProgress, [0.28, 0.5], [20, 0]);
  const descriptionOpacity = useTransform(
    scanProgress,
    [0.43, 0.64],
    [0, 1],
  );
  const descriptionY = useTransform(scanProgress, [0.43, 0.64], [16, 0]);
  const ctaOpacity = useTransform(scanProgress, [0.57, 0.76], [0, 1]);
  const ctaY = useTransform(scanProgress, [0.57, 0.76], [14, 0]);
  const footerOpacity = useTransform(scanProgress, [0.69, 0.87], [0, 1]);
  const footerY = useTransform(scanProgress, [0.69, 0.87], [12, 0]);
  const translated = language === "en" ? english : undefined;

  const eyebrowText =
    translated?.eyebrow || eyebrow || "Izgradnja i prodaja stambenih zgrada";
  const titleText = translated?.title || title || "Dom koji traje.";
  const highlightedText =
    translated?.highlightedTitle ||
    highlightedTitle ||
    "Vrijednost koja raste.";
  const descriptionText =
    translated?.description ||
    description ||
    "Promišljena gradnja, kvalitetne lokacije i prostor za život po vašoj mjeri.";
  const cta = translated?.primaryCta ||
    primaryCta || { label: "Istražite projekte", href: "#projekti" };
  const statValue = translated?.stat?.value || stat?.value || "30";
  const statLabel =
    translated?.stat?.label || stat?.label || "godina iskustva";
  const slogan =
    translated?.footerNote ||
    footerNote ||
    "Gradimo promišljeno. Živimo kvalitetnije.";
  useEffect(() => {
    if (motionDisabled) {
      scanProgress.set(1);
      return;
    }

    const controls = animate(scanProgress, 1, {
      duration: 3,
      ease: "linear",
    });

    return () => controls.stop();
  }, [motionDisabled, scanProgress]);

  return (
    <section id="naslovna" aria-labelledby="hero-title" className="hero">
      <Image
        src={backgroundImage.src}
        alt={backgroundImage.alt ?? ""}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="hero__image"
        style={
          backgroundImage.hotspot
            ? {
                objectPosition: `${backgroundImage.hotspot.x * 100}% ${backgroundImage.hotspot.y * 100}%`,
              }
            : undefined
        }
      />
      <div className="hero__overlay" aria-hidden="true" />
      <div className="hero__content">
        <motion.p
          className="eyebrow"
          style={{
            opacity: eyebrowOpacity,
            y: eyebrowY,
            willChange: motionDisabled ? "auto" : "transform, opacity",
          }}
        >
          <span className="eyebrow__line" aria-hidden="true" />
          {eyebrowText}
        </motion.p>
        <motion.h1
          id="hero-title"
          style={{
            fontFamily: "Georgia, Times New Roman, serif",
            fontStyle: "italic",
            opacity: titleOpacity,
            y: titleY,
            willChange: motionDisabled ? "auto" : "transform, opacity",
          }}
        >
          {titleText}
          <br />
          <span>{highlightedText}</span>
        </motion.h1>
        <motion.p
          className="hero__description"
          style={{
            opacity: descriptionOpacity,
            y: descriptionY,
            willChange: motionDisabled ? "auto" : "transform, opacity",
          }}
        >
          {descriptionText}
        </motion.p>
        <motion.div
          style={{
            opacity: ctaOpacity,
            y: ctaY,
            willChange: motionDisabled ? "auto" : "transform, opacity",
          }}
        >
          <div className="hero__actions">
            <Link href={cta.href} className="button button--primary">
              {cta.label}
              <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/#kontakt" className="hero__secondary">
              {language === "en" ? "Get in touch" : "Kontaktirajte nas"}
            </Link>
          </div>
        </motion.div>
      </div>
      <motion.div
        className="hero__footer"
        style={{
          opacity: footerOpacity,
          y: footerY,
          willChange: motionDisabled ? "auto" : "transform, opacity",
        }}
      >
        <div className="hero__stat">
          <span className="hero__stat-number">{statValue}</span>
          <span className="hero__stat-label">{statLabel}</span>
        </div>
        <span className="hero__footer-note">{slogan}</span>
      </motion.div>
    </section>
  );
}
