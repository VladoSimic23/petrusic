"use client";

import { useEffect } from "react";

const revealSelectors = [
  ".sale-page__back",
  ".sale-page__intro .eyebrow",
  ".sale-page__intro h1",
  ".sale-page__lead",
  ".sale-project-card",
  ".sale-page__empty",
  "#o-nama .about-section__inner",
  "#o-nama .about-section__stats",
  "#projekti .projects-section__heading",
  "#projekti .projects-showcase",
  "#projekti .projects-showcase__selector",
  "#projekti .projects-section__footer",
  "#arhiva .section-heading",
  "#arhiva .reference-step",
  "#arhiva .references-section__footer",
  "#standardi .standards-section__heading",
  "#standardi .standards-card",
  "#aktualnosti .latest-news-section__heading",
  "#aktualnosti .news-card",
  "#aktualnosti .latest-news-section__footer",
  ".info-section .info-section__inner",
  "#faq .faq-section__intro",
  "#faq .faq-item",
  "#kontakt .contact-section__frame",
  "#kontakt .contact-section__channel",
  "#kontakt .contact-section__details",
  "#kontakt .contact-section__map",
].join(",");

export default function PageMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      return;
    }

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        revealSelectors
          .split(",")
          .map((selector) => `main ${selector.trim()}`)
          .join(","),
      ),
    );
    const sectionIndexes = new Map<Element, number>();

    targets.forEach((target) => {
      const section =
        target.closest(".sale-page__intro, .sale-project-grid") ??
        target.closest("main > section");
      const index = section ? (sectionIndexes.get(section) ?? 0) : 0;
      if (section) sectionIndexes.set(section, index + 1);
      target.style.setProperty("--motion-delay", `${Math.min(index, 4) * 90}ms`);
      target.classList.add("motion-reveal");

      if (
        target.matches("#projekti .projects-showcase, #kontakt .contact-section__map")
      ) {
        target.classList.add("motion-reveal--image");
      } else if (target.matches("#arhiva .reference-step")) {
        target.classList.add("motion-reveal--side");
      } else if (
        target.matches(
          "#standardi .standards-card, #aktualnosti .news-card, #faq .faq-item, #kontakt .contact-section__channel, .sale-project-card, .sale-page__empty",
        )
      ) {
        target.classList.add("motion-reveal--card");
      }
    });

    document.documentElement.classList.add("homepage-motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("motion-revealed");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    targets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("homepage-motion-ready");
      targets.forEach((target) => {
        target.classList.remove(
          "motion-reveal",
          "motion-revealed",
          "motion-reveal--image",
          "motion-reveal--side",
          "motion-reveal--card",
        );
        target.style.removeProperty("--motion-delay");
      });
    };
  }, []);

  return null;
}
